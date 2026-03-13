

let records: Record<string, number> = { a: 1, b: 2 }

let vector: Array<number> = [1,2,3,4];

let numbers: Set<number>;

let map: Map<string, number>;

map = new Map()
map.set('one', 1);



type StringOrNull = string | null;

type Direction = 'up' | 'down' | 'left' | 'right';

type Nullable<T> = T | null;

interface Arrow {
    color: Nullable<string>;
    directon: Nullable<Direction>;
}


// типичный кейс - использование вместо unknown

function doSomething<T>(item: T): T[] {
    const items = [];
    items.push(item);
    return items;
}

const result1 = doSomething(123);    // number[]
const result2 = doSomething('test'); // string[]
