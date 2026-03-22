// Store history
const history = [];
// Add to history
function save(num1, operator, num2, result) {
    history.push({ num1, operator, num2, result });
}
// Maths functions
function add(x, y) {
    const result = x + y;
    save(x, "+",y , result);
    return result;
}
function subtract(x, y) {
    const result = x - y;
    save(x, "-", y, result);
    return result;
}
function multiply(x, y) {
    const result = x * y;
    save(x, "*",y , result);
    return result;
}
function divide(x, y) {
    if (y === 0) return "Cannot divide by zero";
    const result = x / y;
    save(x, "/", y, result);
    return result;
}
// Display history
function showHistory() {
    if (history.length === 0) {
        console.log("No calculations yet.");
        return;
    }
    history.forEach(h => {
        console.log(`${h.num1} ${h.operator} ${h.num2} = ${h.result}`);
    });
}
// Test
add(12, 12);
add(2, 1);
subtract(6, 2);
multiply(5, 4);
divide(14, 2);
multiply (5, 2)
showHistory();
showHistory(); 
