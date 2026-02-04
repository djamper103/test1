function gcd(a: number, b:number): number {
  if (b === 0) {
    return a;
  }
  return gcd(b, a % b);
}

console.log(gcd(4, 4));


function parameter(n:number) {
    let arrayInput = n.toString().split("").map(Number)
    // let sumNumbers = arrayInput.map()
    console.log(arrayInput);
}

parameter(1234)