const mysql = require('mysql');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'Saru',
    password: '7103',
    database: 'ngo_database'
});

connection.connect((err) => {
    if (err) {
        console.error('Error connecting to database:', err);
        return;
    }
    console.log('Connected to database');
});

module.exports = connection;
