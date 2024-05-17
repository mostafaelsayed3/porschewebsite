const mongoose=require('mongoose');
const CustomerSchema=mongoose.Schema({
   
    password:{
        type:String,
        required:true

    },
    username:{
        type:String,
        required:false
    },
    
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    
    dateOfBirth:{
        type:String,
        required:true
    },
    address:{
        type:String,
        required:true
    }
}

);


const AdminSchema= mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true
    },
    address:{
        type:String,
        required:false,
    }
}
,
{ 
    timestamps:true
});
const customer=mongoose.model('Customer',CustomerSchema);
module.exports=customer;