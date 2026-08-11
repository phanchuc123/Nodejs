const newsRouter = require('./news');
const siteRouter = require('./site');
const courseRouter = require('./courses');
function route(app, port) {
    app.use('/news', newsRouter);
    app.use('/course', courseRouter);
    app.use('/', siteRouter);

    // app.get('/', (req, res) => {
    //         res.render('home');
    // });
    // app.get('/news', (req, res) => {
    //     console.log(req.query.q);
    //     res.render('news');
    // });

    // http://localhost:3000/search?q=abc&ref=def
    // app.get('/search', (req, res) => {
    //     console.log(req.query.q);
    //     res.render('search');
    // });

    // app.post('/search', (req, res) => {
    //     console.log(req.body);
    //     res.send('');
    // });

    app.listen(port, () => {
        console.log(`Server is running on http://localhost:${port}`);
    });
}
module.exports = route;
