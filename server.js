require('dotenv').config()
const app=require('./app')
const PORT=process.env.PORT
const healthrouter=require('./src/routes/health.route')
const productrouter=require('./src/routes/product.route')
app.use('/',healthrouter)
app.use('/product',productrouter)

const connectdb=require('./src/config/db.config')
const startserver=async ()=>{
     await connectdb();
    app.listen(PORT,()=>{
        console.log(`the server is running on ${PORT}`)
    })

}
startserver();