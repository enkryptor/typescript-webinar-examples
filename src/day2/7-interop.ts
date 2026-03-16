
// "лишние" файлы в dist


// сокращенные импорты:

import { message } from '@imports/consts';
// импортированное имя
console.log(message)





// библиотечные типы
const buf = new ArrayBuffer(1000);
// тип Ноды
const nodeBuf = Buffer.alloc(1000);

// см. https://github.com/DefinitelyTyped/DefinitelyTyped


import fs from 'node:fs';
fs.writeFile('test.txt', 'hello', err => {
  if (err) {
    console.error(err);
  }
});




let a = 'asdfas';

// временные костыли

// @ts-ignore
a = "abc"


a = "abc"





function fn(str: string): number
function fn(num: number): number
function fn(a: string | number): number {
  if (typeof a === 'string') {
    return Number.parseFloat(a);
  }
  return a;
}

