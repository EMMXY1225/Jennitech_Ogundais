const readline = require('readline');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

console.log("Calculator supports:");
console.log("- Arithmetic: + - * / %");
console.log("- Comparison: > < >= <= == !=");
console.log("- Logical: && || !");
console.log("----------------------------------");

rl.question("Enter first value (true, false, or number): ", (val1) => {
  rl.question("Enter operator: ", (op) => {
    if (op === '!') {
      const result = !(val1 === 'true');
      console.log("Result:", result);
      rl.close();
    } else {
      rl.question("Enter second value: ", (val2) => {
        let a = isNaN(val1) ? (val1 === 'true') : parseFloat(val1);
        let b = isNaN(val2) ? (val2 === 'true') : parseFloat(val2);
        let result;

        switch (op) {
          case '+': result = a + b; break;
          case '-': result = a - b; break;
          case '*': result = a * b; break;
          case '/': result = b !== 0 ? a / b : "Cannot divide by zero"; break;
          case '%': result = a % b; break;
          case '==': result = a == b; break;
          case '!=': result = a != b; break;
          case '>': result = a > b; break;
          case '<': result = a < b; break;
          case '>=': result = a >= b; break;
          case '<=': result = a <= b; break;
          case '&&': result = a && b; break;
          case '||': result = a || b; break;
          default: result = 'Invalid operator';
        }

        console.log("Result:", result);
        rl.close();
      });
    }
  });
});

