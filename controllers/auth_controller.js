

// import User from "../models/userModels.js"
// import { signupSchema } from "../Middleware/validators.js"
// export const signup = async(req,res)=>{
//     const {email,password}= req.body
//     try{
//         const {error,value}=signupSchema.validation({email,password});
//         if (error){
//             return res.status(401).json({success:false,message:error.details(0).message})
//         }

//         const existingUser =await User.findOne({email}).select("password")
//         if (!existingUser){
//             return res.status(401).json({success:false,message:"User does not exist!"})
//         }
//     } catch{(error)=>console.log(error)}
// }

// export default signup;

import User from "../models/userModels.js"
import bcrypt from "bcrypt"
import { signupSchema } from "../Middleware/validators.js"

export const signup = async (req, res) => {
    const { email, password } = req.body

    try {
        // Validate input
        const { error } = signupSchema.validate({ email, password }, { abortEarly: false })
        if (error) {
            return res.status(400).json({ 
                success: false, 
                message: error.details[0].message 
            })
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(409).json({ 
                success: false, 
                message: "User already exists!" 
            })
        }

        // Hash password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        // Create user
        const newUser = await User.create({ email, password: hashedPassword })

        return res.status(201).json({
            success: true,
            message: "User created successfully",
            user: {
                id: newUser._id,
                email: newUser.email
            }
        })

    } catch (error) {
        console.error(error)
        return res.status(500).json({ success: false, message: "Server error" })
    }
}

export default signup