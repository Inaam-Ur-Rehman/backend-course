import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 3
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        minlength: 8
    }
},{
    timestamps: true
})

userSchema.pre('save', async function() {
    if(!this.isModified("password")) return;
    // encrypt password
    this.password = await bcrypt.hash(this.password, 10)
    return;
})

userSchema.methods.comparePassword = async function (userPassword){
    return bcrypt.compare(userPassword, this.password);
}

const User = mongoose.model('User', userSchema)


export default User