import { ERPS } from "./erps";

export const PAGES = {
  "/": {
    title: "Vision Reality | School, College & Hospital ERP Software, Bangalore",
    description: "Vision Reality is a Bengaluru IT company building cloud ERP software for schools, colleges and hospitals, plus websites, custom software and social media management.",
  },
  "/erp": {
    title: "ERP Software in Bangalore for Schools, Colleges, Hospitals | Vision Reality",
    description: "Cloud ERP software from Vision Reality for schools, colleges and hospitals in Bangalore and Karnataka. Hosted and managed by our team.",
  },
  ...Object.fromEntries(ERPS.map((e) => [`/${e.slug}`, { title: e.title, description: e.description }])),
  "/services": {
    title: "Software, Website & Social Media Services in Bangalore | Vision Reality",
    description: "Custom software development, websites, apps, SEO, digital marketing and social media management from Vision Reality, Bengaluru.",
  },
  "/portfolio": {
    title: "Our Work and Products | Vision Reality",
    description: "Cuztory.in, the Kalki Motors booking platform and the Vision Reality app.",
  },
  "/about": {
    title: "About Vision Reality | Founded by Ranganath P in Bengaluru",
    description: "Vision Reality is an IT product and service company in Bengaluru, founded by Ranganath P in 2025.",
  },
  "/contact": {
    title: "Contact Vision Reality | Book an ERP Demo",
    description: "Call +91 74833 88536 or send a message to book a school, college or hospital ERP demo with Vision Reality, Bengaluru.",
  },
};
