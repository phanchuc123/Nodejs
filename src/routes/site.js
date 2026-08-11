const express = require('express');
const router = express.Router();

const siteController = require('../app/controllers/SiteController');

// router.get('/addcourse', siteController.addcourse);
// router.post('/store', siteController.store);

// router.get('/course', siteController.course);
router.use('/search', siteController.search);
router.use('/', siteController.index);

module.exports = router;
