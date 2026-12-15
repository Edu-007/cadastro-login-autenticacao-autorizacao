import mysql from 'mysql2/promise';
import 'dotenv/config';

const connect = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: process.env.DB_PASSWORD,
    database: 'login'
});

export default connect;