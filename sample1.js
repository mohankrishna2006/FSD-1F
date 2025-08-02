function add(x, y) {
    return x + y;
}
function printPerson(person) {
    console.log("".concat(person.name, " is ").concat(person.age, " years old"));
}
var greet = function (name) {
    return "hello ".concat(name || 'GUEST', "!");
};
printPerson({ name: "mohan", age: 19 });
console.log(greet());
console.log(greet("mohan"));
