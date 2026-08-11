const { db } = require('../../config/db');

class Course {
    static async getAll() {
        const [rows] = await db.query('SELECT * FROM courses');
        return rows;
    }

    static async addCourse(name, description, image) {
        const [result] = await db.query(
            'INSERT INTO courses (name,description,image) VALUES (?,?,?)',
            [name, description, image],
        );
        return result.insertId;
    }
}

module.exports = Course;
