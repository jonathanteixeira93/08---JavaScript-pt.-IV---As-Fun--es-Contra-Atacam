/*




ForEach ->(item, index, array)



*/

const users = [
  { name: "Jonathan", age: 33, number: "(31)99864-8888" },
  { name: "Victoria", age: 25, number: "(31)99176-3816" },
  { name: "Levi", age: 4, number: "(31)99823-1234" },
  { name: "Asafe", age: 1, number: "(31)94545-2354" },
  { name: "Isabel", age: 0, number: "(31)9988-6488" },
];

users.forEach(function (item, i, array) {
  console.log(`${i+1}) Nome: ${item.name} / Idade: ${item.age} / Contato: ${item.number}`);
//  console.log(i);
//  console.log(array);
});
