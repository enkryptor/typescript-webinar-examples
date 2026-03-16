

// Mapped types

const codes = {
    'OK': 201,
    'Forbidden': 403,
    'Not Found': 404,
    'Server Error': 500,
} as const;

type CodeName = keyof typeof codes;

function getStatus(codeName: CodeName): number {
    return codes[codeName];
}



type CodeNameExplicit = 'OK' | 'Forbidden' | 'Not Found' | 'Server Error';

type Codes = Record<CodeNameExplicit, number>;

const codes2: Codes = {
    'OK': 200,
    'Forbidden': 403,
    'Not Found': 404,
    'Server Error': 500,
};



// type Readonly<T> = {
//     readonly [key in keyof T]: T[key]
// }

type CodesReadonly = Readonly<Codes>

type CodesOptional = {
    [key in keyof Codes]?: Codes[key]
}


type CodesRequired = {
    [key in keyof CodesOptional]-?: CodesOptional[key]
}


// https://github.com/type-challenges/type-challenges/blob/main/questions/00007-easy-readonly/README.md

// type CodesReadonly

// type CodesOptional





// Generics

// const type parameters:
const myFunc = <const T>(input: T): T => {
    return input
}

let testResult = myFunc('test');

// по умолчанию



// полезный прием - раскрываем поля типа
interface A {
    a: 1;
}
interface B extends A {
    b: 1;
}
type Copy<T> = {
    [K in keyof T]: T[K];
}
type TestB = Copy<B>;


// Partial, Required, Readonly

// PATCH



// extends:

interface HasId {
  id: number;
}

interface User extends HasId {
    name: string;
}

function filterById<T extends HasId>(items: T[], id: number): T | null {
  return items.find(item => item.id === id) ?? null;
}

const users: User[] = [];

filterById(users, 1)?.name

// TODO get user?


// другой сценарий применения extends
type Pick<Type, Key extends keyof Type> = {
    [FieldName in Key]: Type[FieldName];
};

type CodesType = typeof codes;

type CodesTypePicked = Pick<CodesType, 'OK' | 'Forbidden'>





// Conditional types

type T = Exclude<keyof CodesType, 'OK'>

type CodesClient = Omit<CodesType, 'Server Error'>;


// синтаксис:    X extends Y ? A : B

