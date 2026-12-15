import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/pages.personal-assessment.css?raw";

export const Route = createFileRoute("/pages_/personal-assessment")({
  head: () => ({
    meta: [
      { title: "Personal Assessment | Artistic Hair Transplant Centre" },
      { name: "description", content: "Request a personal hair restoration assessment from Artistic Hair Transplant Centre in Nairobi." },
    ],
  }),
  component: PersonalAssessment,
});

function PersonalAssessment() {
  const [treatment, setTreatment] = useState("Not sure yet");

  useEffect(() => {
    const interest = new URLSearchParams(window.location.search).get("interest");
    const interests: Record<string, string> = {
      fue: "FUE hair transplant",
      smp: "Scalp micropigmentation (SMP)",
      prp: "PRP hair treatment",
    };
    if (interest && interests[interest]) setTreatment(interests[interest]);
  }, []);

  function submitAssessment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const message = [
      "Hello Artistic Clinic, I would like a personal assessment.",
      `Name: ${values.get("name")}`,
      `Phone: ${values.get("phone")}`,
      `Email: ${values.get("email")}`,
      `Treatment: ${values.get("treatment")}`,
      `Preferred contact: ${values.get("preferredContact")}`,
      values.get("message") ? `Message: ${values.get("message")}` : "",
    ].filter(Boolean).join("\n");
    window.location.assign(`https://wa.me/254705501870?text=${encodeURIComponent(message)}`);
  }

  return (
    <>
      <style>{capturedCSS}</style>
      <div className="artistic-assessment-page">
        <header className="assessment-header">
          <a className="assessment-brand" href="/" aria-label="Artistic Clinic home">
            <span>ARTISTIC</span><small>HAIR TRANSPLANT CENTRE</small>
          </a>
          <nav aria-label="Main navigation">
            <a href="/">Home</a>
            <a href="/pages/our-medical-team">Our Team</a>
            <a href="/pages/hair-transplant-before-after">Patient Gallery</a>
            <a className="assessment-call" href="tel:+254722691272">Call the clinic</a>
          </nav>
        </header>

        <main className="assessment-main">
          <section className="assessment-intro" aria-labelledby="assessment-heading">
            <span className="assessment-eyebrow">ARTISTIC HAIR TRANSPLANT CENTRE · NAIROBI</span>
            <h1 id="assessment-heading">Get your personal assessment</h1>
            <p>Tell us a little about what you’re looking for. Our team will follow up to discuss suitable options and next steps.</p>
            <div className="assessment-contact-card">
              <strong>Prefer to speak with us?</strong>
              <a href="tel:+254722691272">+254 722 691 272</a>
            </div>
          </section>

          <form className="assessment-form" onSubmit={submitAssessment}>
            <div className="assessment-form-heading">
              <span>PERSONAL ASSESSMENT</span>
              <h2>Your details</h2>
              <p>WhatsApp will open with your enquiry ready to send to the clinic.</p>
            </div>

            <label htmlFor="assessment-name">Full name</label>
            <input id="assessment-name" name="name" autoComplete="name" required />

            <div className="assessment-fields-row">
              <div>
                <label htmlFor="assessment-phone">Phone number</label>
                <input id="assessment-phone" name="phone" type="tel" autoComplete="tel" required />
              </div>
              <div>
                <label htmlFor="assessment-email">Email address</label>
                <input id="assessment-email" name="email" type="email" autoComplete="email" required />
              </div>
            </div>

            <label htmlFor="assessment-treatment">What would you like to discuss?</label>
            <select id="assessment-treatment" name="treatment" value={treatment} onChange={event => setTreatment(event.target.value)}>
              <option>Not sure yet</option>
              <option>FUE hair transplant</option>
              <option>Scalp micropigmentation (SMP)</option>
              <option>PRP hair treatment</option>
              <option>Other hair restoration concern</option>
            </select>

            <label htmlFor="assessment-contact-method">How should we contact you?</label>
            <select id="assessment-contact-method" name="preferredContact" defaultValue="WhatsApp">
              <option>WhatsApp</option>
              <option>Phone call</option>
              <option>Email</option>
            </select>

            <label htmlFor="assessment-message">Anything you’d like us to know? <span>(optional)</span></label>
            <textarea id="assessment-message" name="message" rows={4} />

            <button type="submit">Continue to WhatsApp <span aria-hidden="true">→</span></button>
            <small className="assessment-privacy">Your message is only prepared for the clinic after you submit this form. You can review it in WhatsApp before sending.</small>
          </form>
        </main>

        <footer className="assessment-footer">
          <span>Artistic Hair Transplant Centre · Nairobi, Kenya</span>
          <a href="/">Return to home</a>
        </footer>
      </div>
    </>
  );
}
