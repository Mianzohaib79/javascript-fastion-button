// Get Buttons

let alertName = document.getElementById('alertName')
let alertNumber = document.getElementById('alertNumber')
let showVariableName = document.getElementById('showVariableName')
let showCamelCase = document.getElementById('showCamelCase')
let sumNumbers = document.getElementById('sumNumbers')
let subtractNumbers = document.getElementById('subtractNumbers')
let multiplyNumbers = document.getElementById('multiplyNumbers')
let divideNumbers = document.getElementById('divideNumbers')
let calculateNumbers = document.getElementById('calculateNumbers')
let clearStatement = document.getElementById('clearStatement')
let clearOutput = document.getElementById('clearOutput')

// Get Containers
let statementContainer = document.getElementById('statementContainer')
let outputContainer = document.getElementById('outputContainer')

// Add Event listeners to buttons

alertName.addEventListener('click', nameAlert)
alertNumber.addEventListener('click', numberAlert)
showVariableName.addEventListener('click', showVariableNames)
clearStatement.addEventListener('click', statementBoxClear)
clearOutput.addEventListener('click', outputBoxClear)
showCamelCase.addEventListener('click', showCamelCaseRules)
sumNumbers.addEventListener('click', sumTwoNumbers)
subtractNumbers.addEventListener('click', subtractTwoNumbers)
multiplyNumbers.addEventListener('click', multiplyTwoNumbers)
divideNumbers.addEventListener('click', divideTwoNumbers)
calculateNumbers.addEventListener('click', calculateSomeNumbers)

// Functions
alert('Write you name and favourite number in next fields')
let name = prompt('Write your name here...')
let favNumber = parseInt(prompt('Write your favourite number here...'))
if (!name || name.trim() === "") {
    alert("page reloaded... Please enter a valid name")
    window.location.reload()
} else if (isNaN(favNumber)) {
    alert('page reloaded... Please enter a valid Number')
    window.location.reload()

}
// Alert Name Function
function nameAlert() {
    outputContainer.innerText = name
    statementContainer.innerText = 'alert(`Name of user is ${name} `)'
    alert(`Name of user is ${name} `)
}

// Alert Number Function
function numberAlert() {
    outputContainer.innerText = favNumber
    statementContainer.innerText = 'alert(`Favourite number of user is ${favNumber}`)'
    alert(`Favourite number of user is ${favNumber}`)
}

// Show variable names function
function showVariableNames() {
    outputContainer.innerText = ""
    statementContainer.innerText = ""
    statementContainer.innerText = `<ul>
                <li>Variable names cannot contain spaces.</li>
                <li>Variable names are case-sensitive.</li>
                <li>Variable names can only contain letters, numbers, underscores, or dollar signs.</li>
                <li>Variable names must begin with a letter, an underscore (_) or a dollar sign ($).</li>
            </ul>`
    outputContainer.innerHTML = `<ul>
                <li>Variable names cannot contain spaces.</li>
                <li>Variable names are case-sensitive.</li>
                <li>Variable names can only contain letters, numbers, underscores, or dollar signs.</li>
                <li>Variable names must begin with a letter, an underscore (_) or a dollar sign ($).</li>
            </ul>`
}

// Show camel case rules function
function showCamelCaseRules() {
    outputBoxClear()
    statementBoxClear()
    statementContainer.innerText = `<h3>Basic Camel Case Capitalization Rules</h3>
            <ul>
                <li>The first letter is capitalized.</li>
                <li>One or more letters in that word are also capitalised.</li>
                <li>The word does not end on a capitalized letter: CamelCasE.</li>
                <li>No two capitalised letters shall follow directly each other: CamelCAse.</li>
                <li>No number in that word at any place: CamelCase1more.</li>
                <li>No dot(.)</li>
            </ul>`
    outputContainer.innerHTML = `<h3>Basic Camel Case Capitalization Rules</h3>
            <ul>
                <li>The first letter is capitalized.</li>
                <li>One or more letters in that word are also capitalised.</li>
                <li>The word does not end on a capitalized letter: CamelCasE.</li>
                <li>No two capitalised letters shall follow directly each other: CamelCAse.</li>
                <li>No number in that word at any place: CamelCase1more.</li>
                <li>No dot(.)</li>
            </ul>`
}
//  sum Two Numbers function 
function sumTwoNumbers() {
    statementBoxClear()
    outputBoxClear()
    let number1 = parseInt(prompt('Write first number'))
    let number2 = parseInt(prompt('Write second number'))
    let result = number1 + number2
    statementContainer.innerText = `let number1 = parseInt(prompt('Write first number'))
    let number2 = parseInt(prompt('Write second number'))
    let result = number1 + number2`
    outputContainer.innerText = result
}

// subtract Two Numbers function
function subtractTwoNumbers() {
    statementBoxClear()
    outputBoxClear()
    let number1 = parseInt(prompt('Write first number'))
    let number2 = parseInt(prompt('Write second number'))
    let result = number1 - number2
    statementContainer.innerText = `let number1 = parseInt(prompt('Write first number'))
    let number2 = parseInt(prompt('Write second number'))
    let result = number1 - number2`
    outputContainer.innerText = result
}

// multiply Two Numbers functions
function multiplyTwoNumbers() {
    statementBoxClear()
    outputBoxClear()
    let number1 = parseInt(prompt('Write first number'))
    let number2 = parseInt(prompt('Write second number'))
    let result = number1 * number2
    statementContainer.innerText = `let number1 = parseInt(prompt('Write first number'))
    let number2 = parseInt(prompt('Write second number'))
    let result = number1 * number2`
    outputContainer.innerText = result
}

// divide Two Numbers function
function divideTwoNumbers() {
    statementBoxClear()
    outputBoxClear()
    let number1 = parseInt(prompt('Write first number'))
    let number2 = parseInt(prompt('Write second number'))
    let result = number1 / number2
    statementContainer.innerText = `let number1 = parseInt(prompt('Write first number'))
    let number2 = parseInt(prompt('Write second number'))
    let result = number1 / number2`
    outputContainer.innerText = result
}

// calculate Some Numbers function
function calculateSomeNumbers() {
    let number1 = parseInt(prompt('Write first number'))
    let number2 = parseInt(prompt('Write second number'))
    let number3 = parseInt(prompt('Write Third number'))
    let number4 = parseInt(prompt('Write Fourth number'))
    let result = number1 * number2 + number3 - number4
    statementContainer.innerText = `let number1 = parseInt(prompt('Write first number'))
    let number2 = parseInt(prompt('Write second number')) 
    let number3 = parseInt(prompt('Write Third number')) 
    let number4 = parseInt(prompt('Write Fourth number')) 
    let result = number1 * number2 + number3 - number4`
    outputContainer.innerText = result
}

// statement Box Clear function
function statementBoxClear() {
    statementContainer.innerText = ""
}

// output box clear function
function outputBoxClear() {
    outputContainer.innerText = ""
}