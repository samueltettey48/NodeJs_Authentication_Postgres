// import { timeStamp } from "console"
// import mongoose, { model } from "mongoose"

// const postSchema = mongoose.Schema({
//     title:{
//         type:String,
//         required:[true,"Title is required!"],
//         trim:true,
//     },
//     description:{
//         type:String,
//         required:[true,"Description is required!"],
//         trim:true
//     },
//     userId:{
//         type:mongoose.Schema.Types.ObjectId,
//         ref:"User",
//         required:true,
//     }
// },{
//     timeStamp:true
// })

// module.exports = mongoose.model("Post",postSchema)



import mongoose from "mongoose"

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Title is required!"],
        trim: true
    },
    description: {
        type: String,
        required: [true, "Description is required!"],
        trim: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, {
    timestamps: true // ✅ correct option
})

export default mongoose.model("Post", postSchema)