const express = require("express")
const app = express()

app.use("/",(req,res)=>{
    res.send("This is the first page of this basic learning")
})

app.listen(8081,()=>{
    console.log("Port Started Running at 8081")
})