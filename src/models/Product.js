import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 3
    },
    slug:{
        type: String,
        required: true,
        trim: true,
        unique: true,
        minlength: 3
    },
    description:{
        type: String,
        required: true,
        trim: true,
        minlength: 3
    },
    image:{
        type: String,
        required: true,
        trim: true,
        minlength: 3
    },
    price:{
        type: Number,
        required: true,
        trim: true,
    },
    published:{
        type: Boolean,
        default: true
    }
},{
    timestamps: true
})

const Product = mongoose.model("Product",productSchema)

export default Product