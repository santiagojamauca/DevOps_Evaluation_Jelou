import { Sequelize } from "sequelize";

const {
  DB_HOST = "localhost",
  DB_PORT = "5432",
  DB_USER = "postgres",
  DB_PASSWORD = "postgres",
  DB_NAME = "users",
  DB_SSL = "false"
} = process.env;

export const sequelize = new Sequelize(`postgres://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_NAME}`, {
  dialect: "postgres",
  logging: false,
  dialectOptions: DB_SSL === "true" ? { ssl: { require: true } } : {}
});

export async function migrate() {
  const { User } = await import("./models/user.js");
  await sequelize.authenticate();
  await User.sync({ alter: true });
  console.log("DB migrated");
}

if (process.argv[2] === "migrate") {
  migrate().then(() => process.exit(0)).catch(err => { console.error(err); process.exit(1); });
}
