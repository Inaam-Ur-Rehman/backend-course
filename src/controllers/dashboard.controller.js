export default {
    homepage: async (req,res,next) =>{
        try {
            return res.json({
                message: "Admin Dashboard page",
                username: req.user.username,
                email: req.user.email,
            })
        } catch (error) {
            next(error)
        }
    },
}