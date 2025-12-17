const healthservice=require('../services/health.services')
const healthcontroller=(req,res)=>{
    let data=healthservice.healthdata();
    res.json(data)
}
module.exports={
    healthcontroller
}