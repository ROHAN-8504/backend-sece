const router=require('express').Router();
const {finalproducts}=require('../controllers/product.controller')
router.get('/',finalproducts);
module.exports=router