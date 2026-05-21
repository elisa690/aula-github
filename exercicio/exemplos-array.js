// lista de exemplos arrays 
// criando uma array
let frutas = ["morango","uva", "cereja"];

console.log (frutas); // Output:["maça", "banana" , "laranja"]

// criando array de numeros
let numeros = [1,2,3,4,5];

console.log (numeros); //output: [1,2,3,4,5]

//acessando elementos de array
let carros = ["fusca",  "gol" ,"pallio"];

console.log(carros[0]); // output: "fusca"
console.log(carros[1]); // output: "gol"

//alterando elementos do array
let cores = ["vermelho",  "verde",  "azul"];

cores[1] = "amarelo";
console.log(cores); // output ["vermelho", "amarelo", "azul"]

//descobrindo o tamanho de array
let animais = [cachorro, "gato", "coelho", "hamster" , "papagaio", "peixe", "tartaruga", "cobra", "leão", tigre];
console.log(animais.length); // output: 10

// adicionando elemetos no final de array com push()
let paises = ["brasil", "argentina","chile"];
paises.push("uruguai");
console.log(paises); // output: ["brasil", "argentina", "chile"];

//removendo o ultimo elemento de array com push()
let cidades = ["são paulo", "rio de janeiro", "belo horizonte"];
cidades.pop();
console.log(cidades); // output: ["são paulo", "rio de janeiro", "belo horizonte"];

//adicionando elementos ao inicio de array com unshift()
let coresprimarias = ["vermelho", " verde"];
console.log (coresprimarias); // output: ["azul", "vermelho", "verde"]

//removendo o primeiro elemento do array com shift()
let frutascitricas = ["limão", "laranja", "tangerina"];
frutascitricas.shift();
console.log(frutascitricas); // output: ["laramja", "tangerina"]

//mostando todos elementos do array  com for
let animaisDomesticos = ["cachorro", "gato", "hamster"];
for (let i = 0; i < animaisDomesticos.length; i++) {
    console.log(animaisDomesticos[i]);
}
// Output:
// cachorro
// gato
// hamster