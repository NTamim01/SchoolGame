import { schools } from "./schools";
import express from "express";
import cookies from "cookie-parser";
import { rateLimit } from "express-rate-limit";
import { randomBytes, createHash } from "node:crypto";
import { compare, hash } from "bcryptjs";
import { z } from "zod";
import type { connect } from "../../database/db";
import { missions } from "../../learning-content/draft";
import { publicQuestion, question } from "../../learning-content/stream";
import { matches, shuffle } from "../../game-engine/score";
const digest = (s: string) => createHash("sha256").update(s).digest("hex");
export function app({ query: q }: Awaited<ReturnType<typeof connect>>) {
  const server = express(),
    r = express.Router();
  server.use("/api/v1", r);
  r.use(
    express.json({ limit: "8kb" }),
    cookies(),
    rateLimit({ limit: 300, windowMs: 60000 }),
    (req, res, next) => {
      res.set("Cache-Control", "no-store");
      if (req.method === "POST" && req.get("x-learnverse") !== "1")
        return res.sendStatus(403);
      next();
    },
  );
  r.get("/health", async (_, res) => {
    await q("select 1");
    res.json({ ok: true });
  });
  r.post(
    "/login",
    rateLimit({ limit: 20, windowMs: 60000 }),
    async (req, res) => {
      const { handle, password } = z
        .object({
          handle: z.string().max(50),
          password: z
            .string()
            .max(72)
            .refine((v) => Buffer.byteLength(v) <= 72),
        })
        .parse(req.body);
      const [u] = await q("select hash from member where handle=$1", [handle]);
      if (!u || !(await compare(password, u.hash))) return res.sendStatus(401);
      const token = randomBytes(32).toString("hex");
      const issued = await q(
        "insert into ticket select $1,handle,now()+interval '30 minutes' from member where handle=$2 and hash=$3 for share returning handle",
        [digest(token), handle, u.hash],
      );
      if (!issued.length) return res.sendStatus(401);
      res
        .cookie("lv", token, {
          httpOnly: true,
          sameSite: "strict",
          secure: process.env.NODE_ENV === "production",
          maxAge: 1800000,
        })
        .json({ ok: true });
    },
  );
  r.use(async (req, res, next) => {
    const token = digest(String(req.cookies.lv));
    const [u] = await q(
      "select handle,school,role,child,grade from member join ticket using(handle) where token=$1 and expiry>now()",
      [token],
    );
    if (!u) return res.sendStatus(401);
    res.locals = { u, token };
    next();
  });
  r.post("/logout", async (_, res) => {
    await q("delete from ticket where token=$1", [res.locals.token]);
    res.clearCookie("lv").json({ ok: true });
  });
  r.post(
    "/account/password",
    rateLimit({
      limit: 8,
      windowMs: 60000,
      keyGenerator: (_req, res) => res.locals.u.handle,
    }),
    async (req, res) => {
      const { handle } = res.locals.u;
      const { current, password, confirm } = z
        .object({
          current: z
            .string()
            .max(72)
            .refine((v) => Buffer.byteLength(v) <= 72),
          password: z
            .string()
            .max(72)
            .refine(
              (v) =>
                [...v].length >= 15 &&
                Buffer.byteLength(v) <= 72 &&
                v.trim().length > 0,
            ),
          confirm: z.string().max(72),
        })
        .strict()
        .parse(req.body);
      if (password !== confirm || current === password)
        return res.sendStatus(400);
      const [account] = await q("select hash from member where handle=$1", [
        handle,
      ]);
      if (!account || !(await compare(current, account.hash)))
        return res.sendStatus(403);
      const changed = await q(
        "with changed as (update member set hash=$1 where handle=$2 and hash=$3 and exists(select 1 from ticket where token=$4 and handle=$2 and expiry>now()) returning handle) delete from ticket where handle in (select handle from changed) returning handle",
        [await hash(password, 12), handle, account.hash, res.locals.token],
      );
      if (!changed.length) return res.sendStatus(401);
      res.clearCookie("lv").json({ ok: true });
    },
  );
  schools(r, q);
  r.get("/dashboard", async (_, res) => {
    const { u } = res.locals,
      { role, school, child, handle } = u;
    const records =
      role === "platform"
        ? await q(
            "select school.id,name,count(handle)::int as members from school left join member on school.id=member.school group by school.id",
          )
        : ["teacher", "admin", "student", "parent"].includes(role)
          ? await q(
              "select m.handle,m.grade,coalesce(array_agg(w.mission-1000) filter(where w.mission >= 1000),'{}') as wins,count(w.mission) filter(where w.mission < 1000)::int as legacy from member m left join win w using(handle) where school=$1 and role='student' and ($2::text is null or m.handle=$2) group by m.handle",
              [
                school,
                role === "parent"
                  ? (child ?? "")
                  : role === "student"
                    ? handle
                    : null,
              ],
            )
          : [];
    const drafts = ["creator", "reviewer"].includes(role)
      ? await q("select * from draft where school=$1 order by id desc", [
          school,
        ])
      : [];
    const tasks = ["teacher", "student", "admin"].includes(role)
      ? (
          await q("select mission from assignment where school=$1", [school])
        ).map((t) => t.mission)
      : [];
    res.json({
      ...u,
      records,
      drafts,
      tasks,
      missions: missions.map(({ id, title, items, hint, kind }) => ({
        id,
        title,
        hint,
        kind,
        items: shuffle(items),
        en: publicQuestion(id, 0, false),
        bn: publicQuestion(id, 0, true),
      })),
    });
  });
  r.post("/practice", async (req, res) => {
    if (res.locals.u.role !== "student") return res.sendStatus(403);
    const { id, step } = z
      .object({
        id: z
          .number()
          .int()
          .min(0)
          .max(missions.length - 1),
        step: z
          .number()
          .int()
          .positive()
          .max(Number.MAX_SAFE_INTEGER - 1),
      })
      .parse(req.body);
    res.json({
      en: publicQuestion(id, step, false),
      bn: publicQuestion(id, step, true),
    });
  });
  r.post("/assign", async (req, res) => {
    const { role, school, handle } = res.locals.u;
    if (role !== "teacher") return res.sendStatus(403);
    await q("insert into assignment values($1,$2,$3) on conflict do nothing", [
      school,
      z
        .number()
        .int()
        .min(0)
        .max(missions.length - 1)
        .parse(req.body.id),
      handle,
    ]);
    res.json({ ok: true });
  });
  r.post("/content", async (req, res) => {
    const { role, school, handle } = res.locals.u;
    if (role === "creator")
      await q("insert into draft(school,author,body) values($1,$2,$3)", [
        school,
        handle,
        z.string().trim().min(3).max(500).parse(req.body.body),
      ]);
    else if (role === "reviewer") {
      const rows = await q(
        "update draft set status=$1 where school=$2 and id=$3 and status='draft' returning id",
        [
          z.enum(["approved", "revise"]).parse(req.body.status),
          school,
          z.number().int().parse(req.body.id),
        ],
      );
      if (!rows.length) return res.sendStatus(404);
    } else return res.sendStatus(403);
    res.json({ ok: true });
  });
  r.post("/play", async (req, res) => {
    const { role, handle } = res.locals.u;
    if (role !== "student") return res.sendStatus(403);
    const { id, answer, step, bn } = z
      .object({
        id: z
          .number()
          .int()
          .min(0)
          .max(missions.length - 1),
        step: z
          .number()
          .int()
          .nonnegative()
          .max(Number.MAX_SAFE_INTEGER - 1)
          .default(0),
        bn: z.boolean().optional(),
        answer: z.array(z.string().max(180)).max(1),
      })
      .parse(req.body);
    const item =
      bn === undefined && step === 0
        ? missions[id]
        : question(id, step, bn ?? false);
    const correct = matches(item.solution, answer);
    const slot =
      id >= 40 && id < 120 && step === 1 ? (id >= 80 ? id - 40 : id + 40) : id;
    const stars =
      correct && (step === 0 || (step === 1 && id >= 40 && id < 120))
        ? (
            await q(
              "insert into win(handle,mission) values($1,$2::int+1000) on conflict do nothing returning mission",
              [handle, slot],
            )
          ).length
        : 0;
    res.json({
      correct,
      stars,
      explanation: correct ? item.explanation : undefined,
    });
  });
  server.use(((err, req, res, next) => {
    res.sendStatus(
      err instanceof z.ZodError || err instanceof SyntaxError ? 400 : 500,
    );
  }) as express.ErrorRequestHandler);
  return server;
}
