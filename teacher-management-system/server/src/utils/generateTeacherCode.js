const Teacher = require('../models/Teacher.model')

async function GenerateUniqueTeacherCode() {
    let code;
    let isExit = true;

    while (isExit) {
        code = String(Math.floor(1000000000 + Math.random() * 9000000000))

        let exits = await Teacher.findOne({ code: code })
        if (!exits) {
            isExit = false
        }
    }
    return code;
}

module.exports = { GenerateUniqueTeacherCode }