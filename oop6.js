class SmartConsoleMessage {
    static success(msg) {
        console.log(`%c ${msg}`, 'color:green')
    }
    static error(msg) {
        console.log(`%c ${msg}`, 'color:red; font-weight:600')
    }
}

// const SmartConsoleMessage = {
//     success(msg) {
//         console.log(`%c ${msg}`, 'color:green')
//     },
//     error(msg) {
//         console.log(`%c ${msg}`, 'color:red; font-weight:600')
//     }
// }

// const scm = new SmartConsoleMessage()
SmartConsoleMessage.success('hello')
