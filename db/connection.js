const database = require('mysql2');
require('dotenv').config();
const connection = database.createConnection(
    {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database:process.env.DB_NAME,
    port:process.env.DB_PORT
    }
);
    connection.connect((err) =>{
        if(err){
            console.log('Database connection failed:',err);
            return;
        }
        console.log('Connection To MySql !');
    });

module.exports = connection;