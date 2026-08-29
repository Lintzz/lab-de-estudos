const numeros = [1, 2, 3, 4, 5];
const strings = ["a", "b", "c"];

// .map(função)
// PARA QUE SERVE: Transforma TODOS os itens. O array novo tem o MESMO tamanho.
// ONDE USOU: Elevar ao quadrado, inverter sinais, duplicar caracteres.
const aoQuadrado = numeros.map((num) => num ** 2);
// Resultado: [1, 4, 9, 16, 25]

// .filter(função)
// PARA QUE SERVE: Cria um novo array só com quem passa no teste (true). Tamanho pode diminuir.
// ONDE USOU: Pegar índices pares, contar ocorrências de letra.
const apenasPares = numeros.filter((n) => n % 2 === 0);
// Resultado: [2, 4]

// .reduce(função, valorInicial)
// PARA QUE SERVE: Transforma o array inteiro em um ÚNICO valor (soma, média, objeto).
// ONDE USOU: Somar todos os números da lista.
const somaTotal = numeros.reduce((acumulador, atual) => acumulador + atual, 0);
// Resultado: 15

// .find(função)
// PARA QUE SERVE: Retorna o PRIMEIRO item que satisfaz a condição. Se não achar, undefined.
// ONDE USOU: Achar o primeiro número não consecutivo.
const maiorQueTres = numeros.find((n) => n > 3);
// Resultado: 4 (ele para no primeiro que encontra)

// .includes(valor)
// PARA QUE SERVE: Verifica se um valor exato existe no array (True/False).
// ONDE USOU: Checar se 'x' está no array.
const temDois = numeros.includes(2);
// Resultado: true

// .some(função)
// PARA QUE SERVE: Verifica se PELO MENOS UM item cumpre a regra (True/False).
// ONDE USOU: Alternativa ao includes para regras mais complexas.
const temNegativo = numeros.some((n) => n < 0);
// Resultado: false

// .forEach(função)
// PARA QUE SERVE: Executa uma ação para cada item, mas NÃO retorna nada.
// ONDE USOU: Somar valores alterando uma variável externa.
let somaExterna = 0;
numeros.forEach((n) => (somaExterna += n));
// somaExterna agora é 15

// .sort(função)
// PARA QUE SERVE: Ordena o array. CUIDADO: Sem função, ordena como texto!
// ONDE USOU: Colocar números em ordem crescente.
const desordenado = [10, 2, 5];
const ordenado = desordenado.sort((a, b) => a - b);
// Resultado: [2, 5, 10] (O 'a - b' garante ordem numérica)

// .slice(início, fim)
// PARA QUE SERVE: Cria uma cópia de uma "fatia" do array sem estragar o original.
// ONDE USOU: Remover o primeiro e o último item (slice(1, -1)).
const meio = numeros.slice(1, -1);
// Resultado: [2, 3, 4] (Removeu o 1 e o 5)

// .push(item)
// PARA QUE SERVE: Adiciona no final do array.
// ONDE USOU: Preencher arrays manualmente dentro de loops 'for'.
const listaVazia = [];
listaVazia.push("Item 1"); // ['Item 1']

// .reverse()
// PARA QUE SERVE: Inverte a ordem (o primeiro vira o último).
// ONDE USOU: Inverter a string transformada em array.
const invertido = [...numeros].reverse();
// Resultado: [5, 4, 3, 2, 1]

// Array.from()
// PARA QUE SERVE: Cria arrays dinamicamente.
// ONDE USOU: Criar sequência numérica sem usar loop 'for'.
const sequencia = Array.from({ length: 3 }, (_, i) => i + 1);
// Resultado: [1, 2, 3]

// ============================================================================
// 2. MÉTODOS DE STRING (TEXTO)
// ============================================================================

const texto = "Hello";

// .split(separador)
// PARA QUE SERVE: Corta a string e vira ARRAY.
// ONDE USOU: Separar letra por letra para poder manipular.
const letras = texto.split("");
// Resultado: ['H', 'e', 'l', 'l', 'o']

// .join(separador)
// PARA QUE SERVE: Junta um Array e vira STRING.
// ONDE USOU: Juntar o array de volta em texto.
const textoDeVolta = letras.join("-");
// Resultado: "H-e-l-l-o"

// O COMBO CLÁSSICO (String -> Array -> String)
// Usado para inverter texto ou trocar caracteres:
const reverso = texto.split("").reverse().join("");
// Resultado: "olleH"

// ============================================================================
// 3. MATH (MATEMÁTICA) E CONVERSÃO
// ============================================================================

// Math.floor() -> CHÃO (Arredonda para baixo)
// ONDE USOU: Calcular litros de água (0.5 * tempo).
console.log(Math.floor(4.9)); // 4

// Math.ceil() -> TETO (Arredonda para cima)
// ONDE USOU: Calcular século ou trimestre.
console.log(Math.ceil(4.1)); // 5

// Math.trunc() -> TRUNCA (Corta a vírgula, ignora o resto)
// ONDE USOU: Velocidade da barata.
console.log(Math.trunc(12.999)); // 12

// Math.max() e Math.min() -> Extremos
// ONDE USOU: Achar maior e menor nota (com spread operator ...).
const notas = [10, 5, 8];
console.log(Math.max(...notas)); // 10

// Conversão de Tipos
// ONDE USOU: Transformar string "10" em numero 10.
console.log(Number("10")); // 10
console.log(parseInt("10.5")); // 10 (converte para inteiro)
console.log(true.toString()); // "true" (converte para texto)

// ============================================================================
// 4. OPERADORES ESPECIAIS
// ============================================================================

// % (Módulo / Resto da Divisão)
// ONDE USOU: Essencial para saber se é PAR ou ÍMPAR.
const ehPar = (num) => num % 2 === 0;

// ** (Exponenciação)
// ONDE USOU: Elevar ao quadrado.
const quadrado = 3 ** 2; // 9
