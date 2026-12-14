import mongoose from "mongoose"

async function connectdb() {
    try {
        await mongoose.connect(`${process.env.MONGO_URL}/NA-ISB`)
        console.log("database connected")
    } catch (error) {
        console.log("Error in db file :", error)
        process.exit(1)
    }
}

export default connectdb