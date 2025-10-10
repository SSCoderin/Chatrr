import bcrypt from "bcryptjs";
import { mysql_db } from "../lib/database_connect";
export const UserModel = {
  // Initialize table
  init: async () => {
    await mysql_db.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        profilepic VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log("Users table is ready!");
  },

  create: async ({ name, email, password }) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await mysql_db.execute(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, hashedPassword]
    );
    return result.insertId;
  },

  getByEmail: async (email) => {
    const [rows] = await mysql_db.execute(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );
    return rows[0];
  },

  getAll: async (id) => {
    const [rows] = await mysql_db.execute(
      "SELECT id,name,email,profilepic FROM users WHERE id != ?",
      [id]
    );
    return rows;
  },

  findById: async (id) => {
    const [rows] = await mysql_db.execute(
      "SELECT id,name,email,profilepic FROM users WHERE id = ?",
      [id]
    );
    return rows[0];
  },
  updateById: async (id, data) => {
    const fields = Object.keys(data)
      .map((key) => `${key} = ?`)
      .join(", ");
    const values = Object.values(data);
    const [result] = await mysql_db.execute(
      `UPDATE users SET ${fields} WHERE id = ?`,
      [...values, id]
    );
    return result.affectedRows > 0;
  },
};
