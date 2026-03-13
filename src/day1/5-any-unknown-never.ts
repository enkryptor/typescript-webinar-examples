
// never - пустое множество

type StringAndNull = string & null;

const p = Promise.reject();

function alwaysThrow(): never {
    throw new Error();
}


// any - объединение всех множеств. Не используйте его!

function doSomethingWeird(item: any) {
    console.log(item.hiddenMessage);
    item.explode();
    return item + item;
}

let variable: any;
variable = 1;
variable = true;
variable = { a: 1 };

function sqrt(n: number) {
    return n*n;
}

sqrt(variable);


// unknown - неизвестное значение

function capitalize(value: string) {
    try {
        return value[0]?.toUpperCase() + value.slice(1);
    } catch (error) {
        console.warn(error)
        return '';
    }
}

function doSomething(item: unknown): unknown[] {
    const items = [];
    items.push(item);
    return items;
}

let unknownVariable: unknown = 1;

doSomething(unknownVariable);

// sqrt(unknownVariable);


// тип "любой объект"

let records: object = { a: 1, b: 2 }

records = { c: 3 }

// records = null

// console.log(records['c'])


