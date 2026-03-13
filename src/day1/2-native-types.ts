
// примитивы

const is: boolean = true;

const answer: number = 42;

const greeting: string = "Hello";

const s: symbol = Symbol('s');

const big: bigint = 99999999999999999999999999n;


// пустые значения

let value: null = null;

let value2: undefined = undefined;


// объекты

let dictionary: object = { 'one': 1, 'zero': 0 };

let coords: { lat: number, long: number };

coords = { lat: 55, long: 37 };

// а так уже не работает:
// coords = {}
// coords.lat = 55
// coords.long = 37

// Массивы и кортежи

let words: string[] = ['one', 'two', 'three'];

let coordinates: [number, number] = [55, 37];


// встроенные классы

let today: Date = new Date();


// именованные типы

type Coords = { lat: number; long: number };

const typedCoords: Coords = { lat: 55, long: 37 };


// функции

function avg(numbers: number[]): number {
    return numbers.reduce((a, b) => a + b) / numbers.length;
}

function logAvg(numbers: number[]): void {
    const result = avg(numbers);
    console.log(result);
}

let sqrt1: Function;

sqrt1 = (a: number) => a * a;

let sqrt2: (x: number) => number = (a: number) => a * a;


// промисы

let p: Promise<boolean> = Promise.resolve(true);

let awaitable: () => Promise<boolean>;

awaitable = async function () {
    return false
}
