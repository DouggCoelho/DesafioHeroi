const nomeHeroi = "Artemis";
const xpHeroi = 7500;
let nivelHeroi = "";

const faixasDeNivel = [
  { limite: 1000, nivel: "Ferro" },
  { limite: 2000, nivel: "Bronze" },
  { limite: 5000, nivel: "Prata" },
  { limite: 7000, nivel: "Ouro" },
  { limite: 8000, nivel: "Platina" },
  { limite: 9000, nivel: "Ascendente" },
  { limite: 10000, nivel: "Imortal" },
];

for (let indice = 0; indice < faixasDeNivel.length; indice++) {
  if (xpHeroi <= faixasDeNivel[indice].limite) {
    nivelHeroi = faixasDeNivel[indice].nivel;
    break;
  }
}

if (xpHeroi >= 10001) {
  nivelHeroi = "Radiante";
}

console.log(`O Herói de nome ${nomeHeroi} está no nível de ${nivelHeroi}`);

