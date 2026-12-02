const express = require("express")
const dotenv = require("dotenv")
const { connectDB } = require("./db.js")

const app = express()

// connection to DB
connectDB()

//initialize env
dotenv.config()

// parse requests with json
app.use(express.json())

const agentRouter = require("./routes/agentRouter")
app.use("/", agentRouter)

let PORT = process.env.PORT || 5000
app.listen(PORT, () => {
    console.log(`App is running on port: ${PORT}`)
})