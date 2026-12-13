import styles from "./contact.module.css";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <main>
      <section className={`section ${styles.contactSection}`} id="contact">
        <p className="eyebrow">Contact</p>
        <h1 className={styles.contactTitle}>
          Let&apos;s build something<br />Extraordinary.
        </h1>
        <ContactForm styles={styles} />
      </section>

      <div className="quote-section">
        <p className="quote-text">&ldquo;Code is poetry written for machines to read.&rdquo;</p>
        <p className="quote-attribution">— Umang Khemka</p>
      </div>
    </main>
  );
}
