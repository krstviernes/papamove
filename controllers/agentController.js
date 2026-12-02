const AgentModel = require("../models/agentModel")
const { generateToken } = require("../utils/token")

// register
exports.register = async(req, res) => {
  const newAgent = await AgentModel.create(req.body)
  res.status(201).json({
    error: false,
    message: "Agent created",
    result: newAgent
  })
}

// login (temporary)
exports.login = async(req, res) => {
  const agent = await AgentModel.findByPk(req.body.username);
  if (agent) { // agent is found in the DB
    if (agent.validatePassword(req.body.password)) { // request has the correct password
      res.status(200).json({
        error: false,
        message: `Agent with username: ${req.body.username} successfully authenticated!`,
        result: {
          name: agent.name,
          address: agent.address,
          token: generateToken(agent)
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

//View Profile
exports.viewProfile = async(req, res) => {
  const agent = await AgentModel.findByPk(req.user.userId)
  res.status(200).json({
    name: agent.name,
    address: agent.address,
    dateCreated: agent.createdAt,
    dateUpdated: agent.updatedAt
  })
}

//Update Profile
exports.updateProfile = async(req, res) => {
  await AgentModel.update(req.body, { where: {username: req.user.userId}})
  const agent = await AgentModel.findByPk(req.user.userId)
  res.status(200).json({
    updatedName: agent.name,
    updatedAddress: agent.address
  })
}