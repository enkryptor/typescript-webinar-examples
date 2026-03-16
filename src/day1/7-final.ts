
function meh(a: number, b: string) {
  return a + b;
}

function okay(s: string) {
  const message = "Message: " + s;
  console.log(message);
}

// okay({});

// strictNullChecks

interface Coords {
  lat: number;
  long: number;
}

interface User {
  name: string;
  isAdmin?: boolean;
  lastSeen?: Coords;
}

function check(v: boolean | undefined) {
  if (v) {}
}
function locate(coords: Coords | undefined) {
  if (coords) {
    // ...
  }
}

function processUser(user: User) {
    check(user.isAdmin)
    locate(user.lastSeen)
}

okay('test')