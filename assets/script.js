//Revisão de Arrayz
//Exercício 1:

let np = 5; //número pedido
let totarray = [];
for (let index=1; index<=np; index+=1) {
    narray = prompt("Digite nomes para depois vê-los:");
    totarray.push(narray);
};
    alert(totarray);

//Exercício 2:
    np = 5;
    totarray = [];
    somarr = 0;
for (index=1; index<=np; index+=1) {
      narray = parseInt(prompt("Digite números para soma-los e ver o total:"));
      totarray.push(narray);
      somarr = (somarr + narray);
}
      console.log(`A soma total dos números do array é: ${somarr}`); //usei o ${} para testar essa forma...

//Exercício 3:
    np = 5;
    totarray = [];
    maiorn = 0;
for (index = 1; index<=np; index+=1) {
    narray = parseInt(prompt("Digite números para no fim ver o maior:"));
    totarray.push(narray);
    if (narray > maiorn) {
        maiorn = narray;
    };
};
    console.log("O maior número é: "+maiorn);

//Exercício 4:
    np = 5;
    totarray = [];
    console.log("Números Pares:");
for (index=1; index<=np; index+=1) {
    narray =  parseInt(prompt("Digite números para que depois apareça apenas os que são pares:"));
    totarray.push(narray);
    let pares = (narray % 2 == 0);
    if (pares) {
        console.log("Número par:"+narray);
    };
};

//Exercícios 5:
    np = 8;
    totaarray = [];
    console.log("Números que são maiores que 10:");
for (index=1; index<=np; index+=1) {
    narray = parseInt(prompt("Digite números e depois veja os que são maiores que 10:"));
    totarray.push(narray);
    let mqdez = (narray > 10);
    if (mqdez) {
        console.log("Número maior que dez: "+narray);
    };
};

//Exercícios 6:
    np = 4;
    totarray = [];
    let soma = 0;
    console.log("Média das notas:");
for (index=1; index<=np; index+=1) {
    narray = parseInt(prompt("Digite as notas e veja a média delas:"));
    totarray.push(narray);
    soma = soma + narray;
}
    let media = (soma / np);
    console.log("A média das notas é: "+media);

//Exercício 7:
//primeiro laço de repetição para formar a lista de 5 nomes 
    np = 5;
    totarray = [];
    console.log("Veja se o nome escolhido está na lista:");
for (index=1; index<=np; index+=1) {
    narray = prompt("Digite nomes para depois ver se eles estão na lista:");
    totarray.push(narray);
};
//segundo laço para vermos se o nome esta na lista
//eu usei includes, para ver se o valor tá incluso no array totarray
for (index=0; index<=4; index+=1) {
    nalist = prompt("Veja se um nome está na lista digitando exatamente o nome:");
    if (totarray.includes(nalist)) {
        console.log("Sim, esse nome consta na lista.");
    }
    else {console.log("Não, esse nome NÃO está na lista.");

    };
};

//Exercício 8:
//laço para armazenar
    np = 5;
    totarray = [];
    console.log("Veja os nomes digitados, na ordem inversa:");
for (let index=1; index<=np; index+=1) {
    narray = prompt("Digite números para armazena-los");
    totarray.push(narray);
};
    console.log("Números armazenados: "+totarray);
//laço para mostrar inversamente
for (index = totarray.length - 1; index >= 0; index-=1) {
    console.log("Números na ordem inversa: "+totarray[index]);
};

    

//Exercício 9:
    np = 5; 
    totarray = [];
    console.log("Veja os nomes digitados:");
for (let index=1; index<=np; index+=1) {
    narray = prompt("Digite nomes e depois veja-os");
    totarray.push(narray);
};
    console.log("Nomes: "+totarray);

//Exercício 10:
   np = 5; 
    totarray = [];
    console.log("Veja os nomes digitados no início:");
for (let index=1; index<=np; index+=1) {
    narray = prompt("Digite nomes e depois veja-os");
    totarray.unshift(narray);
};
console.log("Nomes colocados no início: "+totarray);

//Exercício 11:
//Primeira Parte
    console.log("Veja os nomes digitados:");
    nomespre = ["ronaldo", "sandro", "albert", "ronaldinho", "superman"];
    console.log("Nomes: "+nomespre);
//Segunda Parte - Array Atualizado
    nomespre.pop();
    console.log("");
    console.log("Nomes Atualizados: "+nomespre);
    console.log("Feito!");

//Exercício 12:
//Primeira Parte
    console.log("Veja os nomes digitados:");
    nomesfru = ["morango", "uva", "banana", "melancia", "abacate"];
    console.log("Nomes: "+nomesfru);
//Segunda Parte - Array Atualizado
    nomesfru.shift();
    console.log("");
    console.log("Nomes Atualizados: "+nomesfru);
    console.log("Feito!");

//Atividade 13:
    np = 3;
    totarray = [];
for (index = 1; index<=np; index+=1) {
    narray = prompt("Digite 3 nomes para entrar NO FINAL da array:");
    totarray.push(narray);
}
    console.log("Array: "+totarray);
    console.log("") // espaço

 for (index = 1; index<=np; index+=1) {
    narray = prompt("Digite 3 nomes para entrar NO INICIO da array:");
    totarray.unshift(narray);
}
    console.log("Array Atualizada: "+totarray);

    console.log("") // espaço

    totarray.shift();
    console.log("Array PRIMEIRO item removido: "+totarray);

    console.log("") //espaço

    totarray.pop();
    console.log("Array ULTIMO item removido - Final: "+totarray);
    console.log("Feito!");

