import mongoose from "mongoose"

let userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    }
})

let userModel = mongoose.models.user || mongoose.model("User", userSchema)

export default userModel