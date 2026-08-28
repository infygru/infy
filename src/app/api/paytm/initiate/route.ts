import { NextResponse } from "next/server";
import PaytmChecksum from "paytmchecksum";

const DIRECTUS_URL = process.env.NEXT_PUBLIC_DIRECTUS_URL || "https://api.infygru.com";

const PLAN_AMOUNTS: Record<string, string> = {
    // IT & Cloud Services
    "starter": "14999.00",
    "professional": "49999.00",
    // Business Registration & Licensing
    "biz-basic": "2499.00",
    "biz-growth": "7999.00",
    // Compliance & Taxation
    "tax-individual": "999.00",
    "tax-business": "4999.00",
};

const PLAN_LABELS: Record<string, string> = {
    "starter": "IT Starter Package",
    "professional": "IT Professional Package",
    "biz-basic": "Business Registration Basic",
    "biz-growth": "Business Registration Growth",
    "tax-individual": "Individual Tax Filing",
    "tax-business": "Business Tax Filing",
};

// Maps plan key → valid service_interest slug in Directus leads collection
const PLAN_SERVICE_INTEREST: Record<string, string> = {
    "starter": "web-development",
    "professional": "web-development",
    "biz-basic": "business-registration",
    "biz-growth": "business-registration",
    "tax-individual": "compliance-taxation",
    "tax-business": "compliance-taxation",
};

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { plan, customerInfo } = body;

        const amount = PLAN_AMOUNTS[plan];
        if (!amount) {
            return NextResponse.json({ error: "Invalid plan selected" }, { status: 400 });
        }

        // Save checkout customer as a lead in Directus (best-effort, non-blocking)
        if (customerInfo?.email) {
            fetch(`${DIRECTUS_URL}/items/leads`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: `${customerInfo.firstName || ""} ${customerInfo.lastName || ""}`.trim() || "Unknown",
                    email: customerInfo.email,
                    phone: customerInfo.phone || null,
                    company: customerInfo.company || null,
                    service_interest: PLAN_SERVICE_INTEREST[plan] || "other",
                    message: [
                        `Plan: ${PLAN_LABELS[plan] || plan}`,
                        customerInfo.jobTitle ? `Job Title: ${customerInfo.jobTitle}` : null,
                        customerInfo.projectDescription ? `Project: ${customerInfo.projectDescription}` : null,
                    ].filter(Boolean).join("\n") || null,
                    source: "checkout",
                }),
            }).catch((err) => console.error("Checkout lead save error:", err));
        }

        const mid = process.env.PAYTM_MID || "XVTaon26026633479601";
        const merchantKey = process.env.PAYTM_MERCHANT_KEY || "nCVLn3KyVJOoLb3&";
        const orderId = `ORDER_${Date.now()}`;
        const website = process.env.PAYTM_WEBSITE || "DEFAULT";
        const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

        const paytmParams = {
            body: {
                requestType: "Payment",
                mid,
                websiteName: website,
                orderId,
                callbackUrl: `${siteUrl}/api/paytm/callback`,
                txnAmount: {
                    value: amount,
                    currency: "INR",
                },
                userInfo: {
                    custId: `CUST_${Date.now()}`,
                    email: customerInfo?.email || "",
                    mobile: customerInfo?.phone || "",
                    firstName: customerInfo?.firstName || "",
                    lastName: customerInfo?.lastName || "",
                },
            },
        };

        const signature = await PaytmChecksum.generateSignature(
            JSON.stringify(paytmParams.body),
            merchantKey
        );

        const requestData = {
            ...paytmParams,
            head: { signature },
        };

        console.log("PAYTM INITIATE REQ:", JSON.stringify(requestData, null, 2));

        const response = await fetch(
            `https://securegw.paytm.in/theia/api/v1/initiateTransaction?mid=${mid}&orderId=${orderId}`,
            {
                method: "POST",
                cache: "no-store",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(requestData),
            }
        );

        const textResponse = await response.text();
        console.log("PAYTM RAW RESPONSE:", textResponse);

        let data;
        try {
            data = JSON.parse(textResponse);
        } catch {
            console.error("Failed to parse Paytm response", textResponse);
            return NextResponse.json(
                { error: "Invalid response from Payment Gateway" },
                { status: 500 }
            );
        }

        if (data?.body?.resultInfo?.resultStatus === "S") {
            return NextResponse.json({
                txnToken: data.body.txnToken,
                orderId,
                amount,
                mid,
                plan,
                planLabel: PLAN_LABELS[plan] || plan,
                customerInfo,
            });
        } else {
            console.error("Paytm init error:", data);
            return NextResponse.json(
                { error: data?.body?.resultInfo?.resultMsg || "Payment gateway error" },
                { status: 400 }
            );
        }
    } catch (error) {
        console.error("Paytm initiate error:", error);
        return NextResponse.json({ error: "Failed to initiate payment" }, { status: 500 });
    }
}
