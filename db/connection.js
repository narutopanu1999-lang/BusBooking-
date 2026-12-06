const {Sequelize} = require('sequelize');
require('dotenv').config();

const sequalize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mysql'
});

(async () => {
    try{
        await sequalize.authenticate();
        console.log('Connection has been established successfully.');
    }catch (error){
        console.error('Unable to connect to the database:', error);
    }
})

module.exports = sequalize;














// const database = require('mysql2');
// require('dotenv').config();
// const connection = database.createConnection(
//     {
//     host: process.env.DB_HOST,
//     user: process.env.DB_USER,
//     password: process.env.DB_PASSWORD,
//     database:process.env.DB_NAME,
//     port:process.env.DB_PORT
//     }
// );
//     connection.connect((err) =>{
//         if(err){
//             console.log('Database connection failed:',err);
//             return;
//         }
//         console.log('Connection To MySql !');
//     });

// module.exports = connection;