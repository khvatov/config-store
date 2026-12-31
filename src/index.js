const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./db');
const apiRouter = require('./routes');



const app = express();
const port = process.env.PORT || 3000;
// Middleware
app.use(cors());
app.use(bodyParser.json());
app.user('/api', apiRouter);
app.get('/', (req, res) => {
  res.send('Hello, World!');
});


db.authenticate()
    .then(() => {
        console.log('Database connection has been established successfully.');
        return db.sync();
    }).then(() => {
        console.log('Database synchronized successfully.');
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
            });

    })
    .catch(err => {
        console.error('Unable to connect to the database:', err);
        console.error('Error details:', err.message);
    });

