import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    kicker: "Healthcare Platform",
    name: "HopCare",
    subtitle: "Full-Stack Healthcare Management Platform",
    desc: "A full-stack healthcare platform enabling seamless appointment booking, prescription handling, and doctor–patient interaction through secure, role-based dashboards.",
    note: "JWT-secured role-based access, conflict-free appointment scheduling, and digital prescriptions — all built on a single-source-of-truth backend.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Zustand", "Tailwind CSS"],
    image: "/hopcare.webp",
    source: "https://github.com/Umang-Khemka/Hopcare-Reactjs",
    live: "https://hopcare-reactjs.onrender.com",
  },
  {
    kicker: "Video Conferencing",
    name: "Meetly",
    subtitle: "Real-Time Video Conferencing Platform",
    desc: "A full-stack video conferencing platform that lets users start, join, and manage meetings seamlessly — with guest access, meeting history, and real-time video, audio, chat, and screen sharing.",
    note: "WebRTC powers live video and screen sharing, while Socket.IO keeps chat and participant state in sync across every client.",
    tags: ["React.js", "Node.js", "Express.js", "Socket.IO", "WebRTC", "JWT", "Zustand", "Bootstrap"],
    image: "/meetly.webp",
    source: "https://github.com/Umang-Khemka/Meetly",
    live: "https://meetly-3.onrender.com",
  },
  {
    kicker: "Vacation Rentals",
    name: "Stayora",
    subtitle: "Vacation Rental & Booking Platform",
    desc: "A full-stack vacation rental platform where hosts list properties and users browse, book, and manage accommodations by location, category, and price through a responsive interface.",
    note: "Wishlist, reviews, and Cloudinary-backed image management make listings easy to discover, save, and book.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Zustand", "Tailwind CSS", "Cloudinary"],
    image: "/stayora.webp",
    source: "https://github.com/Umang-Khemka/stayora",
    live: "https://stayora-luge.onrender.com",
  },
];

export default function ProjectList({ Heading = "h2" }: { Heading?: "h1" | "h2" }) {
  return (
    <>
      <div className="projects-intro scroll-reveal reveal-up">
        <p className="eyebrow">Featured work</p>
        <Heading className="heading">Selected Projects</Heading>
        <p className="eyebrow">Explore more open source work and experiments on GitHub.</p>
        <a className="intro-link" href="https://github.com/Umang-Khemka" target="_blank" rel="noopener noreferrer">
          GitHub <ArrowUpRight size={18} />
        </a>
      </div>

      {projects.map((p, i) => {
        // Alternate sides: even rows image-left, odd rows text-left
        const imageFirst = i % 2 === 0;
        const visual = (
          <div className={`project-visual scroll-reveal ${imageFirst ? "reveal-left" : "reveal-right"} slow`}>
            <div className="project-image-box">
              <Image className="project-img" src={p.image} alt={`${p.name} preview`} width={600} height={390} />
            </div>
          </div>
        );
        const info = (
          <div className={`project-info scroll-reveal ${imageFirst ? "reveal-right" : "reveal-left"}`}>
            <p className="project-kicker">
              <b>{String(i + 1).padStart(2, "0")}</b> {p.kicker}
            </p>
            <h3>{p.name}</h3>
            <p>{p.subtitle}</p>
            <p className="project-desc">{p.desc}</p>
            <blockquote className="project-note">{p.note}</blockquote>
            <div className="tags">
              {p.tags.map((t) => <span key={t}>{t}</span>)}
            </div>
            <div className="project-links">
              <a href={p.source} target="_blank" rel="noopener noreferrer">
                Source code <ArrowUpRight size={18} />
              </a>
              <a href={p.live} target="_blank" rel="noopener noreferrer">
                View project <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        );
        return (
          <article className="project" key={p.name}>
            {imageFirst ? <>{visual}{info}</> : <>{info}{visual}</>}
          </article>
        );
      })}
    </>
  );
}
