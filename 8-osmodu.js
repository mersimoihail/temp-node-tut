// information about user
const os = require('os')
user = os.userInfo()
console.log(user)

// system uptime in seconds
console.log(os.uptime())

const currentOs = {
    name:os.type(),
    release:os.release(),
    totalmem:os.totalmem(),
    freemem:os.freemem(),
}
console.log(currentOs)