import { pool } from "../config/db.js";

// Crear usuario nuevo
export const createUser = async (name, email, hashedPassword) => {
  const [result] = await pool.query(
    "INSERT INTO users (name, email, password, rol) VALUES (?, ?, ?, ?)",
    [name, email, hashedPassword, "cliente"]
  );
  return result.insertId; // devuelve el id del nuevo usuario
};

// Buscar usuario por email
export const findUserByEmail = async (email) => {
  const [rows] = await pool.query(
    "SELECT id, name, email, password, rol FROM users WHERE email = ?",
    [email]
  );
  return rows[0]; // devuelve el primer usuario encontrado
};
