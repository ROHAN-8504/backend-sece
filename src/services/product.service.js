let productrepo=require('../respository/product.repo');
const fetchproducts=async ()=>{
    return await productrepo.getallproducts();
}
module.exports={fetchproducts}