import mysql from "mysql2/promise";

export async function connectDB() {
  return await mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
<<<<<<< HEAD
=======
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
>>>>>>> b5a0fc6 (Otp Code)
  });
}
