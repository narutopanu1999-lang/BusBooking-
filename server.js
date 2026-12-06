// TO DO:
// Bus Endpoints:
// POST /buses → Add a new bus.
// GET /buses/available/:seats
//  → Retrieve all buses with more than the specified number of available seats.


const express = require('express');
const app = express();
const port = 3000;
const userRoutes = require('./routes/userRoutes.js');


app.use(express.json());
app.use('/', express.static('public'));
app.use('/api', userRoutes);


app.listen(port, ()=>{
       console.log("Server is running on port " + port);
})