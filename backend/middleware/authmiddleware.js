const jwt=require('jsonwebtoken')

//current middleware completed means it will move to next one (so use 'next')
exports.protect=(req,res,next)=>{
    const token=req.headers.authorization.split(' ')[1];  //this is the formate to access the token
// headers:{
// authorization: Bearer <token>
// }
    //to check is the token is exists or not 
    //withour Bearer the token wont work so that js has inbuilt func ('startsWith')
    if(!token || token.startsWith('Bearer')){
        res.statuc(4001).json({msg:"Not authorized"})
    };
    //to extract only the token we use split method and it create a arrya and we can get the token by the index
    //after split ->[Bearer,<token>] access token bu index '1'
    try{
        //token=token.split(' ')[1];
        //jwt.sign->create token
        //jwt.verify->verify the token
        //stores user id,name(user details)
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        
        //to access user details ->eg:user.id,user.name
        req.user=decoded;
        next()

       
    }catch(error){
        res.send("Invalid token");
        //if tym expires catch block will works..you have to refresh
    }
}
