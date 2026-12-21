import { ArrowRight, ArrowDown, ArrowUpRight } from "lucide-react";
import SubjectArt from "./SubjectArt";
export default function Cover({
  bn,
  start,
  track,
}: {
  bn: boolean;
  start: () => void;
  track: (v: string) => void;
}) {
  const t = (a: string, b: string) => (bn ? b : a);
  return (
    <div className="cover">
      <div className="sheet" aria-hidden="true" />
      <div className="ribbon" />
      <div className="intro">
        <h1>
          {t("Play.", "খেলো।")}
          <br />
          {t("Explore.", "ঘুরে দেখো।")}
          <br />
          {t("Learn.", "শেখো।")}
        </h1>
        <p>
          {t(
            "Choose a subject, solve everyday problems and discover something new with every question.",
            "বিষয় বেছে নাও, বাস্তব জীবনের সমস্যা সমাধান করো আর প্রতিটি প্রশ্নে নতুন কিছু শেখো।",
          )}
        </p>
        <button className="begin" onClick={start}>
          <ArrowRight />
          {t("Start Your Adventure", "যাত্রা শুরু করো")}
        </button>
      </div>
      <aside className="indexPanel">
        <div className="panelTitle">
          <div>
            <i>{t("Class 1–10", "শ্রেণি ১–১০")}</i>
            <h2>{t("Choose your path", "শেখার পথ বেছে নাও")}</h2>
          </div>
          <svg aria-hidden="true" viewBox="0 0 110 110">
            <defs>
              <pattern
                id="stripe"
                width="5"
                height="5"
                patternUnits="userSpaceOnUse"
              >
                <path stroke="#da8528" d="M0 0V5" />
              </pattern>
            </defs>
            <circle cx="81" cy="25" r="20" fill="#9bea58" />
            <path d="M81 5a20 20 0 010 40" fill="#ffcb81" />
            <path d="M81 5a20 20 0 010 40" fill="url(#stripe)" />
            <g transform="rotate(14 57 72)">
              <path d="M31 96a29 29 0 0158 0" fill="#09aaf3" />
              <path d="M60 67q24 10 24 29h6a29 29 0 00-30-29" fill="#1077ca" />
            </g>
            <path d="M36 16L94 63A38 38 0 0136 16" fill="#fe6479" />
            <circle cx="24" cy="51" r="19" fill="#ffc56d" />
            <path d="M5 51a19 19 0 0138 0" fill="#ffec39" />
            <path d="M5 51a19 19 0 0138 0" fill="url(#stripe)" />
          </svg>
        </div>
        {[
          ["bd", t("Bangladesh", "বাংলাদেশ")],
          ["global", t("Global Games", "বিশ্বের গেম")],
          ["uk", t("British Curriculum", "ব্রিটিশ কারিকুলাম")],
        ].map(([key, name]) => (
          <a key={key} href="#worlds" onClick={() => track(key)}>
            {name}
            <ArrowUpRight size={18} />
          </a>
        ))}
      </aside>
      <img
        src="/explorer.webp"
        className="explorer"
        width="616"
        height="1250"
        fetchPriority="high"
        alt=""
      />
      <a className="featureLink" href="#worlds" onClick={() => track("bd")}>
        <SubjectArt index={5} />
        <div>
          <span>{t("Subject spotlight", "আজকের বিষয়")}</span>
          <strong>{t("Geography & Seasons", "ভূগোল ও ঋতু")}</strong>
          {t("Explore subjects", "বিষয় দেখো")} <ArrowRight size={17} />
        </div>
      </a>
      <a className="downlink" href="#worlds">
        {t("Explore all worlds", "সব জগৎ দেখো")} <ArrowDown size={16} />
      </a>
    </div>
  );
}
