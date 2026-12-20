import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { connect } from "../database/db";
import { seed } from "../database/seed";
import { app } from "../backend/src/app";
import { missions } from "../learning-content/draft";
import { shuffle, matches } from "../game-engine/score";
test("subject bank and answer validation", () => {
  assert.equal(missions.length, 170);
  for (const m of missions) {
    assert.ok(m.hint && m.title && m.solution && m.explanation);
    assert.equal(new Set(m.items).size, m.items.length);
    assert(matches(m.solution, [m.solution]));
    assert(!matches(m.solution, []));
    if (m.kind === "choice") assert(shuffle(m.items).includes(m.solution));
  }
});
test("roles, isolation and unique stars", async (t) => {
  const db = await connect(true);
  t.after(() => db.close());
  await db.migrate();
  await seed(db);
  const api = app(db),
    base = "/api/v1/";
  async function login(handle: string) {
    const a = request.agent(api).set("x-learnverse", "1");
    await a
      .post(base + "login")
      .send({ handle, password: "Explore!2026" })
      .expect(200);
    return a;
  }
  await request(api)
    .get(base + "dashboard")
    .expect(401);
  const s = await login("student.sun"),
    teacher = await login("teacher.green");
  await s
    .post(base + "assign")
    .send({ id: 0 })
    .expect(403);
  await teacher
    .post(base + "assign")
    .send({ id: 0 })
    .expect(200);
  assert.deepEqual((await s.get(base + "dashboard")).body.tasks, []);
  assert.equal(
    (await teacher.get(base + "dashboard")).body.records[0].handle,
    "student.green",
  );
  for (const stars of [0, 1, 0]) {
    const answer =
      stars === 0 &&
      !(await s.get(base + "dashboard")).body.records[0].wins.length
        ? []
        : [missions[0].solution];
    assert.equal(
      (await s.post(base + "play").send({ id: 0, answer })).body.stars,
      stars,
    );
  }
  assert(matches("40", ["৪০"]));
  assert(matches("goes", [" Goes "]));
  assert(!matches("40", ["৪১"]));
  await db.query("insert into win(handle,mission) values('student.sun',41)");
  const p = await login("parent.sun");
  assert.equal((await p.get(base + "dashboard")).body.records[0].legacy, 1);
  assert.deepEqual((await p.get(base + "dashboard")).body.records[0].wins, [0]);
  await p
    .post(base + "play")
    .send({})
    .expect(403);
  await s.post(base + "logout").expect(200);
  await s.get(base + "dashboard").expect(401);
  const platform = await login("platform.sun"),
    admin = await login("admin.green");
  const green = base + "schools/green/manage",
    sun = base + "schools/sun/manage";
  await admin.post(sun).send({ action: "view" }).expect(403);
  await (
    await login("student.sun")
  )
    .post(sun)
    .send({ action: "view" })
    .expect(403);
  await platform
    .post(green)
    .send({ action: "grade", student: "student.sun", grade: 8 })
    .expect(409);
  await platform
    .post(green)
    .send({ action: "grade", student: "student.green", grade: 8 })
    .expect(200);
  await platform
    .post(green)
    .send({ action: "rename", name: "Green Test" })
    .expect(200);
  await platform.post(green).send({ action: "assign", mission: 3 }).expect(200);
  const state = (await admin.post(green).send({ action: "view" }).expect(200))
    .body;
  assert.equal(state.name, "Green Test");
  assert.equal(
    state.people.find((p: { role: string }) => p.role === "student").grade,
    8,
  );
  assert.deepEqual(state.tasks, [0, 3]);
  assert.equal(
    state.history.filter((e: { actor: string }) => e.actor === "platform.sun")
      .length,
    3,
  );
  await admin.post(green).send({ action: "remove", mission: 3 }).expect(200);
  assert.deepEqual(
    (await platform.post(green).send({ action: "view" })).body.tasks,
    [0],
  );
  assert.equal(
    (await platform.post(sun).send({ action: "view" })).body.history.length,
    1,
  );
  const second = await login("platform.sun");
  const endpoint = base + "account/password";
  const payload = {
    current: "Explore!2026",
    password: "test only long phrase",
    confirm: "test only long phrase",
  };
  await platform
    .post(endpoint)
    .send({ ...payload, current: "wrong" })
    .expect(403);
  await platform
    .post(endpoint)
    .send({ ...payload, confirm: "different" })
    .expect(400);
  await platform
    .post(endpoint)
    .send({ ...payload, handle: "admin.green" })
    .expect(400);
  await platform
    .post(endpoint)
    .send({ ...payload, password: "অ".repeat(25), confirm: "অ".repeat(25) })
    .expect(400);
  await platform.post(endpoint).send(payload).expect(200);
  for (const session of [platform, second])
    await session.get(base + "dashboard").expect(401);
  await admin.get(base + "dashboard").expect(200);
  for (const password of [payload.current, payload.password])
    await request(api)
      .post(base + "login")
      .set("x-learnverse", "1")
      .send({ handle: "platform.sun", password })
      .expect(password === payload.current ? 401 : 200);
});
import { question, publicQuestion } from "../learning-content/stream";
test("bilingual streams stay in their subject and grade", () => {
  for (let id = 0; id < 170; id++)
    for (const bn of [true, false]) {
      const seen = new Set<string>();
      for (let step = 0; step < 100; step++) {
        const item = question(id, step, bn);
        assert.equal(item.id % 40, id % 40);
        assert.ok(
          item.title && item.hint && item.solution && item.explanation,
          id + " " + step,
        );
        assert(!item.title.includes("undefined"));
        if (item.kind === "choice") {
          assert(item.items.includes(item.solution));
          assert.equal(new Set(item.items).size, 3);
        }
        assert(matches(item.solution, [item.solution]));
        seen.add(item.title);
      }
      assert.ok(seen.size >= 6, id + " has " + seen.size);
      assert(!("solution" in publicQuestion(id, 50, bn)));
    }
});
