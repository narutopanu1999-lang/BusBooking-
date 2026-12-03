const db = require('../db/connection');

const add_user = (req,res) =>{

     console.log("Request body:", req.body);
   const email = req.body.email || req.body.EMAIL;
   const name = req.body.name || req.body.NAME;
     db.query(
        `INSERT INTO users (email,name)  VALUES (?,?)`,
        [email,name],
        (err,results) => {
            if(err){
                console.log(err);
                return;
            }
        console.log('User inserted:', results.insertId);
        return res.status(201).json({
                message: 'User inserted successfully',
                userId: results.insertId
            });
        }
           
     )
}
const show_user = (req, res) => {

    db.query(
        `SELECT * FROM users`,
        (err, results) => {

            if (err) {
                console.log(err);
                return res.status(500).json({
                    message: 'Database error'
                });
            }

            return res.status(200).json({
                users: results
            });
        }
    );
};
module.exports = {add_user, show_user}