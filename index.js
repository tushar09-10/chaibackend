require('dotenv').config()

const express = require('express')
// import express from "express"   
const app = express()
const port = process.env.PORT || 4000

app.get('/', (req, res) => {
  res.send('Hello Tushar!')
})


app.get('/twitter',(req,res)=>{
    res.send('tushardotcom')
})

app.get('/login',(req,res)=>{
    res.send('<h1>Please login at chai aur code</h1>')
})

app.get('/youtube',(req,res)=>{
    res.send('<h2>Chai aur code</h2>')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

// app.listen
