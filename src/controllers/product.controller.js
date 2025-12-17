let productservice=require('../services/product.service')
let finalproducts=async (req,res)=>{
    let data=await productservice.fetchproducts();
 res.json(data)
}
module.exports={finalproducts}