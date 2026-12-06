const express = require('express');
const router = express.Router();

const userController  = require('../controllers/userController');

console.log("User routes loaded");
router.get('/users/show', userController.show_user);
router.get('/users/:id', userController.show_user);
router.post('/users/', userController.add_user);

module.exports = router;