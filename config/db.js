const mongoose = require('mongoose')
const connectDb = async () => {
    try {
     await mongoose.connect(process.env.MONGO_URL)
        console.log("MONGO CONNECTED")
    } catch (error) {
        console.log("MONGO CONNECTION ERROR" , error.message)
        process.exit(1)
    }
}

module.exports = connectDb