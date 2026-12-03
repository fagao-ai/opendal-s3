'use strict'

const { Operator } = require('../index.cjs')

if (typeof Operator !== 'function') {
  throw new Error('Operator export is unavailable')
}

const operator = new Operator('s3', {
  bucket: 'smoke-test',
  region: 'us-east-1',
  access_key_id: 'example',
  secret_access_key: 'example',
  disable_config_load: 'true'
})

if (typeof operator.stat !== 'function') {
  throw new Error('Native operator methods are unavailable')
}

console.log('native binding OK', process.platform, process.arch)
