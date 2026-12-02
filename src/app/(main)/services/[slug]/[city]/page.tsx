import { servicesData } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/JsonLd";
import { CheckCircle2, ArrowRight, ChevronRight, MapPin, Phone, Star, Building2, TrendingUp, Clock, Shield, Zap } from "lucide-react";
import type { Metadata } from "next";

const BASE_URL = "https://infygru.com";

const cities = [
    {
        slug: "chennai",
        name: "Chennai",
        altNames: ["Madras"],
        state: "Tamil Nadu",
        stateCode: "TN",
        description: "Our headquarters city. We have the deepest local expertise, fastest on-site turnaround, and have served 150+ Chennai businesses.",
        businessContext: "Chennai is the 4th largest metropolitan city in India and a major hub for IT/ITES, automobile manufacturing (Hyundai, Ford, BMW), healthcare, retail, and financial services. The city is home to 5,000+ IT companies and thousands of startups — with OMR (the IT Corridor) being one of India's largest tech employment zones.",
        whyChoose: "Being headquartered in Chennai, Infygru has deep roots in the local business community. Our team understands Tamil Nadu's regulatory environment, local CA networks, government portals, and the specific challenges of launching a business in Chennai — from CMDA approvals to Tamil Nadu-specific MSME schemes.",
        landmarks: [
            "Anna Nagar", "T. Nagar", "Guindy", "OMR", "Velachery", "Porur",
            "Ambattur", "Sholinganallur", "Perungudi", "Nungambakkam",
            "Adyar", "Chromepet", "Tambaram", "Mylapore", "Alwarpet",
        ],
        techParks: ["Tidel Park", "SIPCOT IT Park", "Mahindra World City", "RMZ Millenia", "DLF IT Park"],
        industries: ["IT & ITES", "Automobile Manufacturing", "Healthcare & Pharma", "Retail & E-commerce", "Banking & Finance", "Food Processing"],
        businessCount: "150+",
        mapUrl: "https://maps.google.com/?q=Infygru+West+Saidapet+Chennai",
        phone: "+91-83002-90019",
        ratingCount: "47",
        ratingValue: "4.9",
        postalCode: "600015",
        streetAddress: "16, Murahari Street, West Saidapet",
    },
    {
        slug: "bangalore",
        name: "Bangalore",
        altNames: ["Bengaluru"],
        state: "Karnataka",
        stateCode: "KA",
        description: "Serving the Silicon Valley of India — 50+ Bangalore startups and enterprises trust Infygru for IT and compliance.",
        businessContext: "Bangalore (officially Bengaluru) is India's technology capital with 5,000+ IT companies, the highest density of unicorn startups in India, and a thriving ecosystem of SaaS, fintech, healthtech, and deep-tech companies. Home to global tech giants, aerospace (ISRO, HAL), and biotech firms — Bangalore's businesses demand enterprise-grade digital infrastructure.",
        whyChoose: "Infygru serves Bangalore's demanding startup and enterprise ecosystem with the same speed and quality they expect from Silicon Valley vendors — but at Indian pricing. Our remote-first delivery model means same-day standups, Slack-first communication, and sprint-based delivery that matches the fast-paced startup culture of Koramangala and Whitefield.",
        landmarks: [
            "Whitefield", "Koramangala", "HSR Layout", "Electronic City", "Indiranagar",
            "BTM Layout", "Marathahalli", "Bellandur", "Sarjapur Road", "Jayanagar",
            "JP Nagar", "Yeshwantpur", "Hebbal", "Manyata Tech Park", "Devanahalli",
        ],
        techParks: ["Electronic City", "Manyata Tech Park", "Bagmane Tech Park", "Embassy Golf Links", "RMZ Ecospace"],
        industries: ["IT & SaaS", "Aerospace & Defence", "Biotechnology", "E-commerce & Retail", "Fintech", "Education Technology"],
        businessCount: "50+",
        mapUrl: "https://maps.google.com/?q=Infygru+Bangalore",
        phone: "+91-83002-90019",
        ratingCount: "31",
        ratingValue: "4.8",
        postalCode: "",
        streetAddress: "",
    },
    {
        slug: "mumbai",
        name: "Mumbai",
        altNames: ["Bombay"],
        state: "Maharashtra",
        stateCode: "MH",
        description: "Serving India's financial capital with enterprise IT and compliance expertise.",
        businessContext: "Mumbai is India's financial capital and home to the BSE, NSE, major banks, insurance companies, Bollywood, and India's largest retail and manufacturing conglomerates. Maharashtra hosts the highest number of registered companies in India, making it a top market for compliance and registration services.",
        whyChoose: "Mumbai businesses trust Infygru for speed, reliability, and understanding of FEMA, RBI compliance, and Maharashtra-specific registrations. Our remote delivery means Mumbai clients get Infygru's full service suite without the premium Mumbai agency pricing.",
        landmarks: [
            "Bandra Kurla Complex", "Andheri", "Lower Parel", "Powai", "Navi Mumbai",
            "Thane", "Worli", "Nariman Point", "Goregaon", "Malad",
            "Kurla", "Dadar", "Vashi", "Belapur", "Mulund",
        ],
        techParks: ["MIDC Andheri", "Mindspace Juinagar", "Nirlon Knowledge Park", "SEEPZ", "Navi Mumbai IT Park"],
        industries: ["Banking & Finance", "Media & Entertainment", "Pharmaceuticals", "Real Estate", "Retail & FMCG", "Logistics"],
        businessCount: "30+",
        mapUrl: "https://maps.google.com/?q=Infygru+Mumbai",
        phone: "+91-83002-90019",
        ratingCount: "18",
        ratingValue: "4.9",
        postalCode: "",
        streetAddress: "",
    },
    {
        slug: "hyderabad",
        name: "Hyderabad",
        altNames: ["Cyberabad"],
        state: "Telangana",
        stateCode: "TG",
        description: "Trusted technology partner for Hyderabad's growing tech and pharma ecosystem.",
        businessContext: "Hyderabad (Cyberabad) is India's fastest-growing IT hub after Bangalore, with a concentration of pharma giants (Dr. Reddy's, Aurobindo), IT majors (Microsoft, Google, Amazon), and a thriving startup ecosystem. Telangana's proactive T-Hub and WE-Hub government programs make it India's most startup-friendly state.",
        whyChoose: "Infygru understands the Hyderabad tech ecosystem — from GHMC approvals and TS-iPASS single-window clearances to Telangana's IT export policies. Our team has helped Hyderabad startups from ideation through incorporation to digital launch.",
        landmarks: [
            "HITEC City", "Gachibowli", "Kondapur", "Madhapur", "Banjara Hills",
            "Jubilee Hills", "Kukatpally", "Secunderabad", "Uppal", "Nanakramguda",
            "Financial District", "Miyapur", "Kompally", "LB Nagar", "Manikonda",
        ],
        techParks: ["T-Hub", "WE-Hub", "HITEC City", "Raheja Mindspace", "Knowledge City"],
        industries: ["IT & Software", "Pharmaceuticals & Biotech", "Manufacturing", "Real Estate", "Retail", "Healthcare"],
        businessCount: "25+",
        mapUrl: "https://maps.google.com/?q=Infygru+Hyderabad",
        phone: "+91-83002-90019",
        ratingCount: "14",
        ratingValue: "4.8",
        postalCode: "",
        streetAddress: "",
    },
    {
        slug: "delhi",
        name: "Delhi",
        altNames: ["Delhi NCR", "New Delhi"],
        state: "Delhi NCR",
        stateCode: "DL",
        description: "Enterprise IT solutions for Delhi NCR's diverse business community.",
        businessContext: "Delhi NCR (including Noida, Gurugram, Faridabad, and Ghaziabad) is India's largest business market by number of registered companies and trade volume. Home to government procurement, defence PSUs, trading houses, media companies, and India's largest retail brands, Delhi NCR presents vast opportunities for businesses across sectors.",
        whyChoose: "Delhi NCR businesses dealing with Central Government tenders, MCA filings, and import-export operations rely on Infygru for compliance accuracy and fast turnarounds. We understand DGFT, MCD, and Central Government portal requirements specific to the region.",
        landmarks: [
            "Connaught Place", "Noida Sector 62", "Gurugram Cyber City", "Dwarka", "Nehru Place",
            "Okhla", "Faridabad", "Ghaziabad", "Rohini", "Pitampura",
            "Saket", "Vasant Kunj", "Lajpat Nagar", "Greater Noida", "Gurgaon DLF Cyber Hub",
        ],
        techParks: ["DLF Cyber City Gurugram", "Noida Special Economic Zone", "World Trade Tower Noida", "IHDP Business Park", "Spaze Towers Gurugram"],
        industries: ["Government & PSU", "Manufacturing & Auto", "Media & Publishing", "Retail & FMCG", "Education", "Real Estate"],
        businessCount: "20+",
        mapUrl: "https://maps.google.com/?q=Infygru+Delhi+NCR",
        phone: "+91-83002-90019",
        ratingCount: "11",
        ratingValue: "4.9",
        postalCode: "",
        streetAddress: "",
    },
    {
        slug: "coimbatore",
        name: "Coimbatore",
        altNames: ["Manchester of South India"],
        state: "Tamil Nadu",
        stateCode: "TN",
        description: "Empowering Coimbatore's manufacturing and textile enterprises with digital solutions.",
        businessContext: "Coimbatore is Tamil Nadu's second-largest city and India's leading hub for textile machinery, pumps, motors, and engineering goods. Known as the 'Manchester of South India', the city houses 25,000+ manufacturing MSMEs, a growing IT sector in TIDEL Park, and a prominent entrepreneurial community.",
        whyChoose: "Infygru speaks the language of Coimbatore's manufacturing and MSME community. We understand CITI (Confederation of Indian Textile Industry) requirements, industrial GST complexities, and the specific digitization needs of pump, motor, and engineering goods companies.",
        landmarks: [
            "RS Puram", "Gandhipuram", "Peelamedu", "TIDEL Park Coimbatore", "Saravanampatti",
            "Hopes College", "Avinashi Road", "Sidhapudur", "Race Course", "Kovaipudur",
            "Singanallur", "Sowripalayam", "Thudiyalur", "Sulur", "Kinathukadavu",
        ],
        techParks: ["TIDEL Park Coimbatore", "CODISSIA Trade Fair Complex", "CII Coimbatore", "KMCH Industrial Park"],
        industries: ["Textile Machinery", "Pumps & Motors", "IT & ITES", "Healthcare", "Educational Institutions", "Agriculture & Agri-tech"],
        businessCount: "35+",
        mapUrl: "https://maps.google.com/?q=Infygru+Coimbatore",
        phone: "+91-83002-90019",
        ratingCount: "22",
        ratingValue: "4.9",
        postalCode: "",
        streetAddress: "",
    },
];

// City + service specific title overrides for highest-value pages
const CITY_SERVICE_TITLE_OVERRIDES: Record<string, string> = {
    "web-development-chennai": "Web Development Company in Chennai | Custom Next.js & React Websites | Infygru",
    "web-development-bangalore": "Web Development Company in Bangalore | Next.js, React & Node.js Experts | Infygru",
    "web-development-mumbai": "Web Development Company in Mumbai | Enterprise Next.js Websites | Infygru",
    "web-development-hyderabad": "Web Development Company in Hyderabad | Custom Web Apps & React | Infygru",
    "web-development-delhi": "Web Development Company in Delhi NCR | Next.js & React Development | Infygru",
    "business-registration-chennai": "Company Registration in Chennai | Pvt Ltd, LLP, GST & Trademark | Infygru",
    "business-registration-bangalore": "Company Registration in Bangalore | Pvt Ltd, LLP, OPC, GST | Infygru",
    "business-registration-mumbai": "Company Registration in Mumbai | Private Limited, LLP & Compliance | Infygru",
    "business-registration-hyderabad": "Company Registration in Hyderabad | Startup Registration Telangana | Infygru",
    "business-registration-delhi": "Company Registration in Delhi NCR | Pvt Ltd, GST, Trademark | Infygru",
    "compliance-taxation-chennai": "GST Filing & ITR Services Chennai | Tax Compliance Experts | Infygru",
    "compliance-taxation-bangalore": "GST Filing & ITR Services Bangalore | Tax & Compliance Experts | Infygru",
    "n8n-automation-bangalore": "n8n Workflow Automation in Bangalore | Self-Hosted n8n for Startups | Infygru",
    "n8n-automation-chennai": "n8n Workflow Automation in Chennai | Enterprise Automation Experts | Infygru",
    "cloud-migration-bangalore": "Cloud Migration Services Bangalore | AWS, Azure & GCP Experts | Infygru",
    "cloud-migration-chennai": "Cloud Migration Services Chennai | AWS, Azure & GCP Migration | Infygru",
    "devops-bangalore": "DevOps Consulting in Bangalore | CI/CD, Kubernetes & Docker | Infygru",
    "devops-chennai": "DevOps Consulting in Chennai | CI/CD Pipeline & Kubernetes Setup | Infygru",
};

// City + service specific description overrides
const CITY_SERVICE_DESC_OVERRIDES: Record<string, string> = {
    "web-development-chennai": "Looking for the best web development company in Chennai? Infygru builds ultra-fast Next.js & React websites for Chennai businesses — OMR, Anna Nagar, T. Nagar & across Tamil Nadu. 90+ Lighthouse score. Starting ₹14,999. Free consultation.",
    "web-development-bangalore": "Top web development company in Bangalore (Bengaluru). Infygru builds enterprise Next.js, React & Node.js web apps for Koramangala, Whitefield, HSR Layout & all Bangalore startups. 90+ Lighthouse score. Free consultation.",
    "business-registration-chennai": "Register your company in Chennai in 5–7 days. Private Limited, LLP, OPC, GST, Trademark, MSME & FSSAI by expert CAs in Chennai. Transparent pricing from ₹2,499. Serving T. Nagar, Anna Nagar, OMR & all of Tamil Nadu.",
    "business-registration-bangalore": "Company registration in Bangalore (Bengaluru) in 5–7 days. Private Limited, LLP, OPC, GST, Trademark, MSME by expert CAs. Serving Koramangala, Whitefield, HSR Layout & all of Karnataka. From ₹2,499.",
    "cloud-migration-bangalore": "Expert cloud migration services in Bangalore for IT and SaaS companies. Zero-downtime migration to AWS, Azure or GCP. 30–50% cost reduction. Serving Electronic City, Whitefield, HITEC clusters. Free infrastructure assessment.",
    "cloud-migration-chennai": "Cloud migration services for Chennai enterprises. Zero-downtime AWS, Azure & GCP migration with 99.9% uptime SLA. Serving OMR IT Corridor, Tidel Park & Chennai manufacturers. Free infrastructure assessment.",
    "n8n-automation-bangalore": "n8n workflow automation for Bangalore startups and enterprises. Self-hosted n8n replacing Zapier/Make. Save 200+ hours/month. Serving Koramangala, Whitefield, HSR Layout. Free workflow discovery workshop.",
    "devops-bangalore": "DevOps consulting for Bangalore's tech companies. CI/CD pipeline setup, Kubernetes, Docker & Terraform. Sub-10-minute deployments. Serving Electronic City, Whitefield, Koramangala. Free pipeline audit.",
};

export function generateStaticParams() {
    const params: { slug: string; city: string }[] = [];
    for (const service of servicesData) {
        for (const city of cities) {
            params.push({ slug: service.slug, city: city.slug });
        }
    }
    return params;
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string; city: string }>;
}): Promise<Metadata> {
    const { slug, city: citySlug } = await params;
    const service = servicesData.find((s) => s.slug === slug);
    const city = cities.find((c) => c.slug === citySlug);

    if (!service || !city) return { title: "Not Found | Infygru" };

    const overrideKey = `${slug}-${citySlug}`;
    const title = CITY_SERVICE_TITLE_OVERRIDES[overrideKey]
        || `${service.title} in ${city.name} | Best ${service.title} Company ${city.name} | Infygru`;
    const description = CITY_SERVICE_DESC_OVERRIDES[overrideKey]
        || `Expert ${service.title} services in ${city.name}, ${city.state}. Infygru delivers enterprise-grade ${service.title} with 30-day delivery, 99.9% uptime SLA, and transparent pricing. Serving ${city.landmarks.slice(0, 4).join(", ")} & all of ${city.state}. Free consultation.`;

    const keywords = [
        ...(service.seoKeywords || []),
        `${service.title.toLowerCase()} in ${city.name}`,
        `${service.title.toLowerCase()} company ${city.name}`,
        `${service.title.toLowerCase()} services ${city.name}`,
        `best ${service.title.toLowerCase()} ${city.name}`,
        `top ${service.title.toLowerCase()} company ${city.name}`,
        `${service.title.toLowerCase()} agency ${city.name}`,
        `IT company ${city.name}`,
        `software company ${city.name}`,
        `hire ${service.title.toLowerCase()} experts ${city.name}`,
        ...(city.altNames || []).map(alt => `${service.title.toLowerCase()} ${alt}`),
        // Landmark-level keywords for top 5 landmarks
        ...city.landmarks.slice(0, 5).map(l => `${service.title.toLowerCase()} ${l}`),
    ];

    return {
        title,
        description,
        keywords,
        alternates: { canonical: `${BASE_URL}/services/${slug}/${citySlug}` },
        openGraph: {
            title,
            description,
            url: `${BASE_URL}/services/${slug}/${citySlug}`,
            images: [{ url: `${BASE_URL}/og-image.png`, width: 1200, height: 630 }],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
        },
    };
}

// Service-specific starting prices for schema
const SERVICE_PRICES: Record<string, { price: string; currency: string; note: string }> = {
    "web-development": { price: "14999", currency: "INR", note: "Starting price for a 5-page business website" },
    "business-registration": { price: "2499", currency: "INR", note: "Any one registration service" },
    "compliance-taxation": { price: "999", currency: "INR", note: "Individual ITR filing" },
    "n8n-automation": { price: "25000", currency: "INR", note: "Single workflow automation" },
    "cloud-migration": { price: "50000", currency: "INR", note: "Infrastructure assessment + migration planning" },
    "devops": { price: "35000", currency: "INR", note: "CI/CD pipeline setup" },
    "data-analytics": { price: "30000", currency: "INR", note: "Dashboard + data pipeline setup" },
    "security-operations": { price: "40000", currency: "INR", note: "Security assessment + SOC setup" },
};

// City-specific FAQ additions
const CITY_FAQS: Record<string, { question: string; answer: string }[]> = {
    "chennai": [
        {
            question: "Is Infygru based in Chennai?",
            answer: "Yes, Infygru Private Limited is headquartered in Chennai at 16, Murahari Street, West Saidapet, Chennai – 600015, Tamil Nadu. Being Chennai-based, we offer the fastest on-site turnaround, same-day meetings, and deep knowledge of Tamil Nadu's regulatory and business environment."
        },
        {
            question: "Which areas of Chennai do you serve?",
            answer: "We serve all areas of Chennai including Anna Nagar, T. Nagar, Guindy, OMR (IT Corridor), Velachery, Porur, Ambattur, Sholinganallur, Perungudi, Nungambakkam, Adyar, Chromepet, Tambaram, and Mylapore. For on-site visits, we cover all Chennai districts."
        },
        {
            question: "Do you help with Tamil Nadu-specific business registrations?",
            answer: "Yes. Beyond standard MCA registrations, we assist with Tamil Nadu Shops and Establishments Act registration, CMDA approvals, Tamil Nadu VAT-related transitions, Panchayat / Local Body trade licenses, and state-specific labour registrations required for businesses in Tamil Nadu."
        },
        {
            question: "What is the best area to register a startup in Chennai?",
            answer: "OMR (Old Mahabalipuram Road) is Chennai's IT Corridor and the best location for tech startups. Guindy hosts TIDEL Park and several industrial estates. Anna Nagar and T. Nagar are ideal for retail and professional services. Ambattur Industrial Estate suits manufacturing. Infygru can advise on the best registered office location for your business type."
        },
    ],
    "bangalore": [
        {
            question: "Is Bangalore also called Bengaluru?",
            answer: "Yes. Bangalore is the official English name and Bengaluru is the official Kannada name of the city. Both names refer to the same city — the capital of Karnataka and India's IT capital. For company registration and legal documents, 'Bengaluru' is used as the official city name."
        },
        {
            question: "Which areas of Bangalore (Bengaluru) do you serve?",
            answer: "We serve all areas of Bangalore including Whitefield, Koramangala, HSR Layout, Electronic City, Indiranagar, BTM Layout, Marathahalli, Bellandur, Sarjapur Road, Jayanagar, JP Nagar, Yeshwantpur, Hebbal, Manyata Tech Park, and Devanahalli. We serve the entire Bengaluru Urban and Rural districts."
        },
        {
            question: "Do you help Bangalore startups register companies and go digital simultaneously?",
            answer: "Yes — this is our most popular Bangalore package. We handle company incorporation (Private Limited or LLP), GST registration, and trademark filing while simultaneously building your website and setting up automation workflows. This parallel-track approach gets Bangalore startups fully operational in under 30 days."
        },
        {
            question: "What is the cheapest way to register a company in Bangalore?",
            answer: "Registering a One Person Company (OPC) or LLP is cheaper than a Private Limited Company. Under the SPICe+ scheme, government fees for companies with share capital up to ₹15 lakh are waived. Infygru's Basic plan at ₹2,499 includes one registration service with all government fees included. Contact us for a detailed cost breakdown."
        },
        {
            question: "Can Infygru help Bangalore startups with GST and compliance after registration?",
            answer: "Absolutely. Post-incorporation, we provide ongoing GST return filing (GSTR-1, GSTR-3B), annual ITR filing, TDS returns, and ROC annual compliance for Bangalore-based companies. Our Business Compliance plan at ₹4,999/year covers all mandatory annual filings."
        },
    ],
    "mumbai": [
        {
            question: "Which areas of Mumbai do you serve?",
            answer: "We serve all areas of Mumbai including Bandra Kurla Complex, Andheri, Lower Parel, Powai, Navi Mumbai, Thane, Worli, Nariman Point, Goregaon, Malad, Kurla, Dadar, Vashi, Belapur, and Mulund. We also serve the extended MMR (Mumbai Metropolitan Region)."
        },
        {
            question: "Do you handle FEMA and RBI compliance for Mumbai businesses?",
            answer: "Yes. For Mumbai-based businesses dealing with foreign investment, FEMA compliance, RBI reporting, and FPI registrations are handled by our compliance team. We also assist with SEBI-related filings for financial services companies."
        },
    ],
    "hyderabad": [
        {
            question: "Which areas of Hyderabad do you serve?",
            answer: "We serve all areas of Hyderabad including HITEC City, Gachibowli, Kondapur, Madhapur, Banjara Hills, Jubilee Hills, Kukatpally, Secunderabad, Uppal, Nanakramguda, Financial District, Miyapur, Kompally, LB Nagar, and Manikonda."
        },
        {
            question: "Can you help with TS-iPASS and T-Hub Hyderabad registrations?",
            answer: "Yes. We assist Hyderabad startups with Telangana's TS-iPASS single-window clearance, T-Hub incubation applications, WE-Hub registration for women entrepreneurs, and Telangana MSME registrations that unlock state-specific startup benefits."
        },
    ],
    "delhi": [
        {
            question: "Which areas of Delhi NCR do you serve?",
            answer: "We serve all of Delhi NCR including Connaught Place, Noida Sector 62, Gurugram Cyber City, Dwarka, Nehru Place, Okhla, Rohini, Pitampura, Saket, Vasant Kunj, Lajpat Nagar, Greater Noida, and Gurgaon DLF Cyber Hub."
        },
        {
            question: "Do you handle Import Export Code (IEC) and DGFT registrations for Delhi businesses?",
            answer: "Yes. Many Delhi NCR businesses are involved in import-export trade. We handle Import Export Code (IEC) registration with DGFT, RCMC registration with export promotion councils, and AD code registration with banks for export businesses."
        },
    ],
    "coimbatore": [
        {
            question: "Which areas of Coimbatore do you serve?",
            answer: "We serve all areas of Coimbatore including RS Puram, Gandhipuram, Peelamedu, TIDEL Park Coimbatore, Saravanampatti, Hopes College, Avinashi Road, Sidhapudur, Race Course, Kovaipudur, Singanallur, Sowripalayam, and Thudiyalur."
        },
        {
            question: "Do you help Coimbatore manufacturers with MSME and industrial registrations?",
            answer: "Yes. We specialize in MSME/Udyam registrations for Coimbatore's manufacturing SMEs, CITI membership assistance, Pollution Control Board (PCB) consent applications, and factory license applications — along with digitizing their business operations."
        },
    ],
};

export default async function ServiceCityPage({
    params,
}: {
    params: Promise<{ slug: string; city: string }>;
}) {
    const { slug, city: citySlug } = await params;
    const service = servicesData.find((s) => s.slug === slug);
    const city = cities.find((c) => c.slug === citySlug);

    if (!service || !city) notFound();

    const startingPrice = SERVICE_PRICES[slug];
    const cityFaqs = CITY_FAQS[citySlug] || [];
    const otherCities = cities.filter((c) => c.slug !== citySlug).slice(0, 5);

    // ── Schemas ────────────────────────────────────────────────────────────────

    const localServiceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${BASE_URL}/services/${slug}/${citySlug}#service`,
        name: `${service.title} in ${city.name}`,
        description: service.description,
        url: `${BASE_URL}/services/${slug}/${citySlug}`,
        provider: { "@id": `${BASE_URL}/#organization` },
        areaServed: [
            {
                "@type": "City",
                name: city.name,
                containedInPlace: {
                    "@type": "State",
                    name: city.state,
                    containedInPlace: { "@type": "Country", name: "India" },
                },
            },
            ...city.landmarks.map(l => ({ "@type": "Place", name: `${l}, ${city.name}` })),
        ],
        ...(startingPrice ? {
            offers: {
                "@type": "Offer",
                price: startingPrice.price,
                priceCurrency: startingPrice.currency,
                description: startingPrice.note,
                seller: { "@id": `${BASE_URL}/#organization` },
                url: `${BASE_URL}/pricing`,
            },
        } : {}),
        aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: city.ratingValue,
            reviewCount: city.ratingCount,
            bestRating: "5",
            worstRating: "1",
        },
    };

    const localBusinessSchema = city.streetAddress ? {
        "@context": "https://schema.org",
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": `${BASE_URL}/services/${slug}/${citySlug}#localbusiness`,
        name: `Infygru — ${service.title} in ${city.name}`,
        url: `${BASE_URL}/services/${slug}/${citySlug}`,
        telephone: "+91-83002-90019",
        email: "info@infygru.com",
        priceRange: "₹₹-₹₹₹",
        address: {
            "@type": "PostalAddress",
            streetAddress: city.streetAddress,
            addressLocality: city.name,
            addressRegion: city.state,
            postalCode: city.postalCode,
            addressCountry: "IN",
        },
        areaServed: city.landmarks.map(l => ({ "@type": "Place", name: `${l}, ${city.name}` })),
        hasMap: city.mapUrl,
        aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: city.ratingValue,
            reviewCount: city.ratingCount,
            bestRating: "5",
        },
        openingHoursSpecification: [
            {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                opens: "09:00",
                closes: "18:00",
            },
        ],
    } : null;

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
            { "@type": "ListItem", position: 2, name: "Offerings", item: `${BASE_URL}/offerings` },
            { "@type": "ListItem", position: 3, name: service.title, item: `${BASE_URL}/services/${slug}` },
            { "@type": "ListItem", position: 4, name: city.name, item: `${BASE_URL}/services/${slug}/${citySlug}` },
        ],
    };

    const allFaqs = [
        {
            question: `Do you provide ${service.title} services in ${city.name}?`,
            answer: `Yes, Infygru provides ${service.title} services across all of ${city.name}${city.altNames?.length ? ` (${city.altNames.join(" / ")})` : ""} including ${city.landmarks.slice(0, 6).join(", ")} and beyond. Our remote-first delivery model ensures full service quality regardless of your exact location in ${city.state}.`,
        },
        {
            question: `What is the cost of ${service.title} in ${city.name}?`,
            answer: startingPrice
                ? `${service.title} in ${city.name} starts from ₹${Number(startingPrice.price).toLocaleString("en-IN")} (${startingPrice.note}). Enterprise projects are custom-scoped. We offer the same transparent, no-hidden-fee pricing for ${city.name} clients as for all our customers. Visit our pricing page or WhatsApp us for a detailed quote.`
                : `${service.title} pricing in ${city.name} is project-scoped. We offer transparent, no-hidden-fee pricing. Contact us for a free assessment and detailed quote tailored to your ${city.name} business requirements.`,
        },
        {
            question: `Why choose Infygru for ${service.title} in ${city.name}?`,
            answer: `Infygru combines enterprise-grade technical depth with a local understanding of ${city.state}'s market. We offer 30-day delivery, 99.9% uptime SLA, transparent pricing, dedicated account managers, and ${city.ratingValue}/5 star rating from ${city.ratingCount}+ ${city.name} clients. ${city.whyChoose}`,
        },
        {
            question: `How long does ${service.title} take in ${city.name}?`,
            answer: `Our standard ${service.title} delivery timeline for ${city.name} clients: discovery and planning (3–5 days), core implementation (15–25 days), testing and launch (5–7 days) — total 30 days or less. Complex enterprise projects have custom timelines agreed upfront. We use a sprint-based model with weekly progress updates.`,
        },
        ...cityFaqs,
        ...(service.faqs || []),
    ];

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: allFaqs.map(faq => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
    };

    return (
        <div className="min-h-screen bg-white">
            <JsonLd data={localServiceSchema} />
            <JsonLd data={breadcrumbSchema} />
            <JsonLd data={faqSchema} />
            {localBusinessSchema && <JsonLd data={localBusinessSchema} />}

            {/* ── Hero ── */}
            <section className="relative py-14 bg-slate-950 overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:3rem_3rem]" />
                <div className="absolute top-0 right-1/4 w-[500px] h-[300px] bg-amber-500/8 rounded-full blur-[100px] pointer-events-none" />

                <div className="container mx-auto px-4 max-w-5xl relative z-10">
                    {/* Breadcrumb */}
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-6 flex-wrap">
                        <Link href="/" className="hover:text-slate-300 transition-colors">Home</Link>
                        <ChevronRight className="w-3 h-3" />
                        <Link href="/offerings" className="hover:text-slate-300 transition-colors">Offerings</Link>
                        <ChevronRight className="w-3 h-3" />
                        <Link href={`/services/${slug}`} className="hover:text-slate-300 transition-colors">{service.title}</Link>
                        <ChevronRight className="w-3 h-3" />
                        <span className="text-slate-300">{city.name}</span>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                        <MapPin className="w-4 h-4 text-amber-400" />
                        <span className="text-amber-400 text-sm font-bold">
                            {city.name}{city.altNames?.length ? ` / ${city.altNames[0]}` : ""}, {city.state}
                        </span>
                    </div>

                    <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
                        {service.title} in {city.name}
                    </h1>
                    <p className="text-slate-400 text-base md:text-lg leading-relaxed font-light max-w-2xl mb-6">
                        Enterprise-grade {service.title} for businesses in {city.name}. {city.description}
                    </p>

                    {/* Quick trust signals */}
                    <div className="flex flex-wrap gap-3 mb-7">
                        <span className="flex items-center gap-1.5 text-xs font-bold text-amber-300 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-full">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {city.ratingValue}/5 from {city.ratingCount}+ {city.name} clients
                        </span>
                        <span className="flex items-center gap-1.5 text-xs font-bold text-green-300 bg-green-500/10 border border-green-500/20 px-3 py-1.5 rounded-full">
                            <Zap className="w-3.5 h-3.5" /> 30-Day Delivery
                        </span>
                        <span className="flex items-center gap-1.5 text-xs font-bold text-slate-300 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
                            <Shield className="w-3.5 h-3.5" /> No Hidden Fees
                        </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                        <a href={`https://wa.me/918300290019?text=Hi, I need ${service.title} services in ${city.name}`} target="_blank" rel="noopener noreferrer">
                            <Button className="bg-amber-500 hover:bg-amber-400 text-white font-bold rounded-xl shadow-lg hover:-translate-y-0.5 transition-all">
                                Get Free Quote in {city.name} <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                        </a>
                        <a href="tel:+918300290019" className="flex items-center gap-2 text-slate-300 hover:text-amber-400 transition-colors text-sm font-medium">
                            <Phone className="w-4 h-4" />
                            {city.phone}
                        </a>
                    </div>
                </div>
            </section>

            {/* Trust bar */}
            <div className="bg-slate-50 border-b border-slate-200">
                <div className="container mx-auto px-4 max-w-5xl py-4">
                    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500 font-medium">
                        {[
                            `✓ ${city.businessCount} Businesses Served in ${city.name}`,
                            "✓ 30-Day Delivery Guarantee",
                            "✓ 99.9% Uptime SLA",
                            "✓ Free Initial Consultation",
                            "✓ No Hidden Fees",
                            "✓ Dedicated Account Manager",
                        ].map((item) => (
                            <span key={item}>{item}</span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 max-w-5xl py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* ── Main Content ── */}
                    <div className="lg:col-span-2 space-y-12">

                        {/* Why Infygru in City */}
                        <div>
                            <h2 className="font-heading text-2xl font-extrabold text-slate-900 mb-5 tracking-tight">
                                Why Choose Infygru for {service.title} in {city.name}?
                            </h2>
                            <div className="space-y-4 text-slate-600 leading-relaxed">
                                <p className="font-medium text-slate-800">{service.longDescription}</p>
                                <p>{city.whyChoose}</p>
                                <p>
                                    Our remote-first delivery model means {city.name}-based clients receive the same quality and responsiveness as our Chennai headquarters clients. Daily standups via video call, shared project management boards (Notion/Linear), and our 2-hour WhatsApp response SLA ensure you are never out of the loop — whether you are in {city.landmarks[0]} or {city.landmarks[1]}.
                                </p>
                            </div>
                        </div>

                        {/* City Business Ecosystem */}
                        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6">
                            <h2 className="font-heading text-xl font-extrabold text-slate-900 mb-3 tracking-tight flex items-center gap-2">
                                <Building2 className="w-5 h-5 text-amber-500" />
                                {city.name} Business Ecosystem
                            </h2>
                            <p className="text-slate-600 text-sm leading-relaxed mb-4">{city.businessContext}</p>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                                {city.industries.map((industry) => (
                                    <div key={industry} className="flex items-center gap-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg px-3 py-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                                        {industry}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Core Capabilities */}
                        <div>
                            <h2 className="font-heading text-2xl font-extrabold text-slate-900 mb-6 tracking-tight">
                                {service.title} Services We Offer in {city.name}
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {service.features.map((feature, idx) => (
                                    <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-200 hover:bg-amber-50/30 transition-all group">
                                        <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-amber-200 transition-colors">
                                            <CheckCircle2 className="w-4 h-4 text-amber-600" />
                                        </div>
                                        <span className="text-slate-800 font-medium text-sm pt-1">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Process / Delivery Timeline */}
                        <div>
                            <h2 className="font-heading text-2xl font-extrabold text-slate-900 mb-6 tracking-tight flex items-center gap-2">
                                <Clock className="w-5 h-5 text-amber-500" />
                                Our {city.name} Delivery Process
                            </h2>
                            <div className="relative">
                                <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-slate-200" />
                                <div className="space-y-5">
                                    {[
                                        { step: "01", title: "Free Consultation (Day 1)", desc: `WhatsApp or video call with our ${city.name} solutions team. We understand your requirements, timeline, and budget.` },
                                        { step: "02", title: "Custom Proposal (Day 2–3)", desc: "We send a detailed proposal with tech stack, timeline, deliverables, and fixed pricing — no surprises." },
                                        { step: "03", title: "Kickoff & Sprint Planning (Day 4–5)", desc: "Kickoff call, project board set up, weekly sprint plan agreed. You have full visibility from Day 1." },
                                        { step: "04", title: "Delivery in Sprints (Day 5–25)", desc: "2-week sprints with working demos at each milestone. Daily async updates. Zero ambiguity." },
                                        { step: "05", title: "Launch & Handover (Day 25–30)", desc: "Go-live with zero downtime. Full documentation, training, and 30-day post-launch support included." },
                                    ].map((step, i) => (
                                        <div key={i} className="flex gap-5 relative">
                                            <div className="w-10 h-10 rounded-full bg-slate-950 text-white flex items-center justify-center text-xs font-black shrink-0 z-10 border-2 border-white shadow-md">
                                                {step.step}
                                            </div>
                                            <div className="pt-1.5 pb-2">
                                                <h3 className="font-heading text-sm font-bold text-slate-900 mb-1">{step.title}</h3>
                                                <p className="text-slate-500 text-xs leading-relaxed">{step.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Pricing on page */}
                        {startingPrice && (
                            <div className="bg-gradient-to-br from-amber-50 to-white border border-amber-200 rounded-2xl p-6">
                                <h2 className="font-heading text-xl font-extrabold text-slate-900 mb-2 tracking-tight flex items-center gap-2">
                                    <TrendingUp className="w-5 h-5 text-amber-500" />
                                    {service.title} Pricing in {city.name}
                                </h2>
                                <p className="text-slate-600 text-sm mb-4">Same transparent pricing for all cities. No metro premium. No hidden fees.</p>
                                <div className="flex items-baseline gap-2 mb-2">
                                    <span className="font-heading text-4xl font-extrabold text-slate-900">₹{Number(startingPrice.price).toLocaleString("en-IN")}</span>
                                    <span className="text-slate-500 text-sm">onwards</span>
                                </div>
                                <p className="text-slate-500 text-xs mb-4">{startingPrice.note}</p>
                                <div className="flex gap-3">
                                    <Link href="/pricing">
                                        <Button variant="outline" size="sm" className="font-bold border-amber-300 text-amber-700 hover:bg-amber-50">
                                            View All Plans
                                        </Button>
                                    </Link>
                                    <a href={`https://wa.me/918300290019?text=Hi, I need a quote for ${service.title} in ${city.name}`} target="_blank" rel="noopener noreferrer">
                                        <Button size="sm" className="font-bold bg-amber-500 hover:bg-amber-400 text-white rounded-xl">
                                            Get Custom Quote
                                        </Button>
                                    </a>
                                </div>
                            </div>
                        )}

                        {/* Areas served */}
                        <div>
                            <h2 className="font-heading text-xl font-extrabold text-slate-900 mb-3 tracking-tight">
                                Areas We Serve in {city.name}
                            </h2>
                            <p className="text-slate-500 text-sm mb-4">
                                We provide {service.title} services across all major business districts in {city.name}{city.altNames?.length ? ` (${city.altNames.join(", ")})` : ""}:
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {city.landmarks.map((area) => (
                                    <span key={area} className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-100 text-amber-800 font-medium">
                                        <MapPin className="w-3 h-3" />
                                        {area}
                                    </span>
                                ))}
                            </div>
                            {city.techParks.length > 0 && (
                                <div className="mt-4">
                                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Key Tech Parks & Business Hubs</p>
                                    <div className="flex flex-wrap gap-2">
                                        {city.techParks.map((park) => (
                                            <span key={park} className="text-xs px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-slate-600 font-medium">
                                                {park}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* FAQ */}
                        <div className="border-t border-slate-100 pt-8">
                            <h2 className="font-heading text-2xl font-extrabold text-slate-900 mb-6 tracking-tight">
                                Frequently Asked Questions — {service.title} in {city.name}
                            </h2>
                            <div className="space-y-4">
                                {allFaqs.map((faq, idx) => (
                                    <div key={idx} className="bg-slate-50/50 border border-slate-100 rounded-2xl p-6 hover:bg-white hover:border-amber-100 transition-all">
                                        <h3 className="text-slate-900 font-bold text-sm mb-2.5 flex items-start gap-2.5">
                                            <span className="text-amber-500 font-black text-xs mt-0.5 shrink-0">Q.</span>
                                            {faq.question}
                                        </h3>
                                        <p className="text-slate-600 text-sm leading-relaxed pl-6">{faq.answer}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* ── Sidebar ── */}
                    <div className="space-y-6">
                        {/* Sticky CTA */}
                        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 sticky top-24">
                            <div className="flex items-center gap-2 mb-3">
                                <MapPin className="w-4 h-4 text-amber-600" />
                                <span className="text-amber-700 font-bold text-sm">{city.name}, {city.state}</span>
                            </div>
                            <div className="flex items-center gap-1 mb-3">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                                ))}
                                <span className="text-xs text-slate-600 ml-1 font-medium">{city.ratingValue} ({city.ratingCount}+ reviews)</span>
                            </div>
                            <h3 className="font-heading text-base font-bold text-slate-900 mb-2">
                                Free {service.title} Consultation
                            </h3>
                            <p className="text-slate-600 text-xs mb-4 leading-relaxed">
                                Get a detailed proposal for your {city.name} project within 24 hours. No commitment required.
                            </p>
                            <a href={`https://wa.me/918300290019?text=Hi, I need ${service.title} services in ${city.name}`} target="_blank" rel="noopener noreferrer" className="block mb-3">
                                <Button size="sm" className="w-full font-bold bg-amber-500 hover:bg-amber-400 text-white rounded-xl shadow-md hover:-translate-y-0.5 transition-all">
                                    WhatsApp Us Now
                                </Button>
                            </a>
                            <a href="tel:+918300290019" className="flex items-center justify-center gap-2 text-sm font-medium text-slate-700 hover:text-amber-600 transition-colors">
                                <Phone className="w-4 h-4" />
                                +91-83002-90019
                            </a>
                            <p className="text-center text-xs text-slate-400 mt-3">Response within 2 hours · Mon–Sat</p>
                        </div>

                        {/* Key Benefits */}
                        {service.benefits && (
                            <div className="bg-slate-950 rounded-2xl p-6 text-white">
                                <h3 className="font-heading text-sm font-bold mb-4 flex items-center gap-2 uppercase tracking-widest">
                                    <Star className="w-4 h-4 text-amber-400" />
                                    Key Benefits
                                </h3>
                                <ul className="space-y-3">
                                    {service.benefits.map((b: string, i: number) => (
                                        <li key={i} className="flex items-center gap-2.5 text-sm text-slate-300">
                                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                                            {b}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* More services in this city */}
                        <div>
                            <h3 className="font-heading text-xs font-bold text-slate-900 mb-3 uppercase tracking-widest">
                                More Services in {city.name}
                            </h3>
                            <div className="space-y-2">
                                {servicesData.filter(s => s.slug !== slug).slice(0, 5).map((s) => (
                                    <Link
                                        key={s.slug}
                                        href={`/services/${s.slug}/${citySlug}`}
                                        className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:border-amber-200 hover:bg-amber-50 transition-all group"
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                                        <span className="text-xs font-medium text-slate-700 group-hover:text-amber-700 transition-colors flex-1">
                                            {s.title} in {city.name}
                                        </span>
                                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-amber-500 transition-colors" />
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Same service, other cities */}
                        <div>
                            <h3 className="font-heading text-xs font-bold text-slate-900 mb-3 uppercase tracking-widest">
                                {service.title} in Other Cities
                            </h3>
                            <div className="space-y-2">
                                {otherCities.map((c) => (
                                    <Link
                                        key={c.slug}
                                        href={`/services/${slug}/${c.slug}`}
                                        className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:border-amber-200 hover:bg-amber-50 transition-all group"
                                    >
                                        <MapPin className="w-3.5 h-3.5 text-slate-400 group-hover:text-amber-500 transition-colors shrink-0" />
                                        <span className="text-xs font-medium text-slate-700 group-hover:text-amber-700 transition-colors flex-1">
                                            {service.title} in {c.name}
                                        </span>
                                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-amber-500 ml-auto transition-colors" />
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* View full service */}
                        <div className="text-center">
                            <Link href={`/services/${slug}`} className="text-xs text-amber-600 hover:text-amber-500 font-medium transition-colors">
                                View full {service.title} service page →
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Band */}
            <section className="py-16 bg-slate-950 relative overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:2.5rem_2.5rem]" />
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[150px] bg-amber-500/10 rounded-full blur-[80px] pointer-events-none" />
                <div className="container mx-auto px-4 max-w-3xl text-center relative z-10">
                    <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight">
                        Start Your {service.title} Project in {city.name}
                    </h2>
                    <p className="text-slate-400 mb-2 font-light max-w-xl mx-auto">
                        Join {city.businessCount} businesses across {city.name}{city.altNames?.length ? ` (${city.altNames[0]})` : ""} scaling with Infygru.
                    </p>
                    <p className="text-slate-500 text-sm mb-8">Free consultation. No commitment. Response within 2 hours.</p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <a href={`https://wa.me/918300290019?text=Hi, I need ${service.title} services in ${city.name}`} target="_blank" rel="noopener noreferrer">
                            <Button size="lg" className="font-heading font-extrabold h-13 px-8 text-base shadow-xl hover:-translate-y-1 transition-transform bg-amber-500 hover:bg-amber-400 text-white rounded-xl">
                                Get Free Consultation <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                        </a>
                        <Link href="/pricing">
                            <Button size="lg" variant="outline" className="font-heading font-bold h-13 px-8 text-base border-white/20 text-white hover:bg-white/10 rounded-xl">
                                View Pricing
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
