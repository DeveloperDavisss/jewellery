import { SiteHeader } from "@/components/layout/site-header";

export default function ContactPage() {
  return (
    <div className="site-shell">
      <SiteHeader active="contact" />
      <main className="contact-canvas">
        <section className="contact-content">
          <p className="contact-index">02 / Contact</p>
          <h1>Private enquiries and personal appointments.</h1>

          <div className="contact-grid">
            <a href="mailto:contact@clariva.com">
              <span>Email</span>
              <strong>contact@clariva.com</strong>
            </a>
            <a href="tel:+5541">
              <span>Telephone</span>
              <strong>+55 41 xxxx-xxxx</strong>
            </a>
            <a
              href="https://www.instagram.com/clariva.jewellery/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Instagram</span>
              <strong>@clariva.jewellery</strong>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
