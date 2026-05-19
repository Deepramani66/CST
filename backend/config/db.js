const mongoose = require('mongoose')

const connectDB = async() => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Connection Succesfull");
    } catch (error) {
        console.log(error);
    }
    console.log("ENV VALUE:", process.env.MONGO_URL);
}

module.exports = connectDB;