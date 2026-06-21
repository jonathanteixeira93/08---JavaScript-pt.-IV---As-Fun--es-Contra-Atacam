/*

function padrão -> function(){}

arrow function -> () => {}

    não escrevemos function, não escrevemos return, não escrevemos chaves

    o this é léxico, ou seja, ele tem o valor do local onde a função foi escrita
    Além disso usamos o sina"=>" para criá-la, o que lembra uma flecha, por isso o nome "arrow function" 

     */

    function sayMyName (name){
        return `Seu nome é ${name}`
    }

    const sayMyname2 = name => `Seu nome é ${name}`

    console.log(sayMyName('jonathan'))
    console.log(sayMyname2('Jow'))