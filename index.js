"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readline_sync_1 = require("readline-sync");
function main() {
    var first = (0, readline_sync_1.question)("Enter first number : \n");
    var res1 = isNumber(first);
    if (!res1) {
        console.log('please enter a number');
        return;
    }
    var operator = (0, readline_sync_1.question)("Enter Operator \n");
    var second = (0, readline_sync_1.question)("Enter first number : \n");
    var result;
    switch (operator) {
        case '+':
            result = Number(first) + Number(second);
            break;
        case '-':
            result = Number(first) - Number(second);
            break;
        case '*':
            result = Number(first) * Number(second);
            break;
        case '%':
            result = Number(first) % Number(second);
            break;
        default: result = 'Invalid operator or Operation';
    }
    console.log(result);
}
function isNumber(str) {
    var maybeNum = parseInt(str);
    var isNum = !isNaN(maybeNum);
    return isNum;
}
main();
