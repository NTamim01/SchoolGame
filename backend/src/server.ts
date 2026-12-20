import { connect } from "../../database/db";
import { app } from "./app";
connect().then(async (db) => {
  if (!process.env.DATABASE_URL) await db.migrate();
  app(db).listen(4080, "127.0.0.1");
});
