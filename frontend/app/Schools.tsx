import { useEffect, useState } from "react";
import { School, ArrowLeft, Users, GraduationCap, History } from "lucide-react";
type State = {
  id: string;
  name: string;
  people: {
    role: string;
    handle: string;
    grade: number;
    legacy: number;
    wins: number[];
  }[];
  tasks: number[];
  history: {
    id: string;
    actor: string;
    action: string;
    detail: string;
    created: string;
  }[];
};
type Props = {
  data: {
    role: string;
    school: string;
    handle: string;
    records: { id: string; name: string; members: number }[];
    missions: { title: string }[];
  };
  t: (a: string, b: string) => string;
  refresh: () => void;
};
export default function Schools({ data, t, refresh }: Props) {
  const platform = data.role === "platform";
  const [state, set] = useState<State>(),
    [busy, wait] = useState(false),
    [error, fail] = useState(""),
    [notice, say] = useState("");
  async function manage(id: string, action = "view", args: object = {}) {
    wait(true);
    fail("");
    say("");
    try {
      const response = await fetch(
        "/api/v1/schools/" + encodeURIComponent(id) + "/manage",
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-learnverse": "1" },
          body: JSON.stringify({ action, ...args }),
        },
      );
      if (response.status === 401) {
        set(undefined);
        refresh();
        return;
      }
      if (!response.ok) throw Error();
      set(await response.json());
      if (action !== "view") say(t("Changes saved", "পরিবর্তন সংরক্ষিত"));
      else window.scrollTo(0, 0);
    } catch {
      fail(
        t(
          "Unable to update this school. Reload and try again.",
          "স্কুলের তথ্য আপডেট করা যায়নি। আবার চেষ্টা করুন।",
        ),
      );
    } finally {
      wait(false);
    }
  }
  useEffect(() => {
    if (!platform) void manage(data.school);
  }, []);
  const students = state?.people.filter((p) => p.role === "student") || [];
  return (
    <section className="schools">
      <small>
        {platform
          ? t("SUPER ADMIN", "সুপার অ্যাডমিন")
          : t("SCHOOL ADMIN", "স্কুল অ্যাডমিন")}{" "}
        · {data.handle}
      </small>
      {error && <p role="alert">{error}</p>}
      {!state ? (
        <>
          <h2>{t("School management", "স্কুল ব্যবস্থাপনা")}</h2>
          {platform ? (
            <div className="grid">
              {data.records.map((s) => (
                <div className="box" key={s.id}>
                  <School size={32} />
                  <h3>{s.name}</h3>
                  <p>
                    {s.members} {t("members", "সদস্য")}
                  </p>
                  <button disabled={busy} onClick={() => manage(s.id)}>
                    {t("Manage School", "স্কুল পরিচালনা")} →
                  </button>
                </div>
              ))}
            </div>
          ) : busy ? (
            <p>…</p>
          ) : (
            <button onClick={() => manage(data.school)}>Retry</button>
          )}
        </>
      ) : (
        <>
          <h2>{state.name}</h2>
          {platform && (
            <button
              disabled={busy}
              className="soft"
              onClick={() => {
                set(undefined);
                fail("");
                say("");
                refresh();
              }}
            >
              <ArrowLeft size={16} />
              {t("All schools", "সব স্কুল")}
            </button>
          )}
          <p role="status">{busy ? "…" : notice}</p>
          <fieldset disabled={busy}>
            <div className="box">
              <h3>
                <School /> {t("School profile", "স্কুল পরিচিতি")}
              </h3>
              <form
                className="row"
                onSubmit={(e) => {
                  e.preventDefault();
                  manage(state.id, "rename", {
                    name: new FormData(e.currentTarget).get("name"),
                  });
                }}
              >
                <input
                  aria-label={t("School name", "স্কুলের নাম")}
                  name="name"
                  key={state.name}
                  defaultValue={state.name}
                  minLength={2}
                  maxLength={90}
                  required
                />
                <button>{t("Save name", "নাম সংরক্ষণ")}</button>
              </form>
            </div>
            <div className="box">
              <h3>
                <GraduationCap />{" "}
                {t("Students & progress", "শিক্ষার্থী ও অগ্রগতি")} ·{" "}
                {students.length}
              </h3>
              {students.map((p) => (
                <div key={p.handle}>
                  <form
                    className="row"
                    onSubmit={(e) => {
                      e.preventDefault();
                      manage(state.id, "grade", {
                        student: p.handle,
                        grade: Number(
                          new FormData(e.currentTarget).get("grade"),
                        ),
                      });
                    }}
                  >
                    <strong>{p.handle}</strong>
                    <span>
                      ★ {p.wins.length}/{data.missions.length}{" "}
                      {p.legacy > 0 && " · Previous stars " + p.legacy}
                    </span>
                    <label>
                      {t("Class", "শ্রেণি")}{" "}
                      <select name="grade" defaultValue={p.grade}>
                        {Array.from({ length: 10 }, (_, i) => (
                          <option key={i}>{i + 1}</option>
                        ))}
                      </select>
                    </label>
                    <button>{t("Save class", "শ্রেণি সংরক্ষণ")}</button>
                  </form>
                  {p.wins.map((i) => (
                    <p key={i}>✓ {data.missions[i].title}</p>
                  ))}
                </div>
              ))}
            </div>
            <div className="box">
              <h3>
                <Users /> {t("Teachers & guardians", "শিক্ষক ও অভিভাবক")}
              </h3>
              {state.people
                .filter((p) => p.role !== "student")
                .map((p) => (
                  <p key={p.handle}>
                    {p.handle} · {p.role}
                  </p>
                ))}
            </div>
            <div className="box">
              <h3>
                {t("School missions", "স্কুলের মিশন")} · {state.tasks.length}
              </h3>
              <form
                className="row"
                onSubmit={(e) => {
                  e.preventDefault();
                  manage(state.id, "assign", {
                    mission: Number(
                      new FormData(e.currentTarget).get("mission"),
                    ),
                  });
                }}
              >
                <select aria-label="Mission" name="mission" required>
                  {data.missions.map((m, i) =>
                    state.tasks.includes(i) ? null : (
                      <option key={i} value={i}>
                        {m.title}
                      </option>
                    ),
                  )}
                </select>
                <button disabled={state.tasks.length === data.missions.length}>
                  {t("Assign", "মিশন দিন")}
                </button>
              </form>
              {state.tasks.map((i) => (
                <p className="row" key={i}>
                  {data.missions[i].title}
                  <button
                    className="soft"
                    onClick={() => manage(state.id, "remove", { mission: i })}
                  >
                    {t("Remove", "সরান")}
                  </button>
                </p>
              ))}
            </div>
            <details className="box">
              <summary>
                <History size={17} />{" "}
                {t("Audit log · latest 30", "কাজের ইতিহাস · সর্বশেষ ৩০")}
              </summary>
              {state.history.map((e) => (
                <p key={e.id}>
                  {new Date(e.created).toLocaleString()} · {e.actor} ·{" "}
                  {e.action}{" "}
                  {["remove", "assign"].includes(e.action)
                    ? data.missions[Number(e.detail)]?.title
                    : e.detail}
                </p>
              ))}
            </details>
          </fieldset>
        </>
      )}
    </section>
  );
}
