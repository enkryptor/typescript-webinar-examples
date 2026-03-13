

// вспоминаем именованные типы

type Guid = string;

type Hello = 'hello'

type Empty = null;


// объединения типов

type Direction = 'up' | 'down';

type StringOrNull = string | null;


// пересечения типов

type A = { a: number }

type B = { b: number }

type AB = A & B;

const ab: AB = {
    a:1,
    b:2,
}


// Discriminated aka "Tagged" Unions

interface Apple {
    __type: 'apple';
    peel(): void;
}

interface Orange {
    __type: 'orange';
    peel(): void;
    wind(): void;
}

type Fruit = Apple | Orange;


function process(item: Fruit ) {
    item.peel();
    // item.wind()}
}


// Опционное поле или значение undefined?

interface Type1 {
    field?: number;
}
 
interface Type2 {
    field: number | undefined;
}
