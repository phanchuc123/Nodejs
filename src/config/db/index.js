const mysql = require('mysql2/promise');

// Khởi tạo pool ở ngoài hàm để dùng chung
const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '123456',
    database: 'f8_edducation_dev',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

async function connect() {
    try {
        const connection = await db.getConnection();
        console.log('Kết nối database MySQL thành công!!!');
        connection.release();
    } catch (error) {
        console.log('Kết nối database thất bại!!! Error: ', error.message);
    }
}

module.exports = { db, connect };
