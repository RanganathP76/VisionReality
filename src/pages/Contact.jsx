import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Hero } from "../components/Blocks";
import { COMPANY } from "../data/company";

const OPTIONS = ["School ERP", "College ERP", "Hospital ERP", "Custom Software / App Development", "Website / E-Commerce Build", "Social Media Management", "Digital Marketing & SEO", "Digitalized Business (Complete Management)", "Maintenance & Automation"];

export default function Contact() {
  const { search } = useLocation();
  const [service, setService] = useState(OPTIONS[0]);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    const wanted = new URLSearchParams(search).get("interest");
    if (OPTIONS.includes(wanted)) setService(wanted);
  }, [search]);

  const submit = async (e) => {
    e.preventDefault();
    const form = e.target;
    setStatus("sending");
    try {
      await fetch(COMPANY.formUrl, { method: "POST", body: new FormData(form), mode: "no-cors" });
      form.reset();
      setStatus("sent");
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <>
      <Hero eyebrow="Contact" title="Book an ERP demo or start a project" text="Send us a message, call, or chat on WhatsApp." />
      <section className="section">
        <div className="wrap contact">
          <div className="card">
            <h2 className="h3">Contact details</h2>
            <p><a href={`tel:${COMPANY.phoneLink}`}>{COMPANY.phone}</a></p>
            {COMPANY.email && <p><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></p>}
            <p>{COMPANY.city}, {COMPANY.state}, India</p>
          </div>
          <form className="card form" onSubmit={submit}>
            <label>Your name<input name="name" required /></label>
            <label>Email<input name="email" type="email" required /></label>
            <label>Mobile number<input name="phone" type="tel" required /></label>
            <label>What are you looking for?
              <select name="service" value={service} onChange={(e) => setService(e.target.value)}>
                {OPTIONS.map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
            <label>Details<textarea name="message" rows="4" required /></label>
            <button className="btn btn-gold" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Send message"}
            </button>
            <p role="status">
              {status === "sent" && "Message sent. We will be in touch."}
              {status === "error" && `Could not send. Please call ${COMPANY.phone}.`}
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
