const router = require("express").Router()
const agents = require("../controllers/agentController")
const { authenticateAgent } = require("../utils/token")

router.route("/register")
    .post(agents.register)

router.route("/login")
    .post(agents.login)
router.route("/me")
    .all(authenticateAgent)
    .get(agents.viewProfile)
    .put(agents.updateProfile)
module.exports = router;