// enums

const Direction1 = {
    RIGHT: 1,
    LEFT: 2,
} as const

const Direction2 = {
    RIGHT: 1,
    LEFT: 2,
}

type Direction = 'right' | 'left';

function go(dir: Direction) {
    ///
}

const DirectionEnum: Record<Direction, Direction> = {
    right: "right",
    left: "right"
}

go(DirectionEnum.right);



const Color = {
  RED: 'red',
  GREEN: 'green',
  BLUE: 'blue',
} as const;

type Color = typeof Color[keyof typeof Color]; 











// namespaces

namespace Math {
    export function sqrt(n: number) {
        return n * n;
    }
}

Math.sqrt(2);










// decorators

const toJsonMixin = {
    toJson(): string {
        return JSON.stringify(this);
    },
};

function serializable() {
    return (constructor: Function) =>
    Object.assign(constructor.prototype, toJsonMixin);
}

@serializable()
class SomeObject {
    id = 1;
    title = "Hello";
}













function logExecutionTime<T>(
    target: T,
    propertyKey: string,
    descriptor: PropertyDescriptor,
) {
    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {
        const start = performance.now();
        const result = originalMethod.apply(this, args);
        const end = performance.now();
        const duration = (end - start).toFixed(2);

        console.log(`${propertyKey} executed in ${duration}ms`);
        return result;
    };

    return descriptor;
}

class ProcessorService {
    @logExecutionTime
    processData(data: any[]): any[] {
        const start = performance.now();
        while (performance.now() - start < 50) {} // типа что-то считаем
        return data.map((item) => ({ ...item, processed: true }));
    }
}

const service = new ProcessorService();
service.processData([{ id: 1 }]);

let el: HTMLElement;

// см. также https://www.typescriptlang.org/docs/handbook/decorators.html
