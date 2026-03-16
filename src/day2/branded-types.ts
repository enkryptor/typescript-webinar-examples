


// branded types

type Guid = string & {
    __type: 'Guid'
}

type Int = number & {
    __type: 'Int'
}


const type = Symbol('type')

export type Brand<T, K> = T & {
    [type]: K
}

type Guid2 = Brand<string, 'Guid'>




function isGuid(s: string): s is Guid {
    // тут делаем любые проверки, которые нужно
    return s.length === 20;
}


function remove(id: Guid) {

}

const s = 'asdfasd'

if (isGuid(s)) {
    // 
    remove(s)
}

function createGuid(): Guid {
    const s = "sdfsd"
    return s as Guid
}


const g = createGuid();
remove(g)

