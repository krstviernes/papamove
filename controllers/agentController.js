const Agents = require("../models/agents")

// register
exports.register = async(req, res) => {
  const newAgent = await Agents.create(req.body)
  res.status(201).json({
    error: false,
    message: "Agent created",
    result: newAgent
  })
}

// login (temporary)
exports.login = async(req, res) => {
  const agent = await Agents.findByPk(req.body.username);
  if (agent) { // agent is found in the DB
    if (agent.validatePassword(req.body.password)) { // request has the correct password
      res.status(200).json({
        error: false,
        message: `Agent with username: ${req.body.username} successfully authenticated!`,
        result: {
          name: agent.name,
          address: agent.address
        }
      })
    } else { // request has the incorrect password
      res.status(403).json({
        error: true,
        message: "Incorrect Password!"
      })
    }
  } else { // agent is not found in the DB
    res.status(404).json({
      error: true,
      message: "Agent not found!",
    })
  }
}