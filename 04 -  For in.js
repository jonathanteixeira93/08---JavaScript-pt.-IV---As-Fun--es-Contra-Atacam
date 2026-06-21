/*



Estrutura de Repetição

FOR IN

users.name = Jonathan
users['name'] = Jonathan

*/

const users = {name:'Jonathan', age:33, street:'Av. JFG'}; 

for (const key in users) {
console.log(`${key} : ${users[key]}`)
    
}