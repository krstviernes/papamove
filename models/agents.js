const { sequelize } = require("../db")
const { DataTypes } = require("sequelize")
const bcrypt = require("bcrypt")

const Agent = sequelize.define("agents", {
  username: {
    type: DataTypes.STRING(40),
    primaryKey: true,
    allowNull: false,
    validate: {
      isEmail: true
    }
  },
  password: {
    type: DataTypes.STRING(40),
    allowNull: false
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  address: {
    type: DataTypes.STRING(200),
    allowNull: true
  }
})

Agent.beforeCreate(async (agent, options) => {
  const salt = bcrypt.genSaltSync()
  agent.password = bcrypt.hashSync(agent.password, salt)
})

Agent.beforeUpdate(async (agent, options) => {
  if (agent.changed("password")) {
    const salt = bcrypt.genSaltSync()
    agent.password = bcrypt.hashSync(agent.password, salt)
  }
})

Agent.prototype.validatePassword = function(password) {
  return bcrypt.compareSync(password, this.password)
}

module.exports = Agent