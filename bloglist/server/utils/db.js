const mongoose = require('mongoose')
const config = require('./config')
const logger = require('./logger')

const connect = async () => {
  let uri = config.MONGODB_URI

  if (process.env.USE_MEMORY_DB === 'true') {
    // Local development convenience: run an in-memory MongoDB instead of
    // requiring a real one. CI uses a real MongoDB service container.
    const { MongoMemoryServer } = require('mongodb-memory-server')
    const mongod = await MongoMemoryServer.create()
    uri = mongod.getUri('bloglist')
    logger.info('using in-memory MongoDB at', uri)
  }

  if (!uri) {
    throw new Error('MONGODB_URI is not set')
  }

  await mongoose.connect(uri)
  logger.info('connected to MongoDB')
}

module.exports = { connect }
