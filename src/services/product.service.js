import Product from "../models/Product.js";

export default {
    getAllProducts: async (data) =>{
        try {
            const products = await Product.find({});
            return products;
        } catch (error) {
            throw error;
        }
    },
    getProductBySlug: async (slug) =>{
        try {
            const product = await Product.findOne({slug});
            return product;
        } catch (error) {
            throw error;
        }
    },
    createProduct: async (data) =>{
        try {
            const product = await Product.insertOne(data)
            return product;
        } catch (error) {
            throw error;
        }
    },
    deleteProductBySlug: async (slug) =>{
        try {
            const product = await Product.findOneAndDelete({slug});
            return product;
        } catch (error) {
            throw error;
        }
    },
    
}