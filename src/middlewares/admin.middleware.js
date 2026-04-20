import jwt from "jsonwebtoken";

export default async function adminMiddleware (req, res, next){
    console.log("Middleware called");
    
    const authorizationHeader = req.headers['authorization'] || req.headers['Authorization'];
    
    const token = authorizationHeader.split(" ")[1];
    console.log(token);
    
    // verify token
    if(!token){
        throw new Error("Invalid Token")
    }
    const isValidToken = jwt.verify(token, process.env.JWT_SECRET);

    if(!isValidToken){
        throw new Error("Invalid Token")
    }
    
    req.user = {
        username: isValidToken?.name,
        email: isValidToken?.email
    }
    
    next();
}