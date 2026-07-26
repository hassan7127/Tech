const mongoose = require('mongoose');
const URI = process.env.MONGO_DB_URI;

const connectDb = async()=>{
    try {
        await mongoose.connect(URI);
        console.log('MongoDb connection sucessfully.')
    } catch (error) {
        console.log('MongoDb connection failed.');
        console.log(error.message);
        process.exit(0)
    }
}

module.exports = connectDb;