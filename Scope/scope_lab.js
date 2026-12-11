// Global Scope
var globalVar = "I'm a global variable";
let globalLet = "I'm a global variable but scoped with let";
const globalConst = "I'm a global const";

//Block Scope
{
    var blockVar = "I'm a blosk-scoped var";
    let blockLet = "I'm a block-scoped let";
    const blockConst = "I'm a block-scoped const"; 
}

console.log(globalVar);
console.log(globalLet);
console.log(globalConst);

// console.log(blockVar)
// console.log(blockLet)

function show() {
    var functionVar = "I'm a block-scoped var";
    let functionLet = "I'm a block-scoped let";
    const functionConst = "I'm a block-scoped const";
}

show()

console.log(functionVar)
console.log(functionLet)
console.log(functionConst)