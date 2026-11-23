const fs = require('fs')

// //Synchronous
// fs.writeFileSync('text.md', 'Hello synchronous function')

// //Asynchronous
// fs.writeFile('text.txt', "Hello Asynchronous Function", (err) => { //Asynchronous nothing return 
//     console.log('SomeThing Wrong')
// })


let result = fs.readFileSync('text.md', "utf-8")
console.log(result)
// without encoding pass (utf-8) fs.readFileSync() return buffer value

fs.readFile('text.md', 'utf-8', (err, data) => { //Asynchronous nothing return 
    if (err) {
        console.log(err)
    } else {
        console.log(data)
    }
})

// fs.appendFileSync('text.md', new Date().getDate().toLocaleString())

fs.appendFileSync('text.md', ` ${Date.now()} hey there \n`)
fs.cpSync('text.md', 'cptext.txt')
// fs.unlinkSync('cptext.txt')
console.log(fs.statSync('./cptext.txt'))
// console.log(fs.statfsSync('./cptext.txt'))
console.log(fs.mkdirSync('my-path/a/b/', { recursive: true }))

