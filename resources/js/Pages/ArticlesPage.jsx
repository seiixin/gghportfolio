import React from "react";
import GuestLayout from "../Layouts/GuestLayout";

/* =========================
 * DATA
 * ========================= */
const articles = [
  {
    img: "/articles/1.jpg",
    link: "https://www.facebook.com/share/p/184dFfVgEy/",
    text: `In April 2024, my friend and I started Gig Groove Hub as a small freelance software development team.
We were students. We didn’t have investors, offices, or guarantees. We took on capstone projects and small business systems not because it was easy...`,
  },
  {
    img: "/articles/2.jpg",
    link: "https://www.facebook.com/share/p/1KQEmb3qpo/",
    text: `Done deal.
Officially started na ang project. ✅`,
  },
  {
    img: "/articles/3.jpg",
    link: "https://www.facebook.com/share/p/1CmSYMxHT5/",
    text: `A productive and inspiring business meeting today. Grateful for the opportunity and excited for a potential long-term partnership ahead.`,
  },
  {
    img: "/articles/4.jpg",
    link: "https://www.facebook.com/share/p/1T96b1h6Fb/",
    text: `Exciting News!
We’re thrilled to announce our successful partnership with Lesgo Logistics x GGH Software!
Together, we’re driving innovation, efficiency, and seamless solutions to take logistics and technology to the next level.`,
  },
];

/* =========================
 * PAGE
 * ========================= */
export default function ArticlesPage() {
  return (
    <GuestLayout>
      <section className="py-20 text-white">
        <div className="mx-auto max-w-7xl px-6">
          {/* HEADER */}
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold">Articles</h1>
            <p className="mt-3 text-white/70">
              Updates, milestones, and partnerships from GGH Software
            </p>
          </div>

          {/* GRID */}
          <div
            className="
              grid
              grid-cols-1
              gap-10
              sm:grid-cols-2
              lg:grid-cols-3
            "
          >
            {articles.map((article, index) => (
              <ArticleCard
                key={index}
                img={article.img}
                link={article.link}
                text={article.text}
              />
            ))}
          </div>
        </div>
      </section>
    </GuestLayout>
  );
}

/* =========================
 * CARD (UNCHANGED STYLE)
 * ========================= */
function ArticleCard({ img, link, text }) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="
        block
        rounded-2xl
        bg-black
        text-white
        shadow-xl
        transition
        hover:-translate-y-2
        hover:shadow-2xl
      "
    >
      <img
        src={img}
        alt=""
        className="h-64 w-full rounded-t-2xl object-cover"
        draggable={false}
      />

      <div className="p-5 text-left text-sm leading-relaxed">
        {text}
      </div>
    </a>
  );
}
