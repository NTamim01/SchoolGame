import type { Router } from "express";
import type { connect } from "../../database/db";
import { z } from "zod";
import { missions } from "../../learning-content/draft";
const mission = z
  .number()
  .int()
  .min(0)
  .max(missions.length - 1);
const command = z.discriminatedUnion("action", [
  z.object({ action: z.literal("view") }),
  z.object({
    action: z.literal("rename"),
    name: z.string().trim().min(2).max(90),
  }),
  z.object({
    action: z.literal("grade"),
    student: z.string().max(50),
    grade: z.number().int().min(1).max(10),
  }),
  z.object({ action: z.literal("assign"), mission }),
  z.object({ action: z.literal("remove"), mission }),
]);
export function schools(
  r: Router,
  q: Awaited<ReturnType<typeof connect>>["query"],
) {
  r.post("/schools/:id/manage", async (req, res) => {
    const { handle, role, school } = res.locals.u;
    const id = req.params.id;
    if (role !== "platform" && !(role === "admin" && school === id))
      return res.sendStatus(403);
    const c = command.parse(req.body);
    if (!(await q("select id from school where id=$1", [id])).length)
      return res.sendStatus(404);
    if (c.action === "view") {
      await q(
        "insert into admin_event(school,actor,action,detail) values($1,$2,'view','')",
        [id, handle],
      );
    } else {
      const change =
        c.action === "rename"
          ? "update school set name=$4 where id=$1 returning name as detail"
          : c.action === "grade"
            ? "update member set grade=$4 where school=$1 and role='student' and handle=$5 returning handle || ' → ' || grade as detail"
            : c.action === "assign"
              ? "insert into assignment(school,author,mission) values($1,$2,$4) on conflict do nothing returning mission::text as detail"
              : "delete from assignment where school=$1 and mission=$4 returning mission::text as detail";
      const args =
        c.action === "rename"
          ? [c.name]
          : c.action === "grade"
            ? [c.grade, c.student]
            : [c.mission];
      const events = await q(
        "with changed as (" +
          change +
          ") insert into admin_event(school,actor,action,detail) select $1,$2,$3,detail from changed returning id",
        [id, handle, c.action, ...args],
      );
      if (!events.length) return res.sendStatus(409);
    }
    const [profile] = await q("select name from school where id=$1", [id]);
    const people = await q(
      "select m.handle,m.role,m.grade,coalesce(array_agg(w.mission-1000 order by w.mission) filter(where w.mission >= 1000),'{}') as wins,count(w.mission) filter(where w.mission < 1000)::int as legacy from member m left join win w using(handle) where school=$1 and role in ('student','teacher','parent') group by m.handle order by role desc,m.handle",
      [id],
    );
    const tasks = (
      await q(
        "select mission from assignment where school=$1 order by mission",
        [id],
      )
    ).map((x) => x.mission);
    const history = await q(
      "select id,actor,action,detail,created from admin_event where school=$1 order by id desc limit 30",
      [id],
    );
    res.json({ id, name: profile.name, people, tasks, history });
  });
}
