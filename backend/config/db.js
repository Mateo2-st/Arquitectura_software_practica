import dotenv from "dotenv";
import mysql from "mysql2/promise";
dotenv.config();
export const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
});
// Probar la conexión.
try {
    const conenection = await pool.getConnection();
    console.log("Conexión a la base de datos EXITOSA");
    connection.release(); // Muy importante para librerar conexión al pool.
    } catch (error) {
        console.log("Error al conectar con la base de datos")
    } 