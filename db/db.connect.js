const mongoose = require("mongoose")
require("dotenv").config()

const mongoURL = process.env.MONGODB

const initialiseDatabase = async()=>{
    await mongoose.connect(mongoURL)
    .then(()=>console.log("Connected to the Database."))
    .catch((error)=>console.log("Error",error))
}

module.exports= {initialiseDatabase}