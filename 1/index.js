const crypto = require('crypto')

const input = "100XDev"

const hash = crypto.createHash('sha256').update(input).digest('hex  ')

console.log(hash)