
// import express from "express"
// //importing controller routes into userRoutes
// import {signup} from "../models/usersModels.js"
// import {validator} from "../Middleware/validator.js"
// import{signupSchema} from "../Middleware/validators.js"
// const routes = express.Router()

// routes.post("/signup", validator(signupSchema),signup)
// routes.post("/login")
   


// export default routes;


import express from "express"
import { signup } from "../controllers/auth_controller.js" // ✅ controller, not model
import { validate } from "../Middleware/validate.js"       // ✅ your middleware
import signupSchema from "../Middleware/validators.js"    // ✅ default import

const router = express.Router()

// Signup route
router.post("/signup", validate(signupSchema), signup)

// Login route (placeholder, add controller later)
router.post("/login", (req, res) => {
    res.status(200).json({ message: "Login route works, implement controller!" })
})

export default router



