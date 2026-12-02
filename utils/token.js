const jwt = require("jsonwebtoken")
const dotenv = require("dotenv")

dotenv.config()

const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY
const TOKEN_HEADER_KEY = process.env.TOKEN_HEADER_KEY

function generateToken(agent) {
    return jwt.sign(
        {
            userId: agent.username,
            time: Date(),
        },
        JWT_SECRET_KEY,
        {expiresIn: '15m'}
    )
}

const authenticateAgent = async (req, res, next) => {
    try {
        const token = req.header(TOKEN_HEADER_KEY)
        const verified = jwt.verify(token, JWT_SECRET_KEY)
        if(verified) {
            req.user = verified
            next()
        } else {
            return res.status(401).send({error: "Invalid Token"})
        }
    } catch (error) {
        return res.status(401).send({error: error.message})
    }
}

module.exports = {generateToken, authenticateAgent}