let Name: string = "awd";
let Age: number = 23;
let isActive: boolean = true;


const myFunction = (value: string): string => {
    return "Awd";
}

function greet(user: string): string {
  return `Hello, ${user}!`;
}

let numbers: number[] = [1, 2, 3];

type User = {
  id: number;
  name: string;
};

const user: User = { id: 1, name: "Bob" };

type worker = {
    type : string,
    age: number
}

const a = (value: worker): string => {
    return "Awd";
}