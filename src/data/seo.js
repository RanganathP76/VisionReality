import { SERVICE_PAGES } from "./services";

const entry = (title, description, keywords) => ({ title, description, keywords });

export const PAGES = {
  "/": entry("Vision Reality | Software Products & Digital Services, Bangalore",
    "Vision Reality is a Bengaluru company founded by Ranganath P, with its own software products and website, software and social media services.",
    ["Vision Reality", "VisionReality", "Vision Reality Bangalore", "Vision Reality software company", "Ranganath P", "IT company Karnataka", "software company Bangalore"]),
  "/products": entry("Our Products: Cuztory, Nutri-Uta, Surprise4U & More | Vision Reality",
    "Vision Reality products: Cuztory, Nutri-Uta, ATS Resume Intelligence, Surprise4U and Kalki Motors.",
    ["Vision Reality products", "Cuztory", "Nutri-Uta", "ATS Resume Intelligence", "Surprise4U", "Kalki Motors"]),
  "/services": entry("Software, Website & Social Media Services in Bangalore | Vision Reality",
    "Custom software, websites, social media management, digital marketing, SEO and automation from Vision Reality, Bengaluru.",
    ["IT services Bangalore", "digital marketing Bangalore", "SEO services Karnataka"]),
  ...Object.fromEntries(SERVICE_PAGES.map((s) => [`/services/${s.slug}`, entry(s.title, s.description, s.keywords)])),
  "/about": entry("About Vision Reality | Founded by Ranganath P in Bengaluru",
    "Vision Reality is an IT product and service company in Bengaluru, owned and founded by Ranganath P in 2025.",
    ["Ranganath P", "Ranganath P Vision Reality", "Vision Reality founder", "About Vision Reality"]),
  "/contact": entry("Contact Vision Reality | Bengaluru",
    "Call +91 74833 88536 or send a message to Vision Reality, Bengaluru, about our products and services.",
    ["Vision Reality contact", "software company contact Bangalore"]),
};
