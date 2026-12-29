import express from "express"
import path from "path"
import cosmeticRouter from "./src/routes/cosmeticRoute.js"
import userRouter from "./src/routes/userRoute.js"
import categoryRoute from "./src/routes/categoryRoute.js"
import connect  from './src/config/db.js'
import { fileURLToPath } from "url"
import fileUpload from "express-fileupload"



const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)


const app = express()
app.use(express.json())
app.use(fileUpload({ createParentPath: true }))
app.use('/uploads' , express.static(path.resolve(__dirname , "uploads")))
connect()


app.use("/api/categories", categoryRoute)
app.use("/api/cosmetics" , cosmeticRouter)
app.use("/api/user" , userRouter)


const PORT = 7000;

app.listen(PORT , ()=>{
    console.log("Сервер успешно запущен:" , PORT);
    
})