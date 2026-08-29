const caixa = document.querySelector("#caixa");

let musicas = new Set(["musica 1", "musica boa", "musica 10"]);

musicas.add("musica muito legal");
musicas.add("musica 1");
musicas.add("musica 1");
musicas.add("musica 10");

musicas.delete("musica muito legal");
musicas.clear();

console.log(musicas);
console.log(musicas.size);

// musicas.forEach((el) => {
//   caixa.innerHTML += el + "<br/>";
// });

for (let m of musicas) {
  caixa.innerHTML += m + "<br/>";
}
