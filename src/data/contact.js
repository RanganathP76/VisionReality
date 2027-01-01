import site from "./site.json";

export const EMAIL = "anjivantech@gmail.com";

// Up to three numbers. Add yours in site.json ("phones"); empty ones are hidden.
export const PHONES = site.phones.filter((p) => p.trim()).map((p) => ({ label: p.trim(), tel: "+" + p.replace(/\D/g, "") }));
