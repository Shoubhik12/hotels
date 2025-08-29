const {initialiseDatabase} = require("./db/db.connect")

const Hotel = require("./models/hotel.models")
const express = require("express")
const app = express()
app.use(express.json())
const cors = require("cors")
app.use(cors())
const corsOptions={
  origin:"*",
  credentials:true
}

app.use(cors(corsOptions))

initialiseDatabase()
const PORT = process.env.PORT

//createHotel(newHotel)
//createHotel(newHotel2)

async function createHotel(newHotel) {
  try {
     const hotel = new Hotel(newHotel)
     const savedHotel = await hotel.save()
     return savedHotel
  } catch (error) {
     throw error
  }
}

app.post("/hotels",async (req,res)=>{
  try {
    const saveHotel = await createHotel(req.body)
    res.status(201).json({message:"Successfully send the hotel data.",hotel:saveHotel})
  } catch (error) {
     console.log(error)
     res.status(500).json({error:"Failed to send the hotel."})
  }
})



async function readAll() {
   try{
     const hotel = await Hotel.find()
     return hotel
   }
   catch(error){
     throw error
   }
}

app.get("/hotels",async (req,res)=>{
   try {
      const hotel = await readAll()
      if(hotel.length!=0){
         res.send(hotel)
      }
      else{
        res.status(404).json({error:"Hotel not found."})
      }
   } catch (error) {
     res.status(500).json({error:"Failed to fetch hotels."})
   }
})

async function readByName(name) {
  try{
     const hotel = await Hotel.findOne({name:name})
     return hotel
  }
  catch(error){
    throw error
  }
}

app.get("/hotels/:hotelName",async (req,res)=>{
  try {
      const hotel = await readByName(req.params.hotelName)
      if(hotel){
         res.send(hotel)
      }
      else{
        res.status(404).json({error:"Restaurant not found."})
      }
  } catch (error) {
      res.status(500).json({error:"Failed to fetch the restaurant."})
  }
})

async function readByParkingSpace() {
  try{
     const hotel = await Hotel.find({isParkingAvailable:true})
     console.log(hotel)
  }
  catch(error){
    throw error
  }
}

async function readByRestaurant() {
  try{
    const hotel = await Hotel.find({isRestaurantAvailable:true})
    console.log(hotel)
  }
  catch(error){
    throw error
  }
}

async function readByCategory(category) {
  try{
    const hotel = await Hotel.find({category:category})
    return hotel
  }
  catch(error){
    throw error
  }
}

app.get("/hotels/category/:hotelCategory",async (req,res)=>{
  try {
    const hotel = await readByCategory(req.params.hotelCategory)
    if(hotel.length!=0){
      res.send(hotel)
    }
    else{
      res.status(404).json({error:"Hotel not found."})
    }
  } catch (error) {
     res.status(500).json({error:"Failed to fetch the hotel."})
  }
})

async function readByPriceRange(price) {
  try{
    const hotel = await Hotel.find({priceRange:price})
    console.log(hotel)
  }
  catch(error){
    throw error
  }
}

async function readByRating(rating) {
  try{
    const hotel = await Hotel.find({rating:rating})
    return hotel
  }
  catch(error){
    throw error
  }
}

app.get("/hotels/rating/:hotelRating", async (req,res)=>{
  try {
    const restaurant = await readByRating(req.params.hotelRating)
    if(restaurant){
       res.send(restaurant)
    }
    else{
      res.status(404).json({error:"Hotel not found."})
    }
  } catch (error) {
      res.status(500).json({error:"Failed to fetch the hotel."})
  }
})

async function readBynumber(phNum) {
  try{
    const hotel = await Hotel.findOne({phoneNumber:phNum})
    return hotel
  }
  catch(error){
    throw error
  }
}

app.get("/hotels/directory/:phoneNumber",async (req,res)=>{
  try {
      const hotel = await readBynumber(req.params.phoneNumber)
      if(hotel) res.send(hotel)
      else res.status(404).json({error:"Hotel not found. "}) 
  } catch (error) {
    res.status(500).json({error:"Failed to fetch the hotel."})
  }
})

//readAll()
//readByName("Lake View")
//readByParkingSpace()
//readByRestaurant()
//readByCategory("Mid-Range")
//readByPriceRange("$$$$(61+)")
//readByRating(4.0)
//readBynumber("+1299655890")

async function updateById(hotelId,updatedTime) {
  try {
    const hotel = await Hotel.findByIdAndUpdate(hotelId,updatedTime,{new:true})
    return hotel
  } catch (error) {
     throw error
  }
}

app.post("/hotels/:hotelId", async (req,res)=>{
  try {
     const updatedHotel = await updateById(req.params.hotelId,req.body)
     if(updatedHotel){
       res.status(200).json({message:"Restaurant data is updated.",hotel:updatedHotel})
     }
     else{
       res.status(404).json({error:"Restaurant not found."})
     }
  } catch (error) {
     console.log(error)
     res.status(500).json({error:"Failed to update the hotel."})
  }
})

//updateById("68949ba8d5ea21a794cb3396","11 AM")

async function updatedTime(name,rating) {
  try {
    const hotel = await Hotel.findOneAndUpdate({name:name},rating,{new:true})
    console.log(hotel)
  } catch (error) {
    throw error
  }
}

//updatedTime("Sunset Resort",{rating:4.2})

async function updateNumber(phNum,phoneNumber) {
  try {
      const hotel = await Hotel.findOneAndUpdate({phoneNumber:phNum},phoneNumber,{new:true})
      console.log(hotel)
  } catch (error) {
     throw error
  }
}

//updateNumber("+1299655890",{phoneNumber:"+1997687392"})

async function  deleteHotelById(hotelId) {
   try {
      const deletedHotel = await Hotel.findByIdAndDelete(hotelId)
      return deletedHotel
   } catch (error) {
      throw error
   }
}

app.delete("/hotels/:hotelId",async (req,res)=>{
   try {
      const deletedHotel = await deleteHotelById(req.params.hotelId)
      res.status(200).json({message:"The hotel is deleted.",hotel:deletedHotel})
   } catch (error) {
      res.status(500).json({error:"Failed to send the hotel."})
   }
})

//deleteHotelById('6891fc5b3e88baced2b42c3a')

async function deleteHotelByNumber(phNum) {
   try {
     await Hotel.findOneAndDelete({phoneNumber:phNum})
   } catch (error) {
      throw error
   }
}

//deleteHotelByNumber("+1997687392")

app.listen(PORT,()=>{
  console.log("Connected to: ",PORT)
})