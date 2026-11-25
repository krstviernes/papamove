const router = require("express").Router()
const agents = require("../controllers/agentController")

router.route("/register")
    .post(agents.register)

router.route("/login")
    .post(agents.login)
module.exports = router;