const _ = require('underscore');

let stack = [];

// Returnerar true om stacken är tom, annars false
exports.isEmpty = function () {
    return stack.length === 0;
};

// Lägger elementet övest i stacken
exports.push = function (x) {
    stack.push(x);
};

// Tar bort det översta elementet
exports.pop = function () {
    return stack.pop();
}

// Returnerar det översta elementet
exports.peek = function () {
    return _.last(stack);
}