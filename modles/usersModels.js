// // importing mongoose under ES modules
// import mongoose from 'mongoose'
// import { stringify } from 'querystring'

// // Define my Schemas

// const userSchema = new mongoose.Schema({
//     name: {
//         type: String,
//         required: [true, "Name is required!"],
//         trim: true
//     },

//     email: {
//         type: String,
//         required: [true, "Email is required!"],
//         trim: true,
//         unique: true,
//         lowercase: true
//     },

//     password: {
//         type: String, 
//         required: [true, "Password is required!"],
//         minlength: [8, "Password must be at least 8 characters!"],
//         select: false 
//     },

//     verified: {
//         type: Boolean,
//         default: false
//     },

//     verificationCodeValidation: {
//         type: String,
//         select: false
//     },

//     forgetPasswordCodeValidation: {
//         type: String, 
//         select: false
//     }

// }, {
//     timestamps: true
// })

// export default mongoose.model("User", userSchema)




import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required!"],
        trim: true
    },

    email: {
        type: String,
        required: [true, "Email is required!"],
        trim: true,
        unique: true,
        lowercase: true,
        match: [/.+\@.+\..+/, "Please fill a valid email address"]
    },

    password: {
        type: String, 
        required: [true, "Password is required!"],
        minlength: [8, "Password must be at least 8 characters!"],
        maxlength: [60, "Password cannot exceed 60 characters!"],
        select: false 
    },

    verified: {
        type: Boolean,
        default: false
    },

    verificationCodeValidation: {
        type: String,
        select: false
    },

    forgetPasswordCodeValidation: {
        type: String, 
        select: false
    }

}, { timestamps: true })

export default mongoose.model("User", userSchema)