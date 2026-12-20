"use client";
import { useState, useEffect } from "react";
import { Mark, LoginArt, Credit } from "./Brand";
import { ArrowRight, Eye, EyeOff, Star, Volume2 } from "lucide-react";
import SubjectArt from "./SubjectArt";
import Schools from "./Schools";
import Password from "./Password";
import Island from "./Island";
import {
  worlds,
  bn,
  bands,
  subjects,
  englishSubjects,
  gradeBand,
} from "../../shared/worlds";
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
  missions: Pair[];
  drafts: { id: number; body: string; status: string }[];
};
type Question = {
  id: number;
  title: string;
  hint: string;
  kind: "choice" | "text" | "number";
  items: string[];
};
type Pair = { bn: Question; en: Question };
export default function Page() {
  const [raw, set] = useState<Dashboard>(),
    [bangla, toggle] = useState(false),
    [visible, reveal] = useState(false),
    [step, advance] = useState(0),
    [extra, replace] = useState<Pair>(),
    [login, show] = useState(false),
    [id, select] = useState(-1),
    [track, setTrack] = useState("bd"),
    [ukGrade, pickGrade] = useState(1),
    [round, setRound] = useState(0),
    [solved, solve] = useState(false),
    [band, choose] = useState(1),
    [answer, pick] = useState<string[]>([]),
    [msg, say] = useState(""),
    [error, fail] = useState(""),
    [busy, wait] = useState(false),
    [paused, pause] = useState(false);
  const t = (a: string, b: string) => (bangla ? b : a),
    local = track === "bd",
    uk = track === "uk",
    topic = id >= 120 ? (id - 120) % 5 : Math.floor((id % 40) / 4),
    lang = bangla ? "bn" : "en",
    data = raw
      ? { ...raw, missions: raw.missions.map((m) => m[lang]) }
      : undefined,
    names = uk
      ? bangla
        ? ["গণিত", "বিজ্ঞান", "ইংরেজি", "কম্পিউটিং", "ভূগোল"]
        : ["Mathematics", "Science", "English", "Computing", "Geography"]
      : local
        ? bangla
          ? subjects
          : englishSubjects
        : bangla
          ? bn
          : worlds,
    game = extra?.[lang] ?? data?.missions[id],
    wins = data?.records[0]?.wins || [];
  function open(i: number) {
    select(i);
    advance(0);
    replace(undefined);
    reveal(false);
    solve(false);
    if (i >= 120) {
      setTrack("uk");
      pickGrade(1 + Math.floor((i - 120) / 5));
    } else if (i >= 40) setRound(i >= 80 ? 1 : 0);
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
        reveal(false);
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
      if (path === "practice") {
        replace(result);
        advance(step + 1);
        pick([]);
        say("");
        solve(false);
        pause(false);
        return;
      }
      if (path === "play") {
        solve(result.correct);
        say(
          result.correct
            ? (result.stars
                ? t("Excellent! +1 star", "চমৎকার! +১ তারা")
                : t("Correct!", "সঠিক!")) +
                " " +
                result.explanation
            : t("Try again. ", "আবার চেষ্টা করো। ") + game?.hint,
        );
        if (!result.correct || !result.stars) return;
      }
      if (path === "dashboard") {
        set(result);
        if (result.grade) {
          choose(gradeBand(result.grade));
          pickGrade(result.grade);
        }
      } else {
        const res = await fetch("/api/v1/dashboard");
        if (!res.ok) throw Error();
        const fresh = await res.json();
        if (path === "play" && raw) fresh.missions = raw.missions;
        set(fresh);
        reveal(false);
        if (path === "login" && fresh.grade && id < 0) {
          choose(gradeBand(fresh.grade));
          pickGrade(fresh.grade);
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
    toggle(localStorage.getItem("lv-language") === "bn");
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
        {uk
          ? t("British Curriculum", "ব্রিটিশ কারিকুলাম")
          : local
            ? t("Bangladesh classroom", "বাংলাদেশের পাঠশালা")
            : t("Explore learning worlds", "শেখার জগৎ ঘুরে দেখো")}
      </h2>
      <div className="row tracks">
        {["bd", "global", "uk"].map((v) => (
          <button
            key={String(v)}
            aria-pressed={track === v}
            className={track === v ? "" : "soft"}
            onClick={() => setTrack(v)}
          >
            {v === "uk"
              ? t("🇬🇧 British Curriculum", "🇬🇧 ব্রিটিশ কারিকুলাম")
              : v === "bd"
                ? t("🇧🇩 Bangladesh", "🇧🇩 বাংলাদেশ")
                : "🌍 " + t("Global games", "বিশ্বের গেম")}
          </button>
        ))}
      </div>
      {local && (
        <p>
          {t("Choose a subject.", "বিষয় বেছে নাও।")}{" "}
          {data?.role === "student" && (
            <>
              {t("Level stars", "এই স্তরে অর্জন")} ★{" "}
              {wins.filter((x) => x >= 40 && x < 120 && x % 4 === band).length}
              /20
            </>
          )}
        </p>
      )}
      {uk ? (
        <div className="ukPicker">
          <div className="row">
            <label>
              {t("Class", "শ্রেণি")}{" "}
              <select
                value={ukGrade}
                onChange={(e) => pickGrade(Number(e.target.value))}
              >
                {Array.from({ length: 10 }, (_, i) => (
                  <option key={i} value={i + 1}>
                    {(i + 1).toLocaleString(lang)}
                  </option>
                ))}
              </select>
            </label>
            <strong>
              {ukGrade <= 6
                ? t("Primary", "প্রাথমিক")
                : ukGrade <= 8
                  ? t("Lower secondary", "নিম্ন মাধ্যমিক")
                  : t("IGCSE preparation", "আইজিসিএসই প্রস্তুতি")}
            </strong>
            {data?.role === "student" && (
              <span>
                ★{" "}
                {
                  wins.filter(
                    (v) =>
                      v >= 120 && 1 + Math.floor((v - 120) / 5) === ukGrade,
                  ).length
                }
                /5
              </span>
            )}
          </div>
          <p>
            {t(
              "Original practice questions by class. This sample covers selected topics only.",
              "শ্রেণিভিত্তিক নিজস্ব অনুশীলন। এখানে নির্বাচিত কয়েকটি বিষয়ের নমুনা প্রশ্ন আছে।",
            )}
          </p>
        </div>
      ) : (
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
      )}
      {local && (
        <div className="row round">
          {[0, 1].map((x) => (
            <button
              key={x}
              aria-pressed={round === x}
              className={round === x ? "" : "soft"}
              onClick={() => setRound(x)}
            >
              {x ? t("Practice 2", "অনুশীলন ২") : t("Practice 1", "অনুশীলন ১")}
            </button>
          ))}
        </div>
      )}
      <div className="grid">
        {names.map((name, i) => {
          const n = uk
            ? 120 + (ukGrade - 1) * 5 + i
            : (local ? 40 + 40 * round : 0) + i * 4 + band;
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
              <SubjectArt index={uk ? [0, 1, 2, 6, 5][i] : i} />
              <strong>{name}</strong>
              {data?.role === "teacher" && data.missions[n].title}
              <span>
                {data?.role === "teacher"
                  ? data.tasks.includes(n)
                    ? t("Assigned", "দেওয়া হয়েছে")
                    : t("Assign to school", "স্কুলে দিন")
                  : wins.includes(n)
                    ? "★ " + t("Replay", "আবার খেলো")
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
          disabled={busy}
          onClick={() => {
            show(false);
            open(-1);
          }}
        >
          <Mark />
          SchoolGame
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
        <button
          className="soft"
          disabled={busy}
          onClick={() => {
            localStorage.setItem("lv-language", bangla ? "en" : "bn");
            toggle(!bangla);
            if (game) {
              pick([]);
              say(solved ? (!bangla ? "সঠিক!" : "Correct!") : "");
            }
          }}
        >
          {t("বাংলা", "English")}
        </button>
        <button
          disabled={busy}
          onClick={() => {
            reveal(false);
            data ? run("logout", {}) : show(true);
          }}
        >
          {data ? t("Sign out", "বের হন") : t("Sign in", "প্রবেশ")}
        </button>
      </header>
      {error && <p role="alert">{error}</p>}
      {!data ? (
        login ? (
          <form
            className="loginBox"
            onSubmit={(e) => {
              e.preventDefault();
              run("login", Object.fromEntries(new FormData(e.currentTarget)));
            }}
          >
            <LoginArt />
            <small>SCHOOLGAME</small>
            {msg && <div role="status">{msg}</div>}
            <h2>{t("Welcome back", "স্বাগতম")}</h2>
            <label>
              {t("Username", "ব্যবহারকারী")}
              <input name="handle" required autoComplete="username" />
            </label>
            <div>
              <label htmlFor="login-password">
                {t("Password", "পাসওয়ার্ড")}
              </label>
              <div className="passwordLine">
                <input
                  id="login-password"
                  autoComplete="current-password"
                  name="password"
                  type={visible ? "text" : "password"}
                  required
                />
                <button
                  type="button"
                  aria-label={
                    visible
                      ? t("Hide password", "পাসওয়ার্ড লুকান")
                      : t("Show password", "পাসওয়ার্ড দেখুন")
                  }
                  aria-pressed={visible}
                  onClick={() => reveal(!visible)}
                >
                  {visible ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>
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
                "Choose a class and world. Sign in with your account. Solve a problem or choose the best answer. Earn a star for each new starter problem, then keep practising.",
                "শ্রেণি ও জগৎ বেছে নাও। নিজের অ্যাকাউন্টে প্রবেশ করো। সমস্যা সমাধান করো বা সঠিক উত্তর বেছে নাও। প্রতিটি মূল প্রশ্ন প্রথমবার সমাধান করে তারা পাও। তারপর যত খুশি অনুশীলন করো।",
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
                ← {t("All subjects", "সব বিষয়")}
              </button>{" "}
              <button onClick={() => pause(!paused)}>
                {paused ? t("Resume", "চালু") : t("Pause", "বিরতি")}
              </button>
              {!paused && (
                <>
                  <div className="questionInfo" data-topic={topic}>
                    <strong>{names[topic]}</strong> · {t("Class ", "শ্রেণি ")}
                    {uk ? ukGrade.toLocaleString(lang) : bands[id % 4]} ·{" "}
                    {t("Question ", "প্রশ্ন ")}
                    {(step + 1).toLocaleString(bangla ? "bn-BD" : "en-US")}
                    <br />
                    {game.kind === "choice"
                      ? t("Choose one answer", "একটি উত্তর বেছে নাও")
                      : game.kind === "number"
                        ? t("Enter a number", "সংখ্যায় উত্তর লেখো")
                        : t("Write your answer", "উত্তর লেখো")}
                  </div>
                  <h2 lang={lang}>{game.title}</h2>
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
                      {t("Your answer", "তোমার উত্তর")}
                      <input
                        autoComplete="off"
                        maxLength={120}
                        disabled={busy || solved}
                        value={answer[0] ?? ""}
                        inputMode={game.kind === "number" ? "decimal" : "text"}
                        placeholder={
                          game.kind === "number"
                            ? bangla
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
                            run("play", { id, answer, step, bn: bangla });
                        }}
                      />
                    </label>
                  )}
                  <div className="row">
                    <button
                      disabled={busy || solved || !answer[0]?.trim()}
                      onClick={() =>
                        run("play", { id, answer, step, bn: bangla })
                      }
                    >
                      {t("Check", "যাচাই")}
                    </button>
                    <button
                      disabled={busy}
                      className="soft"
                      onClick={() => {
                        pick([]);
                        say("");
                        solve(false);
                      }}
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
                          u.lang = bangla ? "bn-BD" : "en-US";
                          speechSynthesis.speak(u);
                        } else say(game.title);
                      }}
                    >
                      <Volume2 />
                    </button>
                  </div>
                  <p role="status">{msg}</p>
                  <button
                    disabled={busy}
                    className={solved ? "" : "soft"}
                    onClick={() => run("practice", { id, step: step + 1 })}
                  >
                    {solved
                      ? t("Next question", "পরের প্রশ্ন")
                      : t("Skip question", "প্রশ্নটি বাদ দাও")}{" "}
                    →
                  </button>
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
                      setTrack(i >= 120 ? "uk" : i >= 40 ? "bd" : "global");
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
      <Credit bn={bangla} />
    </main>
  );
}
