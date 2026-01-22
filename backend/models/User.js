const mongoose=require('mongoose');

const userSchema=mongoose.Schema({
    name:{          //field
        type:String,        //field's datatype
    },
    email:{
        type:String,
        required:true,      //this means compulsory, no optional
        unique:true         //same email not accept..unique ones only
    },
    password:{
        type:String,
        required:true
    }
});

module.exports=mongoose.model('User',userSchema);