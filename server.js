import { Sequelize } from "sequelize";


const sequelize = new Sequelize("shikhadb", "root", "admin", {
  host: "localhost",
  dialect: "mysql",
});

try {
  await sequelize.authenticate();
  console.log("Connection established successfully.");
  
  // Sync the database to create tables if they don't exist
  await sequelize.sync({ alter: true });
  console.log("Database synchronized successfully.");
} catch (err) {
  console.error("Unable to connect:", err);
}

export default sequelize;