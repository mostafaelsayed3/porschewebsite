const mongoose=require('mongoose');
const ProductSchema = mongoose.Schema({
    
    bodytype:{
        type:String,
        required:true}
        ,

        color:{
            type:String,
            required:true
        },

        
        model:{

            type:String,
            required:false
        },
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: false
    },
    image:{
        type:String,
        required:false
    },
   
}

);





const product=mongoose.model('Product', ProductSchema);


module.exports=product;
  