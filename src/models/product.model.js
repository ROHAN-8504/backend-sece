const mongoose=require('mongoose');
let productschema=new mongoose.Schema({
title:{
    type:String,
    required:true
},
price:{
    type:Number,
    required:true
},
img:{
    type:String,
    required:true
}
})

module.exports=mongoose.model('products',productschema)