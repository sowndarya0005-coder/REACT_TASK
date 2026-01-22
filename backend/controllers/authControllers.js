const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
const User=require('../models/User');

exports.register=async(req,res)=>{
    try{
    const{name,email,password}=req.body;
    const existingUser =await User.findOne({email}); //we declared email as unique..so checking if this already exist or not
    //find is a thread operation and await means promises
    if(existingUser){
       return res.status(400).send({message:"email already existing..use another email"});
    }

    const hashedPassword=await bcrypt.hash(password,10) ;//2 power 10 tyms occurs hashing...10 will be strong 
    await User.create({
        name,
        email,
        password:hashedPassword
    });
    
   return res.status(201).send({message:"user created successfully"});
    // res.status(201).json({message:"user created successfully"})
}
catch(error){
     return res.status(500).send(error);
}
}
exports.login=async(req,res)=>{
    try{
        const {email,password}=req.body;
        const existingUser=await User.findOne({email});
        if(!existingUser){
            return res.status(400).send("email not registered");
        }
        const isMatching=await bcrypt.compare(password,
            existingUser.password);
            if(!isMatching){
               return res.status(400).send("Invalid credentials");
            }
        const token=jwt.sign(
            {id:existingUser._id},
            process.env.JWT_SECRET,
            {expiresIn:"1d"} //1d means expires in one day
        );
        return res.status(200).json({
      message: "login successful",
      token,
    });
            // res.status(200).send("login successful")
            // res.json({token:{token}})

    }
    catch(error){
        return res.status(500).send(error);
    }
}