
// Выведение типов

let alive = true;

let answer = 42;

let greeting = "Hello";

// greeting = "asdfasdf"

let s = Symbol('s');

let big = 99999999999999999999999999n;

function avg(numbers: number[]) {
    return numbers.reduce((a, b) => a + b) / numbers.length;
}




// Сужение типов

function countWords(s: string | null): number {
    if (!s) {
        return 0;
    }

    return s.split(' ').length;
}

const message = "Hello";

function fn(a: number, b: string) {
    // return a === b;
}


// Неочевидные случаи

let users = [];
// console.log(users);
users.push('Петрович');
console.log(users);
users.push({ name: 'Петрович' }) // evolving types
console.log(users);


let obj = {}
// obj = 3435;
// obj = null;
// obj = "asdfa"




let value = null; // плохая практика
console.log(value);
value = 'Hello';
console.log(value);
value = 123;
console.log(value);




type Direction = 'right' | 'left';

function go(d: Direction) {}

const sides = Object.freeze({
    right: 'right',
    left: 'left'
});



go(sides.right)


