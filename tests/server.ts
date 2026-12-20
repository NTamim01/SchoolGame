import { connect } from "../database/db";
import { seed } from "../database/seed";
import { app } from "../backend/src/app";
import { hash } from "bcryptjs";
async function serve() {
  const db = await connect(true);
  await db.migrate();
  await seed(db);
  await db.query(
    "insert into member(handle,role,school,hash) values('password.test','platform','sun',$1)",
    [await hash("original test phrase", 10)],
  );
  app(db).listen(4080, "127.0.0.1");
}
serve();
