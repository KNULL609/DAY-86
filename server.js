const express = require("express")

const app = express()

app.get('/', (req,res)=>{
    res.send("hellooo world")
} )

app.get('/home',(req, res)=>{
    res.send("vaste gonaa huyaaaaaaaaa")
})

app.listen(3000)