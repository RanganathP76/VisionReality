import { ERPS } from "./erps";
import { PROJECTS } from "./projects";
import { SERVICE_PAGES } from "./services";

const entry = (title, description, keywords) => ({ title, description, keywords });

export const PAGES = {
  "/": entry("Vision Reality | School, College, Hospital, Gym & Salon ERP, Bangalore",
    "Vision Reality is a Bengaluru company that develops School, College, Hospital, Gym and Salon ERP software and offers software, website and social media services.",
    ["Vision Reality", "VisionReality", "Vision Reality Bangalore", "Vision Reality ERP", "Vision Reality software company", "ERP company Bangalore", "IT company Karnataka", "software company Bangalore"]),
  "/products": entry("ERP Software Products: School, College, Hospital, Gym, Salon | Vision Reality",
    "Vision Reality ERP products for schools, colleges, hospitals, gyms and salons in Bangalore and Karnataka.",
    ["Vision Reality products", "ERP software Bangalore", "ERP software Karnataka"]),
  ...Object.fromEntries(ERPS.map((e) => [`/${e.slug}`, entry(e.title, e.description, e.keywords)])),
  "/projects": entry("Client Projects & Case Studies | Vision Reality",
    "Websites and web apps Vision Reality has built and delivered for clients.",
    ["Vision Reality projects", "software case studies", "web development portfolio Bangalore"]),
  ...Object.fromEntries(PROJECTS.map((p) => [`/projects/${p.slug}`, entry(p.title, p.description, p.keywords)])),
  "/services": entry("Software, Website & Social Media Services in Bangalore | Vision Reality",
    "Custom software, websites, social media management, digital marketing, SEO and automation from Vision Reality, Bengaluru.",
    ["IT services Bangalore", "digital marketing Bangalore", "SEO services Karnataka"]),
  ...Object.fromEntries(SERVICE_PAGES.map((s) => [`/services/${s.slug}`, entry(s.title, s.description, s.keywords)])),
  "/about": entry("About Vision Reality | Founded by Ranganath P in Bengaluru",
    "Vision Reality is an IT product and service company in Bengaluru, founded by Ranganath P in 2025.",
    ["Ranganath P", "Ranganath P Vision Reality", "Vision Reality founder"]),
  "/contact": entry("Contact Vision Reality | Book an ERP Demo",
    "Call +91 74833 88536 or send a message to book a school, college, hospital, gym or salon ERP demo with Vision Reality, Bengaluru.",
    ["ERP demo Bangalore", "Vision Reality contact"]),
};
