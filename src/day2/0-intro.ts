
// TODO показать расширения для vs code

// см. https://marketplace.visualstudio.com/items?itemName=yoavbls.pretty-ts-errors


// api , модели (MVC, MVVM) , html






interface Todo {
    id: string;
    title: string
    description: string
}

interface Dao<T, K = string, R extends T = T>{
    create(req: R): T;
    read(id: K): T;
    update(item: T): T;
    delete(id: K): void;
}

interface TodoDao extends Dao<Todo> {
    create(req: Omit<Todo, 'id'>): Todo;
}



class Test implements TodoDao{
    create(req: Omit<Todo, "id">): Todo {
        throw new Error("Method not implemented.");
    }
    read(id: string): Todo {
        throw new Error("Method not implemented.");
    }
    update(item: Todo): Todo {
        throw new Error("Method not implemented.");
    }
    delete(id: string): void {
        throw new Error("Method not implemented.");
    }
}

