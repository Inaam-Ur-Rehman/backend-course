import app from "./src/app.js"
import dotenv from 'dotenv';

dotenv.config({
    path: `./.env.development`
});

const PORT = process.env.PORT;

app.listen(PORT, ()=>{
    console.log("Server is running "+PORT)
})