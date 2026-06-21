/*

Função Void(vazias) -> não retorna nada

função return -> retorna um valor para quem chamou a função




function sum(value, value2){  // void
    console.log(value + value2)
}

function sub(value, value2){ // void
    console.log(value - value2)
}

sum(10, 30)


function sum(value, value2){  
  const result = value + value2
  return result
}

const myResult = sum(10, 20)
console.log("Resultado = " + myResult)
*/

const cart = [10, 244, 99, 2, 20, 33, 250]; //Calcula desconto, todos produtos acima de 30 tem 10% desconto

let finalValueDisc = 0;
let finalValue = 0

function calculateDiscount(price, discount) {
  const result = (price * discount) / 100;
  return result;
}


cart.forEach((value) => {
  if (value > 30) {
    const discount = calculateDiscount(value, 10);
    finalValueDisc = finalValueDisc + (value - discount);
  } else {
    finalValueDisc += value;
  }
});


cart.forEach((value) => {
     finalValue += value;
  }
);

const discount = finalValue - finalValueDisc

console.log(`O valor final foi de R$${finalValue.toFixed(2)}, porém você teve desconto e irá pagar R$${finalValueDisc.toFixed(2)}!
    Seu desconto foi de R$${discount.toFixed(2)}`);
