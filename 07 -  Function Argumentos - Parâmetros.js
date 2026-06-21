/*


Funcões -> Podem receber argumentos ou paramentros



function sum (value, value2) {
    console.log(value + value2)
}

sum (20, 30) 
sum (230, 30) 
sum (20, 40) 

*/

// function sayMyname(name) {
// console.log(`o nome é: ${name}`) }
// sayMyname("Victoria")


function sayMyname(name = 'Jonathan') {
console.log(`o nome é: ${name}`) }
sayMyname()


function sum (value = 0, value2 = 1) {
    console.log(value + value2)
}

sum(10, 5)