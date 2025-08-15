type Pizza = {
  name: string;
  age: number;
  height: number;
  properties: string[];
};

const personal1: Pizza = {
  name: "david",
  age: 34,
  height: 23,
  properties: ["car", "house", "airplane", "cows"],
};

const personal2: Pizza = {
  name: "kalisa",
  age: 14,
  height: 233,
  properties: ["car", "house", "airplane", "cows"],
};

console.log(personal1);
console.log(personal2);

function sayHello(name: string): string {
  if (!name || name.trim().length === 0) {
    throw new Error("Invalid name: must be a non-empty string");
  }

  const cleanedName = name.trim();

  return `Hello, ${cleanedName}`;
}

console.log(sayHello("david")); 

