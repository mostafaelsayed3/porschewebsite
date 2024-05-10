const mongoose=require('mongoose');
const ProductSchema = mongoose.Schema({
    
    
    _id: {
        type: Number,
        default: 0
    },
    bodytype:{
        type:String,
        required:true
    },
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
   
});

ProductSchema.pre('save', async function(next) {
    if (!this._id) {
      // Find the maximum _id in the collection
      const maxIdCustomer = await this.constructor.findOne({}, {}, { sort: { _id: -1 } });
      const maxId = maxIdCustomer ? maxIdCustomer._id : 0;
      // Set _id to the next incremented value
      this._id = maxId + 1;
    }
    next();
  });



const product=mongoose.model('Product', ProductSchema);


module.exports=product;
  