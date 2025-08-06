const express=require('express')
const app=express()
const port=3400




const userRoute=require('./routes/userRoutes')
app.use('/basic',userRoute)




app.listen(port,()=>{
    console.log(`server running at ${port}`)
})