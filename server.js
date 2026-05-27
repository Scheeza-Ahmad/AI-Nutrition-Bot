const express=require('express')
const dotenv=require('dotenv')
const chatRoutes=require('./routes/chatRoutes')
dotenv.config()

const app=express()
app.use(express.json())

app.get('/',(req,res)=>{
    res.send('AI Nutrition Bot is running')
})
app.use('/api/chat',chatRoutes)
const PORT=process.env.PORT || 3000
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})