let productmodel=require('../models/product.model')
const getallproducts=async ()=>{
    return await productmodel.find()
}
module.exports={getallproducts}