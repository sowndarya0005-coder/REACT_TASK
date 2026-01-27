const express = require('express');
const router=express.Router();
const {createTask,getTask,getTaskById,updateTask, updateTaskPatch, deleteTask}=require('../controllers/taskController');
const {protect}=require('../middleware/authmiddleware');
// const { route } = require('./authRoutes'); 
//middleware should denote before controller..then only tha MW will collect details and get back to controller
router.post('/newtask',protect,createTask);//protect is the middleware here..where tokens are stored and used to compare
router.get('/getTask',protect,getTask);
router.get('/getTask/:id',protect,getTaskById);
router.put('/updateTask/:id',protect,updateTask);//ok
router.patch('/updateTaskPatch/:id',protect,updateTaskPatch);//ok
router.delete('/deleteTask/:id',protect,deleteTask);
router.put('/updateTask/:id',protect,updateTask);
 // ':' (colon) dynamically change`s the value

module.exports=router;