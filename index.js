import express from 'express'
import dotenv from 'dotenv'

dotenv.config()

const app = express()

app.use(express.json());

const port = process.env.PORT || 8080;

app.get("/",(req,res) => {
    res.status(200).json({message:"Hello world"})

})


app.listen(port, () =>{
    console.log("server is running in the port 8080")
})

