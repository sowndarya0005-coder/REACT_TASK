const express = require('express');
const router=express.Router();
const {createTask}=require('../controllers/taskController');
const {protect}=require('../middleware/authmiddleware')

//middleware should denote before controller..then only tha MW will collect details and get back to controller
router.post('/newtask',protect,createTask)
//

router.post('/create',createTask);
module.exports=router;