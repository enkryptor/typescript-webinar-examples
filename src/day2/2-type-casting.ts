
// неявное

const value1 = 'hello';

const value2 = null;

const value3 = { a: 1, b: 2 } as const;



interface A { a: number, b: number }

interface B { a: number, b: number }




function fn1(s: string) {
    console.log(s)
}
function fn2(s: string | null) {
    console.log(s)
}
function fn3(s: A) {
    console.log(s)
}

const b: B = { a: 123, b: 34}

fn1(value1);
fn2(value2);

fn3(b);





// явное



let s: 'right' | 'left';

s = 'right';






const data = '{ count: 1, currency: "$" }';

interface Money {
    count: number,
    currency: '$' | 'Руб'
}

function getObject(json: string) {
    const data = JSON.parse(json);
    return data as Money;
}

const test = getObject(data);



interface B {
    b: number;
}

const test2 = (test as unknown) as B;
// any и unknown можно приводить к чему угодно


function error() {
    try {
        const obj = getObject('abcd');
        return obj;
    } catch (error) {
        if (error instanceof Error) { // type guard
            console.error(error.message);
            return null;
        }
    }
}

let obj = { message: 'hello' }

function getMessage(data: object): string {
    if ('message' in data) {
        if (typeof data.message === 'string') {
            return data.message;
        }
    }
    return '';
}

getMessage(obj)

getMessage({})

// getMessage(123)


function isNumber(value: unknown): value is number {
    return typeof value === 'number';
}

let testValue = 123 as unknown;

if (isNumber(testValue)) {
    2 / testValue
}

// см. tagged unions


type Loading = {
    state: 'loading';
}

type Success<T> = {
    state: 'success';
    data: T;
}

type Error = {
    state: 'error';
    error: string;
}

type Response<T> = Success<T> | Error | Loading;

function isSuccess<T>(res: Response<T>): res is Success<T> {
    return res.state === 'success'
}

const stringResponse: Response<string> = { state: 'success', data: ' asdfas' };

isSuccess<string>(stringResponse)



function getData<T>(response: Response<T>): T | null {
    if (isSuccess(response)) {
        return response.data;
    } else if (response.state === 'loading') {
        return null;
    }
    
    throw new Error(response.error);
}
