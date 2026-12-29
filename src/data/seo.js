import { ERPS } from "./erps";
import { B2C } from "./b2c";
import { SERVICE_PAGES } from "./services";

const entry = (title, description, keywords) => ({ title, description, keywords });

export const PAGES = {
  "/": entry("Vision Reality | School, College & Hospital ERP, Software Company in Bangalore",
    "Vision Reality is a Bengaluru IT company with School, College and Hospital ERP software, B2C products, custom software, websites and social media management.",
    ["Vision Reality", "VisionReality", "Vision Reality Bangalore", "Vision Reality ERP", "Vision Reality software company", "ERP company Bangalore", "IT company Karnataka", "software company Bangalore"]),
  "/products": entry("Products: ERP Software and Apps | Vision Reality",
    "Vision Reality products: School ERP, College ERP, Hospital ERP, Nutri-Uta, Surprise4U and ATS Resume Intelligence.",
    ["Vision Reality products", "ERP software Bangalore", "ERP software Karnataka"]),
  ...Object.fromEntries(ERPS.map((e) => [`/${e.slug}`, entry(e.title, e.description, e.keywords)])),
  ...Object.fromEntries(B2C.map((p) => [`/products/${p.slug}`, entry(p.title, p.description, p.keywords)])),
  "/services": entry("Software, Website & Social Media Services in Bangalore | Vision Reality",
    "Custom software, websites, social media management, digital marketing, SEO and automation from Vision Reality, Bengaluru.",
    ["IT services Bangalore", "digital marketing Bangalore", "SEO services Karnataka"]),
  ...Object.fromEntries(SERVICE_PAGES.map((s) => [`/services/${s.slug}`, entry(s.title, s.description, s.keywords)])),
  "/portfolio": entry("Our Work | Vision Reality", "Cuztory.in, the Kalki Motors booking platform and the Vision Reality app.",
    ["Vision Reality portfolio", "Cuztory", "Kalki Motors"]),
  "/about": entry("About Vision Reality | Founded by Ranganath P in Bengaluru",
    "Vision Reality is an IT product and service company in Bengaluru, founded by Ranganath P in 2025.",
    ["Ranganath P", "Ranganath P Vision Reality", "Vision Reality founder"]),
  "/contact": entry("Contact Vision Reality | Book an ERP Demo",
    "Call +91 74833 88536 or send a message to book a school, college or hospital ERP demo with Vision Reality, Bengaluru.",
    ["ERP demo Bangalore", "Vision Reality contact"]),
};
