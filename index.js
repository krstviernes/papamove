const express = require("express")
const { connectDB } = require("./db.js")
const PORT = 5000;

const app = express()

// connection to DB
connectDB()

// parse requests with json
app.use(express.json())

const agentRouter = require("./routes/agent")
app.use("/", agentRouter)

app.listen(PORT, () => {
    console.log(`App is running on port: ${PORT}`)
})