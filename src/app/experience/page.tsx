import Image from "next/image";
import styles from "./experience.module.css";



const experiences = [
  {
    logo: "/investeq-logo.png",
    company: "InvestEQ · Unite Technologies",
    role: "Full Stack Quant Developer Intern",
    dates: "Oct 2026 – Present",
    points: [
      "Core developer in a 3-person team building InvestEQ (investeq.co.in), a trade advisory web app and mobile app live on the App Store and Google Play with 50+ users and 10 paying subscribers.",
      "Work across a Spring Boot (JHipster) and PostgreSQL backend, a React + TypeScript frontend and a Capacitor mobile app.",
      "Built the trading core: multi-leg options group trades, trigger-based live P&L, automatic closing at stop-loss or target, and order placement through the Dhan API. Redis snapshots keep prices available after market hours and on holidays.",
      "Built payments and onboarding: Razorpay (including native UPI checkout on Android), Cashfree webhooks, coupons and GST billing, and Digio KYC with DigiLocker.",
      "Built admin and marketing tools: WhatsApp campaigns via Omniflow with checkout offer links, marketing performance reports, and digitally signed (DSC) trade reports.",
      "Hardened security across payments, webhooks, OTP and admin endpoints, and set up GitHub Actions CI/CD with automatic production deploys.",
    ],
  },
  {
    logo: "/zipNom-logo.png",
    company: "Zipnom",
    role: "Software Developer Intern",
    dates: "Feb 2026 – Apr 2026",
    points: [
      "Built admin APIs for Verizol AI, a subscription platform for company LLP data: user management, subscriptions, dashboards, sales analytics and request tracking, plus company data and review APIs for users.",
      "Integrated APIs across the admin and user panels with role-based access control, and built the UI for key dashboard pages.",
      "Improved stability and fixed image loading and performance issues on Medny AI, a doctor–patient appointment booking platform.",
      "Implemented image and video compression with AWS MediaConvert, automated marketing emails through Zoho CRM, and added cross-login authentication to the doctor dashboard.",
      "Deployed the Money Mati project on AWS EC2, handling server setup and deployment workflows.",
    ],
  },
];

export default function ExperiencePage() {
  return (
    <main>
      <section className={`section ${styles.heroSection}`} id="experience-hero">
        <p className="eyebrow">Career</p>
        <h1 className={styles.heroHeading}>
          Professional<br />Experience
        </h1>
      </section>

      <section className={`section ${styles.expSection}`} id="experience">
        {experiences.map((exp) => (
          <article className={styles.expEntry} key={exp.company}>
            <div className={styles.expLeft}>
              <div className={styles.expLogo}>
                <Image
                  src={exp.logo}
                  alt={`${exp.company} logo`}
                  width={140}
                  height={140}
                />
              </div>

              <div className={styles.expInfo}>
                <p className={styles.expDates}>{exp.dates}</p>
                <h2 className={styles.expRole}>{exp.role}</h2>
                <p className={styles.expCompany}>{exp.company}</p>
              </div>
            </div>

            <div className={styles.expDivider} />

            <ul className={styles.expPoints}>
              {exp.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </main>
  );
}