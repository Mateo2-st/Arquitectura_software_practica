import express from "express";
import { login, register } from "../controllers/authController.js";

const router = express.Router();

// Ruta post/api/register -> registrar usuario
router.post("/register", register)

// Ruta POST/api/login -> Iniciar Sesión
router.post("/login", login)

export default router;