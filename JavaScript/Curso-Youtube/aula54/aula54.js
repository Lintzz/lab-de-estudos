const caixa = document.querySelector("#caixa");

let mapa = new Map();

mapa.set("a", "b");
mapa.set(10, "a");
mapa.set(1, 83);
mapa.set("abc", 43);

mapa.delete("abc");

console.log(mapa);

let pes = 5;
let res = "";
if (mapa.has(pes)) {
  res = "a chave existe na colecao com o valor: " + mapa.get(pes);
} else {
  res = "a chave nao exite";
}
res += "<br/> o tamanho da colecao é " + mapa.size;
caixa.innerHTML = res;

mapa.forEach((el) => {
  console.log(el);
});
