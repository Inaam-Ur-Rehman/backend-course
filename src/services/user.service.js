import User from "../models/User.model.js"
import jwt from "jsonwebtoken"

export default {
    register: async (data)=>{
        try {
            const newuser = new User(data)
            const user = await newuser.save()
            return user;
        } catch (error) {
            throw error
        }
    },
    login: async (data) =>{
       try {
        const isUserExist = await User.findOne({email: data.email});
        
        if(!isUserExist){
            throw new Error("Wrong credentials")
        }

        // email exists
        const isPasswordMatched = await isUserExist.comparePassword(data.password);
        if(!isPasswordMatched){
            throw new Error("Wrong credentials")
        }
        // generate token
        const accessToken = jwt.sign({
            name: isUserExist.name,
            email: isUserExist.email
        }, process.env.JWT_SECRET,{expiresIn:"15m"});

        


        return accessToken;
       } catch (error) {
        throw error;
       } 
    }
}