// интерфейс

interface Coords {
  lat: number;
  long: number;
}

const coords: Coords = { lat: 55, long: 37 };

// составные объекты

interface Team {
  created: Date;
  members: User[];
}

// расширение интерфейсов

interface Entity {
  id: number;
}

interface Serializable {
  toJson: () => string; // про методы чуть позже
}

interface Place extends Entity, Serializable {
  coords: Coords;
}

const place: Place = {
  coords: { lat: 55, long: 37 },
  id: 0,
  toJson: function (): string {
    return "";
  },
};

// необязательные поля:

interface User extends Entity {
  name: string;
  isAdmin?: boolean;
}

const user: User = { id: 1, name: "Петрович" };

// только чтение

interface LogRecord {
  readonly created: Date;
  message: string;
}

const record = { created: new Date(), message: "Наверное что-то случилось" };

record.message = "Или нет";
// record.date = new Date();

// расширенный синтаксис классов

// class Admin implements User {}

// модификаторы доступа

class Switcher {
  public getNext(): string {
    if (!this.states.length) {
      this.states = this.getStates();
    }

    const state = this.states[this.stateNum] ?? "";
    this.stateNum++;
    if (this.stateNum >= this.states.length) {
      this.stateNum = 0;
    }
    return state;
  }

  protected getStates(): string[] {
    return ["one", "two", "three"];
  }

  private states: string[] = [];

  private stateNum: number = 0;
}

// const s = new Switcher()
// s.getNext()

// реализация интерфейса с методами

class PointOfInterest implements Place {
  public coords: Coords;

  public id: number;

  constructor(coords: Coords, id: number) {
    this.coords = coords;
    this.id = id;
  }

  public toJson() {
    return JSON.stringify(this);
  }
}

// дополнительный синтаксис в конструкторе

class PointOfInterest_Short implements Place {
  constructor(
    public coords: Coords,
    public id: number,
  ) {}
  public toJson() {
    return JSON.stringify(this);
  }
}

// реализация внешнего интефейса

let numbers: Iterable<number>;

function* range(limit: number) {
  for (let i = 0; i < limit; i++) {
    yield i;
  }
}

numbers = range(10);

  for (const number of numbers) {
    console.log(number);
  }



// абстрактный класс

abstract class ItemsService {
  public get(q: string): string[] {
    return this.items.filter((x) => x.toLowerCase().includes(q.toLowerCase()));
  }

  protected abstract items: string[];
}

class StatesService extends ItemsService {
  protected items = ["open", "closed"];
}

// ноансы ---------------------------------------------

const service = new StatesService();
console.log(service instanceof ItemsService); // ?




const point = new PointOfInterest({ lat: 55, long: 37 }, 1);
// console.log(coords2 instanceof Place); // ?

let weirdObject: {}; // что это за тип?

// type vs. interface

type CoordsType = {
  lat: number;
  long: number;
};

// слияние интерфейсов

interface A {
  a: number;
}

interface A {
  b: number;
}

// поддержка миксинов

const toJsonMixin = {
  toJson(): string {
    return JSON.stringify(this);
  },
};

class SomeObject implements Entity {
  id = 1;
  title = "Hello";
}

Object.assign(SomeObject.prototype, toJsonMixin);

const someObject = new SomeObject();

// console.log(someObject.toJson());

// interface SomeObject {
//     toJson: () => string;
// }

// расширение глобальных классов

// String.prototype.capitalize = function() { return this[0] ? this[0].toUpperCase() + this.slice(1) : '' }
// const s = 'test'
// console.log(s.capitalize()); // 'Test'
