const express = require('express');
const router = express.Router();

const courseController = require('../app/controllers/CourseController');
router.get('/addcourse', courseController.addcourse);
router.post('/store', courseController.store);
router.get('/:slug', courseController.show);
router.get('/', courseController.course);

module.exports = router;
