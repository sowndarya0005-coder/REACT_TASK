const { response } = require('express');
const Task=require('../models/Task');
exports.createTask=async(req,res)=>{
    try{
        const task=await Task.create({
            title:req.body.title,
            description:req.body.description,
            status:req.body.status||'pending',
            user:req.user.id,
            //which req is using that id will store here

            //without Mid ==> req->routes->controllers->response
            //with Middleware ==> req->middleware->routes->controllers->response
        })
        res.status(201).json({msg:'task created successfully'})
    }catch(error){
        res.status(500).send("server error")
    }
        
}