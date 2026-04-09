// Joi is a javascript library used for Data validation. It checks if it follows the define
//  rules of schemas(userSchema,productSchemas,etc )
// it ensures tha emails are valid,prevent invalid or malicious data,
// password meet requirement,required field are present

import Joi from "joi"
// In your route file
import signupSchema from "../Middleware/validators.js"

      
 export const signupSchema = Joi.object({
    email: Joi.string().email({
        tlds: { allow: ["com", "net"] } // optional, restrict domains
    }).required().messages({
        "string.email": "Invalid email format",
        "string.empty": "Email is required"
    }),

    password: Joi.string()
        .min(8)
        .max(60)
        .pattern(new RegExp("^[a-zA-Z0-9!@#$%^&*()_+=-]+$")) // allow letters, numbers, symbols
        .required()
        .messages({
            "string.pattern.base": "Password contains invalid characters",
            "string.min": "Password must be at least 8 characters",
            "string.max": "Password cannot exceed 60 characters",
            "string.empty": "Password is required"
        })
})

export default signupSchema