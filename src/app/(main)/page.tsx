import { getSiteSettings, getClients, getTestimonials } from "@/lib/directus";
import { HomeClient } from "./HomeClient";
import { JsonLd } from "@/components/JsonLd";
import type { Metadata } from "next";

const BASE_URL = "https://infygru.com";

export const metadata: Metadata = {
    title: "Infygru | Web Development Company Chennai & Company Registration India",
    description: "Infygru — Chennai's leading web development company and business registration service. Custom Next.js websites from ₹14,999, Private Limited company registration from ₹2,499, GST filing, n8n automation & cloud migration. 300+ projects delivered. Free consultation.",
    keywords: [
        "web development company Chennai",
        "best web development company in Chennai",
        "company registration India",
        "private limited company registration India",
        "how to register a company in India",
        "GST registration India",
        "GST registration Chennai",
        "Next.js development company India",
        "custom website development Chennai",
        "n8n automation India",
        "cloud migration services India",
        "IT company Chennai",
        "software company Chennai",
        "startup registration India",
        "trademark registration India",
        "web design company Chennai",
        "affordable website development India",
        "business registration services Chennai",
        "digital transformation company India",
        "DevOps consulting India",
    ],
    alternates: { canonical: BASE_URL },
    openGraph: {
        url: BASE_URL,
        title: "Infygru | Web Development Company Chennai & Company Registration India",
        description: "Chennai's leading IT company. Custom Next.js websites from ₹14,999, Private Limited registration from ₹2,499, GST filing, n8n automation & cloud migration. 300+ projects. Free consultation.",
    },
};

const homePageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${BASE_URL}/#homepage`,
    name: "Infygru — Enterprise IT Solutions & Business Services",
    url: BASE_URL,
    description: "Chennai's leading enterprise IT company offering web development, n8n automation, cloud migration, DevOps, AI solutions, business registration, and compliance services across India.",
    isPartOf: { "@id": `${BASE_URL}/#website` },
    about: { "@id": `${BASE_URL}/#organization` },
    speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "h2", ".hero-description"],
    },
};

// Server component to fetch data for the homepage
export default async function Home() {
    const [settings, clients, testimonials] = await Promise.all([
        getSiteSettings(),
        getClients(),
        getTestimonials()
    ]);

    return (
        <>
            <JsonLd data={homePageSchema} />
            <HomeClient
                settings={settings}
                clients={clients}
                testimonials={testimonials}
            />
        </>
    );
}
