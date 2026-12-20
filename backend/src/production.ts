import { connect } from "../../database/db";
import { app } from "./app";
import next from "next";
import { hash } from "bcryptjs";
import { randomBytes } from "node:crypto";

async function start() {
  if (!process.env.DATABASE_URL)
    throw Error("Production requires DATABASE_URL");
  const db = await connect();
  await db.migrate();
  if (
    (
      await db.query(
        "select 1 from member where handle in ('student.sun','platform.sun','admin.green')",
      )
    ).length
  )
    throw Error("Refusing demo database");
  const secret = process.env.BOOTSTRAP_PASSWORD;
  if (secret && !(await db.query("select 1 from member limit 1")).length) {
    if (secret.length < 16 || Buffer.byteLength(secret) > 72)
      throw Error("Choose a unique 16–72 byte password");
    const id = randomBytes(8).toString("hex");
    await db.query(
      "with created as (insert into school(id,name) values($1,'LearnVerse') returning id) insert into member(handle,school,role,hash) select 'platform.owner',id,'platform',$2 from created",
      [id, await hash(secret, 12)],
    );
  }
  const frontend = next({ dir: "frontend", dev: false });
  await frontend.prepare();
  const api = app(db);
  api.set("trust proxy", 1);
  const handler = frontend.getRequestHandler();
  api.use((req, res) => handler(req, res));
  api.listen(Number(process.env.PORT || 3000), "0.0.0.0");
}
start().catch(() => {
  console.error(
    "Startup failed. Check database connectivity, schema, demo accounts and bootstrap configuration.",
  );
  process.exit(1);
});
