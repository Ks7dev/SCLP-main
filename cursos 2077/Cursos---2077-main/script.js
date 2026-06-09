const select = document.getElementById("cursoSelect");
const info = document.getElementById("cursoInfo");

const titulo = document.getElementById("titulo");
const descricao = document.getElementById("descricao");
const area = document.getElementById("area");
const modulos = document.getElementById("modulos");
const horasModulo = document.getElementById("horasModulo");
const horasTotal = document.getElementById("horasTotal");
const preco = document.getElementById("preco");
const imagem = document.getElementById("imagem");

// Preencher select
cursos.forEach(curso => {
  const option = document.createElement("option");
  option.value = curso.id;
  option.textContent = curso.nome;
  select.appendChild(option);
});

// Evento de seleção
select.addEventListener("change", () => {
  const cursoSelecionado = cursos.find(c => c.id == select.value);

  if (cursoSelecionado) {
    info.classList.remove("hidden");

    titulo.textContent = cursoSelecionado.nome;
    descricao.textContent = `Descrição: ${cursoSelecionado.descricao}`;
    area.textContent = `Área: ${cursoSelecionado.area}`;
    modulos.textContent = `Módulos: ${cursoSelecionado.modulos}`;
    horasModulo.textContent = `Horas por módulo: ${cursoSelecionado.horasModulo}`;
    horasTotal.textContent = `Carga total: ${cursoSelecionado.horasTotal}`;
    preco.textContent = `Preço: ${cursoSelecionado.preco}`;
    imagem.src = cursoSelecionado.imagem;
  } else {
    info.classList.add("hidden");
  }
});
