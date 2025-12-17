const mongoose=require('mongoose');
const connectdb=async ()=>{
try {
   await mongoose.connect(process.env.MONGODBURL)
    console.log('db connected')
} catch (error) {
    console.error('mongo db connection failed')
    process.exit(1)
}    
} 
module.exports=connectdb