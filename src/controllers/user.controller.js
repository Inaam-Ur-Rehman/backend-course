import userService from "../services/user.service.js";
import { loginUserSchema, userValidationSchema } from "../validations/user.validation.js";

export default {
    register: async (req,res,next) =>{
        try {
            const body = req.body;
            // const {name, email,password} = body;

            const {success, error, data} = userValidationSchema.safeParse(body)
            if(!success){
                res.json({
                    error: error.flatten().fieldErrors
                })
                return
            }
            const response = await userService.register(data)

            res.status(201)
            res.json({
                message: "User created successfully",
                data: response
            })
        } catch (error) {
            next(error)
        }
    },
    login: async (req,res,next) =>{
        try {
            const body = req.body;
            // const {name, email,password} = body;

            const {success, error, data} = loginUserSchema.safeParse(body)
            if(!success){
                res.json({
                    error: error.flatten().fieldErrors
                })
                return
            }
            const response = await userService.login(data)
            // set cookie
            res.cookie('token', response,{
                maxAge: 15*60*1000,
                httpOnly: false,
                secure: process.env.NODE_ENV === 'production',
            })
            
            res.status(200)
            res.json({
                message: "User login successfully",
                data: response
            })
        } catch (error) {
            next(error)
        }
    },

}