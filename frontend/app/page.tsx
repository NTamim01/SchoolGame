"use client";
import { useState, useEffect } from "react";
import {
  Orbit,
  ArrowRight,
  Castle,
  FlaskConical,
  BookOpen,
  Languages,
  Landmark,
  Globe2,
  Bot,
  Trees,
  Rocket,
  Wallet,
  Star,
  Volume2,
} from "lucide-react";
import Schools from "./Schools";
import Password from "./Password";
import Island from "./Island";
import { worlds, bn, bands, subjects, gradeBand } from "../../shared/worlds";
type Dashboard = {
  school: string;
  role: string;
  handle: string;
  grade: number;
  tasks: number[];
  records: {
    id: string;
    name: string;
    members: number;
    handle: string;
    grade: number;
    wins: number[];
    legacy: number;
  }[];
  missions: {
    id: number;
    title: string;
    hint: string;
    kind: "choice" | "text" | "number";
    items: string[];
  }[];
  drafts: { id: number; body: string; status: string }[];
};
const icons = [
  Castle,
  FlaskConical,
  BookOpen,
  Languages,
  Landmark,
  Globe2,
  Bot,
  Trees,
  Rocket,
  Wallet,
];
export default function Page() {
  const [data, set] = useState<Dashboard>(),
    [bangla, toggle] = useState(false),
    [login, show] = useState(false),
    [id, select] = useState(-1),
    [local, setLocal] = useState(true),
    [round, setRound] = useState(0),
    [solved, solve] = useState(false),
    [band, choose] = useState(1),
    [answer, pick] = useState<string[]>([]),
    [msg, say] = useState(""),
    [error, fail] = useState(""),
    [busy, wait] = useState(false),
    [paused, pause] = useState(false);
  const t = (a: string, b: string) => (bangla ? b : a),
    names = local ? subjects : bangla ? bn : worlds,
    game = data?.missions[id],
    wins = data?.records[0]?.wins || [];
  function open(i: number) {
    select(i);
    solve(false);
    if (i >= 40) setRound(i >= 80 ? 1 : 0);
    pick([]);
    say("");
    pause(false);
    window.scrollTo(0, 0);
  }
  async function run(path = "dashboard", body?: object) {
    wait(true);
    fail("");
    try {
      const response = await fetch(
        "/api/v1/" + path,
        body
          ? {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "x-learnverse": "1",
              },
              body: JSON.stringify(body),
            }
          : {},
      );
      if (response.status === 401) {
        set(undefined);
        if (body) {
          show(true);
          fail(
            path === "login"
              ? "Check your username and password."
              : "Session expired. Sign in again.",
          );
        }
        return;
      }
      if (!response.ok) throw Error();
      if (path === "logout") {
        set(undefined);
        open(-1);
        return;
      }
      const result = await response.json();
      if (path === "play") {
        solve(result.correct);
        say(
          result.correct
            ? (result.stars
                ? t("Excellent! +1 star", "চমৎকার! +১ তারা")
                : t("Correct! Already earned", "সঠিক! আগেই অর্জিত")) +
                " " +
                result.explanation
            : t("Try again. ", "আবার চেষ্টা করো। ") + game?.hint,
        );
        if (!result.correct) return;
      }
      if (path === "dashboard") {
        set(result);
        if (result.grade) choose(gradeBand(result.grade));
      } else {
        const res = await fetch("/api/v1/dashboard");
        if (!res.ok) throw Error();
        const fresh = await res.json();
        if (path === "play" && data) fresh.missions = data.missions;
        set(fresh);
        if (path === "login" && fresh.grade && id < 0) {
          choose(gradeBand(fresh.grade));
          setLocal(true);
        }
        show(false);
      }
    } catch {
      fail("Could not complete this action. Check the server and try again.");
    } finally {
      wait(false);
    }
  }
  useEffect(() => {
    void run();
  }, []);
  function start(i = -1) {
    open(i);
    if (!data) show(true);
  }
  const map = (
    <section id="worlds">
      <small>{t("THE WORLD MAP", "বিশ্ব মানচিত্র")}</small>
      <h2>
        {local
          ? "বাংলাদেশের পাঠশালা"
          : t("Explore learning worlds", "শেখার জগৎ ঘুরে দেখো")}
      </h2>
      <div className="row tracks">
        {[true, false].map((v) => (
          <button
            key={String(v)}
            aria-pressed={local === v}
            className={local === v ? "" : "soft"}
            onClick={() => setLocal(v)}
          >
            {v ? "🇧🇩 বাংলাদেশ" : "🌍 " + t("Global games", "বিশ্বের গেম")}
          </button>
        ))}
      </div>
      {local && (
        <p lang="bn">
          বিষয় বেছে নাও।{" "}
          {data?.role === "student" && (
            <>
              এই স্তরে অর্জন ★{" "}
              {wins.filter((x) => x >= 40 && x % 4 === band).length}/20
            </>
          )}
        </p>
      )}
      <div className="row">
        {bands.map((b, i) => (
          <button
            className={band === i ? "" : "soft"}
            key={b}
            onClick={() => choose(i)}
          >
            {t("Class ", "শ্রেণি ")}
            {b}
          </button>
        ))}
      </div>
      {local && (
        <div className="row round">
          {[0, 1].map((x) => (
            <button
              key={x}
              aria-pressed={round === x}
              className={round === x ? "" : "soft"}
              onClick={() => setRound(x)}
            >
              {x ? "অনুশীলন ২" : "অনুশীলন ১"}
            </button>
          ))}
        </div>
      )}
      <div className="grid">
        {names.map((name, i) => {
          const Icon = icons[i],
            n = (local ? 40 + 40 * round : 0) + i * 4 + band;
          return (
            <button
              key={name}
              className="card"
              disabled={
                busy || (data?.role === "teacher" && data.tasks.includes(n))
              }
              onClick={() =>
                data?.role === "teacher" ? run("assign", { id: n }) : start(n)
              }
            >
              <Icon size={32} />
              <strong>{name}</strong>
              {data?.missions[n].title}
              <span>
                {data?.role === "teacher"
                  ? data.tasks.includes(n)
                    ? "Assigned"
                    : "Assign to school"
                  : wins.includes(n)
                    ? "★ " + t("Replay", "আবার খেলো")
                    : local
                      ? "খেলো"
                      : t("Explore", "খেলো")}{" "}
                →
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
  return (
    <main lang={bangla ? "bn" : "en"}>
      <header>
        <button
          className="brand"
          onClick={() => {
            show(false);
            open(-1);
          }}
        >
          <Orbit color="#7145ef" size={34} />
          LearnVerse
        </button>
        {!data && !login && (
          <nav>
            <a href="#worlds">{t("Worlds", "জগৎ")}</a>
            <a href="#how">{t("How it works", "কীভাবে কাজ করে")}</a>
          </nav>
        )}
        {data && (
          <Password
            t={t}
            handle={data.handle}
            finish={(message) => {
              set(undefined);
              open(-1);
              show(true);
              fail("");
              say(message);
            }}
          />
        )}
        <button className="soft" onClick={() => toggle(!bangla)}>
          {t("বাংলা", "English")}
        </button>
        <button
          disabled={busy}
          onClick={() => (data ? run("logout", {}) : show(true))}
        >
          {data ? t("Sign out", "বের হন") : t("Sign in", "প্রবেশ")}
        </button>
      </header>
      {error && <p role="alert">{error}</p>}
      {!data ? (
        login ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              run("login", Object.fromEntries(new FormData(e.currentTarget)));
            }}
          >
            <small>LEARNVERSE</small>
            {msg && <div role="status">{msg}</div>}
            <h2>{t("Welcome back", "স্বাগতম")}</h2>
            <label>
              {t("Username", "ব্যবহারকারী")}
              <input name="handle" required autoComplete="username" />
            </label>
            <label>
              {t("Password", "পাসওয়ার্ড")}
              <input name="password" type="password" required />
            </label>
            <button disabled={busy}>
              {busy ? "…" : t("Continue", "এগিয়ে যাও")}
            </button>
            <button
              type="button"
              className="soft"
              onClick={() => {
                show(false);
                open(-1);
              }}
            >
              ← {t("Home", "হোম")}
            </button>
          </form>
        ) : (
          <>
            <article>
              <div>
                <small>
                  ✦　
                  {t(
                    "PLAY. EXPLORE. LEARN. GROW.",
                    "খেলো। ঘুরে দেখো। শেখো। বড় হও।",
                  )}
                </small>
                <h1>
                  {t("An Entire Universe of ", "শেখার এক ")}
                  <em>{t("Learning", "মহাবিশ্ব")}</em> {t("Awaits.", "অপেক্ষায়।")}
                </h1>
                <p>
                  {t(
                    "Explore exciting worlds, complete educational missions, discover new skills, and make learning an unforgettable adventure.",
                    "নতুন জগৎ ঘুরে দেখো, মিশন শেষ করো আর আনন্দে শেখো।",
                  )}
                </p>
                <div className="row">
                  <button onClick={() => start()}>
                    {t("Start Your Adventure", "যাত্রা শুরু করো")}{" "}
                    <ArrowRight size={18} />
                  </button>
                  <a href="#worlds">
                    {t("Explore Learning Worlds", "জগৎ দেখো")}
                  </a>
                </div>
              </div>
              <Island />
            </article>
            {map}
            <section id="how">
              <h2>{t("How it works", "কীভাবে কাজ করে")}</h2>
              {t(
                "Choose a class and world. Sign in with your account. Solve a problem or choose the best answer. Earn one star for each new solution.",
                "শ্রেণি ও জগৎ বেছে নাও। নিজের অ্যাকাউন্টে প্রবেশ করো। সমস্যা সমাধান করো বা সঠিক উত্তর বেছে নাও। প্রতিটি নতুন সমাধানে একটি তারা পাবে।",
              )}
            </section>
          </>
        )
      ) : (
        <>
          {["admin", "platform"].includes(data.role) ? (
            <Schools data={data} t={t} refresh={() => run()} />
          ) : game && data.role === "student" ? (
            <section className="panel">
              <button disabled={busy} className="soft" onClick={() => open(-1)}>
                ←{" "}
                {
                  (id >= 40 ? subjects : bangla ? bn : worlds)[
                    Math.floor((id % 40) / 4)
                  ]
                }
              </button>{" "}
              <button onClick={() => pause(!paused)}>
                {paused ? t("Resume", "চালু") : t("Pause", "বিরতি")}
              </button>
              {!paused && (
                <>
                  <div className="questionInfo">
                    {local
                      ? "শ্রেণি " +
                        bands[id % 4] +
                        " · অনুশীলন " +
                        (id >= 80 ? "২" : "১")
                      : "Class " + bands[id % 4]}{" "}
                    ·{" "}
                    {game.kind === "choice"
                      ? local
                        ? "একটি উত্তর বেছে নাও"
                        : "Choose one answer"
                      : game.kind === "number"
                        ? local
                          ? "সংখ্যায় উত্তর লেখো"
                          : "Enter a number"
                        : local && Math.floor((id % 40) / 4) !== 2
                          ? "শব্দ লিখে উত্তর দাও"
                          : "Fill in the blank"}
                  </div>
                  <h2
                    lang={
                      local && Math.floor((id % 40) / 4) !== 2 ? "bn" : "en"
                    }
                  >
                    {game.title}
                  </h2>
                  {game.kind === "choice" ? (
                    <div className="choices">
                      {game.items.map((x, i) => (
                        <button
                          key={x}
                          disabled={busy || solved}
                          aria-pressed={answer[0] === x}
                          className={answer[0] === x ? "" : "soft"}
                          onClick={() => {
                            pick([x]);
                            say("");
                          }}
                        >
                          <b>{String.fromCharCode(65 + i)}</b>
                          {x}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <label className="entry">
                      {local ? "তোমার উত্তর" : "Your answer"}
                      <input
                        autoComplete="off"
                        maxLength={120}
                        disabled={busy || solved}
                        value={answer[0] ?? ""}
                        inputMode={game.kind === "number" ? "decimal" : "text"}
                        placeholder={
                          game.kind === "number"
                            ? local
                              ? "বাংলা বা ইংরেজি অঙ্ক"
                              : "Type your answer"
                            : "…"
                        }
                        onChange={(e) => {
                          pick([e.currentTarget.value]);
                          say("");
                        }}
                        onKeyDown={(e) => {
                          if (
                            e.key === "Enter" &&
                            !e.nativeEvent.isComposing &&
                            answer[0]?.trim()
                          )
                            run("play", { id, answer });
                        }}
                      />
                    </label>
                  )}
                  <div className="row">
                    <button
                      disabled={busy || solved || !answer[0]?.trim()}
                      onClick={() => run("play", { id, answer })}
                    >
                      {t("Check", "যাচাই")}
                    </button>
                    <button
                      disabled={busy}
                      className="soft"
                      onClick={() => open(id)}
                    >
                      {t("Restart", "আবার")}
                    </button>
                    <button
                      disabled={solved}
                      className="soft"
                      onClick={() => say(game.hint)}
                    >
                      {t("Hint", "ইঙ্গিত")}
                    </button>
                    <button
                      aria-label="Read mission"
                      onClick={() => {
                        if ("speechSynthesis" in window) {
                          const u = new SpeechSynthesisUtterance(game.title);
                          u.lang =
                            (id >= 40 && Math.floor((id % 40) / 4) !== 2) ||
                            Math.floor(id / 4) === 3
                              ? "bn-BD"
                              : "en-US";
                          speechSynthesis.speak(u);
                        } else say(game.title);
                      }}
                    >
                      <Volume2 />
                    </button>
                  </div>
                  <p role="status">{msg}</p>
                  {solved && id >= 40 && (
                    <button
                      className="soft"
                      onClick={() => open(id >= 80 ? id - 40 : id + 40)}
                    >
                      একই বিষয়ের অন্য প্রশ্ন
                    </button>
                  )}{" "}
                  {solved && (
                    <button
                      onClick={() =>
                        open(Math.floor(id / 40) * 40 + ((id + 4) % 40))
                      }
                    >
                      {id >= 40 ? "পরের বিষয়" : t("Next world", "পরের জগৎ")} →
                    </button>
                  )}
                </>
              )}
            </section>
          ) : (
            <section>
              <small>{data.handle}</small>
              <h2>
                {data.role === "student"
                  ? t("My adventure", "আমার অভিযান")
                  : data.role + " dashboard"}
              </h2>
              {data.records.map((r) => (
                <p key={r.handle || r.name}>
                  {r.name ? (
                    r.name + " · " + r.members + " members"
                  ) : (
                    <>
                      {r.handle} · {t("Class", "শ্রেণি")} {r.grade} ·{" "}
                      <Star size={18} fill="gold" /> {r.wins.length}/
                      {data.missions.length} {r.wins.length > 0 ? "🏅" : ""}{" "}
                      {r.legacy > 0 && (
                        <span>
                          {" "}
                          · {t("Previous stars", "আগের তারা")} ★ {r.legacy}{" "}
                          ·{" "}
                        </span>
                      )}
                      {r.wins.map((i) => data.missions[i].title).join(" • ")}
                    </>
                  )}
                </p>
              ))}
              {data.role === "student" &&
                data.tasks.map((i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setLocal(i >= 40);
                      choose(i % 4);
                      open(i);
                    }}
                  >
                    ⚑ {data.missions[i].title}
                  </button>
                ))}
              {["student", "teacher"].includes(data.role) && map}
              {data.role === "creator" && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    run(
                      "content",
                      Object.fromEntries(new FormData(e.currentTarget)),
                    );
                  }}
                >
                  <label>
                    Mission proposal
                    <input name="body" minLength={3} maxLength={500} required />
                  </label>
                  <button disabled={busy}>Submit draft</button>
                </form>
              )}
              {data.drafts.map((d) => (
                <p key={d.id}>
                  {d.body} · {d.status}{" "}
                  {data.role === "reviewer" &&
                    d.status === "draft" &&
                    ["approved", "revise"].map((status) => (
                      <button
                        key={status}
                        onClick={() => run("content", { id: d.id, status })}
                      >
                        {status}
                      </button>
                    ))}
                </p>
              ))}
            </section>
          )}
        </>
      )}
      <footer>
        LearnVerse　·　
        {t(
          "Demo only • Draft learning content • Use fictional accounts",
          "ডেমো • খসড়া পাঠ • কাল্পনিক অ্যাকাউন্ট ব্যবহার করুন",
        )}
      </footer>
    </main>
  );
}
