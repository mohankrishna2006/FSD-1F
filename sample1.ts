function add(x: number,y: number): number {
    return x+y;
}

function printPerson(person: {name: string, age: number }): void{
console.log(`${person.name} is ${person.age} years old`);
}

let greet = (name?: string): string=> {
    return `hello ${name || 'GUEST'}!`;
};


printPerson({name: "mohan",age: 19});
console.log(greet());
console.log(greet("mohan"));
