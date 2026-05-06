const _ = require('underscore');

let stack = [];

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