const mongoose = require('mongoose');

const connectDB = async () => {
    try{
     const conn = await mongoose.connect(process.env.MONGO_URI);
     console.log(`SUCCESS: MongoDB connected to host ${conn.connection.host}`);
    }catch(error){
      console.error(`ERROR: Database connection failed ${error.message}`);
      process.exit(1);
    }
}

module.exports = connectDB;

