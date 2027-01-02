import { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import { EMAIL, PHONES } from "../data/contact";
import { Hero, Band, Flow, Faqs } from "../components/ui";
import { PROJECTS } from "../data/projects";

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwh6Uz30QupjxHM7wkYRIHcffvnH-unG9BYz5GyftXW-9ToGY0S7cEDRGjPZ4Bu94qk/exec";

const OPTIONS = [
  ["Products", PROJECTS.map((p) => p.name)],
  ["The Complete Package", ["Digitalized Business (Complete Management)"]],
  ["Development", ["Custom Software Development", "Website Development", "Custom Software / App Development", "Website / E-Commerce Build", "Vision Reality Ready-Made Products"]],
  ["Marketing & Growth", ["Digital Marketing & Meta/Google Ads", "SEO & Google Presence", "Social Media Management"]],
  ["Technical Support", ["Business Automation & Integrations", "Website & Software Maintenance"]],
];
const NEXT = [
  ["You send a message", "Tell us what you are looking for."],
  ["We get in touch", "Our team contacts you to understand your need."],
  ["Discussion", "We talk through your project or question."],
  ["Clear proposal", "You get the scope and price before anything starts."],
];
const FAQ = [
  ["How do I reach you?", "Send the form or call any of our numbers."],
  ["What can you build?", "Websites, e-commerce stores, web and mobile apps, and custom software."],
  ["Where are you based?", "We are based in Bengaluru, Karnataka."],
];

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [interest, setInterest] = useState("Digitalized Business (Complete Management)");

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("interest");
    if (wanted) setInterest(wanted);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setIsSubmitting(true);
    setIsSuccess(false);
    try {
      await fetch(SCRIPT_URL, { method: "POST", body: new FormData(form), mode: "no-cors" });
      setIsSuccess(true);
      form.reset();
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (err) {
      console.error(err);
      alert("Your message was not sent. Check your internet connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Hero current="Contact" title="Let's Discuss Your Digital Future" text="Whether you want to automate your business, build custom software, or hand over your entire digital ecosystem—we are ready to execute." />

      <Band tone="cream">
        <div className="contact">
          <div>
            <h2 style={{ marginBottom: 10 }}>Contact Information</h2>
            <ul className="info">
              <li><Phone /><div><b>Call us</b>{PHONES.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>)}</div></li>
              {PHONES[0] && <li><MessageCircle /><div><b>WhatsApp</b><a href={`https://wa.me/${PHONES[0].tel.slice(1)}`} target="_blank" rel="noopener noreferrer">Start a chat</a></div></li>}
              <li><Mail /><div style={{ minWidth: 0 }}><b>Email us</b><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div></li>
              <li><MapPin /><div><b>Location</b>Bengaluru, Karnataka, India</div></li>
            </ul>
          </div>

          <form className="form" onSubmit={handleSubmit}>
            {isSuccess && <p className="ok full" role="status">Message sent. We will be in touch soon.</p>}
            <label className="full">Your Name<input name="name" type="text" autoComplete="name" required /></label>
            <label>Email Address<input name="email" type="email" autoComplete="email" required /></label>
            <label>Mobile Number<input name="phone" type="tel" autoComplete="tel" required /></label>
            <label className="full">What are you looking for?
              <select name="service" value={interest} onChange={(e) => setInterest(e.target.value)}>
                {OPTIONS.map(([group, list]) => <optgroup key={group} label={group}>{list.map((o) => <option key={o} value={o}>{o}</option>)}</optgroup>)}
              </select>
            </label>
            <label className="full">Project Details<textarea name="message" rows="5" placeholder="Tell us about your business and what you need" required /></label>
            <div className="full"><button type="submit" className="btn btn-gold" disabled={isSubmitting}>{isSubmitting ? "Sending message..." : <>Send message<Send /></>}</button></div>
          </form>
        </div>
      </Band>

      <Band title="What happens next"><Flow items={NEXT} /></Band>
      <Band tone="cream" title="Before you write"><Faqs items={FAQ} /></Band>
    </>
  );
}
