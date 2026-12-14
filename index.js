import app from "./src/app.js";
import connectdb from "./src/config/db.js";
import dotenv from "dotenv"
dotenv.config()

const PORT = process.env.PORT || 3000

connectdb()
.then(()=>{
    app.listen(process.env.PORT, () => {
    console.log("server is listening at port" , 3000)
})
})

