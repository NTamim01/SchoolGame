import { connect } from "./db";
import { hash } from "bcryptjs";
export async function seed(db: Awaited<ReturnType<typeof connect>>) {
  const password = await hash("Explore!2026", 10);
  for (const [school, name] of [
    ["sun", "Sunrise Model School"],
    ["green", "Green Valley Academy"],
  ]) {
    await db.query("insert into school values($1,$2) on conflict do nothing", [
      school,
      name,
    ]);
    for (const role of [
      "student",
      "teacher",
      "parent",
      "admin",
      "creator",
      "reviewer",
      ...(school === "sun" ? ["platform"] : []),
    ])
      await db.query(
        "insert into member values($1,$2,$3,$4,$5,$6) on conflict do nothing",
        [
          role + "." + school,
          school,
          role,
          password,
          role === "parent" ? "student." + school : null,
          role === "student" ? 4 : null,
        ],
      );
  }
}
if (process.argv[1]?.endsWith("seed.ts")) {
  if (process.env.NODE_ENV === "production" || process.env.DATABASE_URL)
    throw Error("Local demo only");
  connect().then(async (db) => {
    await seed(db);
    await db.close();
  });
}
