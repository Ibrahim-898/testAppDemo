const  mongoose = require('mongoose');
require('dotenv').config();


const connectToMongoDb = async()=>{
    try{
 let mongoDBURI = process.env.mongouri;
await mongoose.connect(mongoDBURI)
  console.log("connected to db")
    }
catch(e){
    console.error("Could not connect to MongoDb",e.message);
   
}
}
module.exports = connectToMongoDb;