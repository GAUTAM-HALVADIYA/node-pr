import mongoose from "mongoose";

const dbConnection = async () => {
    try {
        let db = await mongoose.connect(process.env.MONGO_URL)
        console.log("mongo is connected");
    } catch (error) {
        throw error(error)
    }
}
export default dbConnection