function add(a, b) {
    return a + b
}

function sub(a, c) {
    return a - c
}

// exports.div = (a, b) => a / b;  Exports and arrow function
module.exports = { //Javascript object is defoult method for exporting
    addfunction: add,
    subfunction: sub,
}

// module.exports = add
// module.exports = sub -this is overwrite add function and call only sub function

//npm start : this command help exexcute your code