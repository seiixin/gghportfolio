import React from "react";
import { Link } from "@inertiajs/react";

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
We’re thrilled to announce our successful partnership with Lesgo Logistics x GGH Software!`,
  },
];

export default function Articles() {
  // Always show ONLY 3
  const visibleArticles = articles.slice(0, 3);

  return (
    <section className="py-24 text-white">
      {/* HEADER */}
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-bold">Articles</h2>

        <Link
          href="/articlespage"
          className="
            mt-4
            inline-flex
            items-center
            gap-2
            rounded-full
            bg-white/10
            px-6
            py-2
            text-sm
            transition
            hover:bg-white/20
          "
        >
          more →
        </Link>
      </div>

      {/* GRID */}
      <div className="mx-auto max-w-7xl px-6">
        <div
          className="
            grid
            grid-cols-1
            gap-8
            md:grid-cols-3
          "
        >
          {visibleArticles.map((article, index) => (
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
  );
}

/* ===============================
   CARD
================================ */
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
