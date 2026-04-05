const botoes = document.querySelectorAll(".botao");
const abas = document.querySelectorAll(".aba");
const tempoElemento = document.getElementById("tempo");

let tempos = {
  cursos: 0,
  projetos: 0,
  portfolio: 0,
  curriculo: 0
};

let abaAtual = "cursos";

setInterval(() => {
  tempos[abaAtual]++;
  tempoElemento.textContent = `Tempo: ${tempos[abaAtual]}s`;
}, 1000);

botoes.forEach(botao => {
  botao.addEventListener("click", () => {

    botoes.forEach(b => b.classList.remove("ativo"));
    abas.forEach(a => a.classList.remove("ativo"));

    botao.classList.add("ativo");

    const abaId = botao.dataset.aba;
    document.getElementById(abaId).classList.add("ativo");

    abaAtual = abaId;
    tempoElemento.textContent = `Tempo: ${tempos[abaAtual]}s`;
  });
});