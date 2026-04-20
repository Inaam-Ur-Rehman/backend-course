import productService from "../services/product.service.js";
import { createProductValidationSchema } from "../validations/product.validation.js";

export default {
    getAllProducts: async(req, res, next)=>{
        try {
            
            const response = await productService.getAllProducts()
            res.json({
                message: "Products fetched",
                data: response
            })

        } catch (error) {
           next(error) 
        }
    },
    getProductBySlug: async(req, res, next)=>{
        try {
            const slug = req.params.slug;
            const response = await productService.getProductBySlug(slug)
            res.json({
                message: "Product fetched",
                data: response
            })

        } catch (error) {
           next(error) 
        }
    },
    createProduct: async(req, res, next)=>{
        try {
            const body = req.body;
            const {success, data, error} = createProductValidationSchema.safeParse(body)

            if(!success){
                res.json({
                    message: "Validation failed",
                    errors: error.flatten().fieldErrors
                })
                return
            }

            // data validated

            const response = await productService.createProduct(data);

            res.status(201).json({
                message: "Product created successfully",
                data: response
            })

        } catch (error) {
           next(error) 
        }
    },
    deleteProductBySlug: async(req, res, next)=>{
        try {
            const slug = req.params.slug;
            const response = await productService.deleteProductBySlug(slug)
            res.json({
                message: "Product deleted",
                data: response
            })

        } catch (error) {
           next(error) 
        }
    },
}