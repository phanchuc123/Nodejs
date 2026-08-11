const Course = require('../models/Course');

class CourseController {
    // [GET] /:slug
    show(req, res) {
        res.send('COURSE DETAIL - '+ req.params.slug);
    }
    //[GET] /
    async course(req, res) {
        try {
            const courses = await Course.getAll();
            // truyen bien course vao view course
            res.render('course', { courses });
        } catch (e) {
            console.log(e);
            res.status(500).send('Da xay ra loi');
        }
    }
    // [GET] /add
    addcourse(req, res) {
        res.render('addcourse');
    }

    // [POST] /store
    async store(req, res) {
        try {
            const { name, description, image } = req.body;
            await Course.addCourse(name, description, image);
            res.redirect('/course');
        } catch (e) {
            console.log(e);
            res.status(500).send('Loi xay ra');
        }
    }
}

module.exports = new CourseController();
