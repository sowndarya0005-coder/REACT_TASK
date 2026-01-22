const express=require('express');
const router=express.Router();
const {register,login}=require('../controllers/authControllers');
//multiple exports in a file means use '{reg}' or single export means 'reg'.
router.post('/register',register);
router.post('/login',login);
//new data is creating so 'post'(endpoint,func_name)
//enter this endpoint in postman->box localhost:4000/auth/register ->enter name email pass and click sent
module.exports=router;