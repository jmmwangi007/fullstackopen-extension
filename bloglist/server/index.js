require('dotenv').config()

const app = require('./app')
const config = require('./utils/config')
const logger = require('./utils/logger')
const db = require('./utils/db')

db.connect()
  .then(() => {
    app.listen(config.PORT, () => {
      logger.info(`Server running on port ${config.PORT}`)
    })
  })
  .catch((error) => {
    logger.error('failed to start server:', error.message)
    process.exit(1)
  })
