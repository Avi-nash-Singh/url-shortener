const connectDB = require("./connection");
const router = require("./urls/url");

const express = require('express');
const PORT = 8000

connectDB('mongodb://127.0.0.1:27017/url-shortener').then(()=> console.log("DB Connected Mngo Brother")).catch((err)=> console.log(err))


const app = express();

app.use(express.json())
app.use('/', router)



app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
})