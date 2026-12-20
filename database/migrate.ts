import { connect } from "./db";
connect().then(async (db) => {
  await db.migrate();
  await db.close();
});
