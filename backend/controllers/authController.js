import bcrypt from "bcrypt";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import { createUser, findUserByEmail } from "../models/userModels.js";

dotenv.config();

// POST /register
export const register = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    // Verificar si ya existe el usuario
    const user = await findUserByEmail(email);
    if (user) {
      return res.status(400).json({ message: "El correo ya está registrado" });
    }

    // Encriptar contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Crear usuario
    const userId = await createUser(name, email, hashedPassword);

    res.status(201).json({ message: "Usuario registrado exitosamente", userId });
  } catch (error) {
    console.error("❌ Error en register:", error);
    res.status(500).json({ message: "Error al registrar usuario", error: error.message });
  }
};

// POST /login
export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await findUserByEmail(email);

    if (!user) {
      return res.status(400).json({ message: "Credenciales inválidas (usuario no encontrado)" });
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(400).json({ message: "Contraseña incorrecta" });
    }

    const token = jwt.sign(
      {
        id: user.id,
        name: user.name,
        rol: user.rol,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login exitoso",
      token,
      rol: user.rol,
    });
  } catch (error) {
    console.error("❌ Error en login:", error);
    res.status(500).json({ message: "Error al iniciar sesión", error: error.message });
  }
};
