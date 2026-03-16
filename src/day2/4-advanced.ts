const codes = {
    'OK': 200,
    'Forbidden': 403,
    'Not Found': 404,
    'Server Error': 500,
} as const;

type CodeName = keyof typeof codes;



type Exclude<T, U> = T extends U ? never : T;

type ClentCodes = Exclude<CodeName, 'Server Error'>

type Omit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>;




// шаблонные литералы
type W = 'World'
type Test = `Hello ${W}`

// подстановки
type Bin = '1' | '0';
//
type Test2 = `${Bin}${Bin}${Bin}${Bin}`


// Пример. Используем отображение типов, шаблонные литералы и as

type Measures = {
    height: number;
    width: number;
}

type GettersSetters<T> = {
    [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
} & {
    [K in keyof T as `set${Capitalize<string & K>}`]: (value: T[K]) => void;
}

type Resizer = GettersSetters<Measures>;

type Copy<T> = {
    [K in keyof T]: T[K];
}
type TestB = Copy<Resizer>;






// satisfies

const palette = {
    red: [255, 0, 0, 56],
    green: "#00ff00",
    blu: [0, 0, 255]
};

const greenNormalized = palette.green.toUpperCase();

type Colors = "red" | "green" | "blue";
type RGB = [red: number, green: number, blue: number];


const palette2 = {
    red: [255, 0, 0],
    green: "#00ff00",
    blue: [0, 0, 255]
} satisfies Record<Colors, string | RGB>;

const greenNormalized2 = palette2.green.toUpperCase();



// infer

// type ReturnType<F> = F extends (a: T) => void // TODO




// type ReturnType<F> = F extends () => infer TResult ? TResult : never;
// type ReturnType<F> = F extends () => infer TResult ? TResult : never;

function test() {
    return 'sdfsdf';
}

type ReturnTest = ReturnType<typeof test>;




// "variadic tuple types"
type Shifted<T extends unknown[]> = T extends [any, ...infer Rest] ? Rest : never;
type RemovedString = Shifted<[string, number, boolean]>;


// Parameters, ReturnType, InstanceType
