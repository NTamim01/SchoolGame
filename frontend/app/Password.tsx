import { useState, useRef } from "react";
import { Settings, Eye, EyeOff, X } from "lucide-react";
export default function Password({
  t,
  handle,
  finish,
}: {
  t: (a: string, b: string) => string;
  handle: string;
  finish: (message: string) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [busy, wait] = useState(false),
    [error, fail] = useState(""),
    [shown, show] = useState<string[]>([]);
  return (
    <>
      <button className="soft" onClick={() => dialog.current?.showModal()}>
        <Settings size={17} />
        {t("Settings", "সেটিংস")}
      </button>
      <dialog
        ref={dialog}
        className="security"
        aria-labelledby="changeTitle"
        onCancel={(e) => {
          if (busy) e.preventDefault();
        }}
        onClose={() => {
          dialog.current?.querySelector("form")?.reset();
          fail("");
          show([]);
        }}
      >
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const { current, password, confirm } = Object.fromEntries(
              new FormData(e.currentTarget),
            ) as Record<string, string>;
            if (password !== confirm)
              return fail(
                t("Passwords do not match.", "নতুন পাসওয়ার্ড দুটি মিলছে না।"),
              );
            if (password === current)
              return fail(
                t("Choose a different password.", "ভিন্ন পাসওয়ার্ড দিন।"),
              );
            if (
              [...password].length < 15 ||
              new TextEncoder().encode(password).length > 72 ||
              !password.trim()
            )
              return fail(
                t(
                  "Use at least 15 characters and at most 72 bytes.",
                  "অন্তত ১৫টি অক্ষর এবং সর্বোচ্চ ৭২ বাইট ব্যবহার করুন।",
                ),
              );
            wait(true);
            fail("");
            try {
              const res = await fetch("/api/v1/account/password", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  "x-learnverse": "1",
                },
                body: JSON.stringify({ current, password, confirm }),
              });
              if (res.status === 401)
                return finish(
                  t(
                    "Session expired. Sign in again.",
                    "সেশনের মেয়াদ শেষ। আবার লগইন করুন।",
                  ),
                );
              if (res.status === 403)
                return fail(
                  t(
                    "Current password is incorrect.",
                    "বর্তমান পাসওয়ার্ড সঠিক নয়।",
                  ),
                );
              if (res.status === 429)
                return fail(
                  t("Try again in a minute.", "এক মিনিট পরে চেষ্টা করুন।"),
                );
              if (!res.ok) throw Error();
              finish(
                t(
                  "Password changed. Sign in with your new password.",
                  "পাসওয়ার্ড পরিবর্তন হয়েছে। নতুন পাসওয়ার্ড দিয়ে লগইন করুন।",
                ),
              );
            } catch {
              fail(
                t(
                  "Could not confirm the change. Check your connection.",
                  "পরিবর্তন নিশ্চিত করা যায়নি। ইন্টারনেট সংযোগ দেখুন।",
                ),
              );
            } finally {
              wait(false);
            }
          }}
        >
          <div className="row">
            <strong>{handle}</strong>
            <button
              aria-label={t("Close", "বন্ধ করুন")}
              type="button"
              disabled={busy}
              className="soft"
              onClick={() => dialog.current?.close()}
            >
              <X size={18} />
            </button>
          </div>
          <h2 id="changeTitle">{t("Change Password", "পাসওয়ার্ড পরিবর্তন")}</h2>
          <input hidden autoComplete="username" value={handle} readOnly />
          {[
            ["current", t("Current Password", "বর্তমান পাসওয়ার্ড")],
            ["password", t("New Password", "নতুন পাসওয়ার্ড")],
            ["confirm", t("Confirm Password", "নতুন পাসওয়ার্ড আবার দিন")],
          ].map(([name, label]) => {
            const visible = shown.includes(name);
            return (
              <div key={name}>
                <label htmlFor={name}>{label}</label>
                <div className="row">
                  <input
                    id={name}
                    name={name}
                    required
                    disabled={busy}
                    autoComplete={
                      name === "current" ? "current-password" : "new-password"
                    }
                    type={visible ? "text" : "password"}
                  />
                  <button
                    type="button"
                    className="soft"
                    aria-label={
                      (visible ? t("Hide", "লুকান") : t("Show", "দেখুন")) +
                      " " +
                      label
                    }
                    onClick={() =>
                      show(
                        visible
                          ? shown.filter((x) => x !== name)
                          : [...shown, name],
                      )
                    }
                  >
                    {visible ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            );
          })}
          <div>
            {t(
              "Use 15 or more characters (max 72 bytes). Saving signs you out on all devices.",
              "অন্তত ১৫টি অক্ষর দিন (সর্বোচ্চ ৭২ বাইট)। সংরক্ষণ করলে সব ডিভাইস থেকে লগআউট হবে।",
            )}
          </div>
          {error && <div role="alert">{error}</div>}
          <button disabled={busy}>
            {busy ? "…" : t("Save Changes", "সংরক্ষণ করুন")}
          </button>
        </form>
      </dialog>
    </>
  );
}
