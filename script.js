const estado = {
    termo: "",                
    expandidos: new Set(),    
    favoritos: new Set()     
};

const grade = document.querySelector("#catalogo .grade-filmes");

function criarInterfaceBusca() {
    const barra = document.createElement("div");
    barra.className = "barra-busca";

    const form = document.createElement("form");
    form.id = "form-busca";
    form.className = "form-busca";
    form.setAttribute("role", "search");

    const rotulo = document.createElement("label");
    rotulo.htmlFor = "campo-busca";
    rotulo.textContent = "Buscar filme";

    const linha = document.createElement("div");
    linha.className = "linha-busca";

    const campo = document.createElement("input");
    campo.type = "search";
    campo.id = "campo-busca";
    campo.name = "busca";
    campo.placeholder = "Ex.: Matilda, comédia, ação";
    campo.autocomplete = "off";

    const btnBuscar = document.createElement("button");
    btnBuscar.type = "submit";
    btnBuscar.className = "btn btn-primary";
    btnBuscar.textContent = "Buscar";

    const limpar = document.createElement("button");
    limpar.type = "button";
    limpar.id = "btn-limpar";
    limpar.className = "btn btn-secundario";
    limpar.hidden = true;
    limpar.textContent = "Limpar busca";

    const contador = document.createElement("p");
    contador.id = "contador-favoritos";
    contador.className = "contador-favoritos";
    contador.setAttribute("aria-live", "polite");
    contador.textContent = "0 favoritos";

    const status = document.createElement("p");
    status.id = "status-busca";
    status.className = "status-busca";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");

    linha.append(campo, btnBuscar, limpar);
    form.append(rotulo, linha);
    barra.append(form, contador);
    grade.before(barra, status);

    return { form, campo, limpar, contador, status };
}

const ui = criarInterfaceBusca();
const formBusca = ui.form;
const campoBusca = ui.campo;
const btnLimpar = ui.limpar;
const statusBusca = ui.status;
const contadorFavoritos = ui.contador;

function normalizar(texto) {
    return texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

function filtrarFilmes(termo) {
    const busca = normalizar(termo);
    if (busca === "") {
        return filmes;
    }
    return filmes.filter(function (filme) {
        const texto = normalizar(filme.titulo + " " + filme.categorias.join(" "));
        return texto.includes(busca);
    });
}

function criarCard(filme) {
    const aberto = estado.expandidos.has(filme.id);
    const favorito = estado.favoritos.has(filme.id);

    const card = document.createElement("article");
    card.className = "card" + (filme.destaque ? " card-featured" : "");
    card.dataset.id = filme.id;

    if (filme.destaque) {
        const selo = document.createElement("span");
        selo.className = "badge-featured";
        selo.textContent = "Destaque";
        card.appendChild(selo);
    }

    const img = document.createElement("img");
    img.className = "card-img";
    img.src = filme.imagem;
    img.alt = filme.titulo;
    img.loading = "lazy";
    card.appendChild(img);

    const corpo = document.createElement("div");
    corpo.className = "card-body";

    const titulo = document.createElement("h3");
    titulo.textContent = filme.titulo;

    const tags = document.createElement("ul");
    tags.className = "tags";
    filme.categorias.forEach(function (nome) {
        const tag = document.createElement("li");
        tag.className = "indicador";
        tag.textContent = nome;
        tags.appendChild(tag);
    });

    const sinopse = document.createElement("p");
    sinopse.className = "sinopse" + (aberto ? " aberta" : "");
    sinopse.id = "sinopse-" + filme.id;
    sinopse.textContent = filme.sinopse;

    const acoes = document.createElement("div");
    acoes.className = "card-actions acoes-card";

    const btnDetalhes = document.createElement("button");
    btnDetalhes.type = "button";
    btnDetalhes.className = "btn btn-primary btn-detalhes";
    btnDetalhes.dataset.acao = "detalhes";
    btnDetalhes.setAttribute("aria-expanded", String(aberto));
    btnDetalhes.setAttribute("aria-controls", sinopse.id);
    btnDetalhes.textContent = aberto ? "Ver menos" : "Ver detalhes";

    const btnFavorito = document.createElement("button");
    btnFavorito.type = "button";
    btnFavorito.className = "btn btn-favorito" + (favorito ? " ativo" : "");
    btnFavorito.dataset.acao = "favoritar";
    btnFavorito.setAttribute("aria-pressed", String(favorito));
    btnFavorito.textContent = favorito ? "★ Favorito" : "☆ Favoritar";

    acoes.append(btnDetalhes, btnFavorito);
    corpo.append(titulo, tags, sinopse, acoes);
    card.appendChild(corpo);
    return card;
}

function renderizar() {
    const resultado = filtrarFilmes(estado.termo);

    grade.replaceChildren();

    if (resultado.length === 0) {
        grade.appendChild(criarMensagemVazia());
    } else {
        resultado.forEach(function (filme) {
            grade.appendChild(criarCard(filme));
        });
    }

    atualizarStatus(resultado.length);
    atualizarContadorFavoritos();
    btnLimpar.hidden = estado.termo === "";
}

function criarMensagemVazia() {
    const caixa = document.createElement("div");
    caixa.className = "sem-resultados";

    const texto = document.createElement("p");
    texto.textContent = "Nenhum filme encontrado para “" + estado.termo + "”.";

    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "btn btn-primary";
    botao.dataset.acao = "restaurar";
    botao.textContent = "Mostrar todos os filmes";

    caixa.append(texto, botao);
    return caixa;
}

function atualizarStatus(quantidade) {
    if (estado.termo === "") {
        statusBusca.textContent = "Mostrando todos os " + filmes.length + " filmes.";
    } else if (quantidade === 0) {
        statusBusca.textContent = "Nenhum resultado para “" + estado.termo + "”.";
    } else {
        const palavra = quantidade === 1 ? "resultado" : "resultados";
        statusBusca.textContent = quantidade + " " + palavra + " para “" + estado.termo + "”.";
    }
    statusBusca.classList.remove("erro");
}

function atualizarContadorFavoritos() {
    const total = estado.favoritos.size;
    contadorFavoritos.textContent = total === 1 ? "1 favorito" : total + " favoritos";
}
function buscar(texto) {
    const termo = texto.trim();

    if (termo === "") {
        statusBusca.textContent = "Digite um título ou categoria para pesquisar.";
        statusBusca.classList.add("erro");
        campoBusca.focus();
        return;
    }

    estado.termo = termo;
    renderizar();
}

function restaurarLista() {
    estado.termo = "";
    campoBusca.value = "";
    renderizar();
    campoBusca.focus();
}

function alternarNoConjunto(conjunto, id) {
    if (conjunto.has(id)) {
        conjunto.delete(id);
    } else {
        conjunto.add(id);
    }
}

function atualizarCard(id) {
    const filme = filmes.find(function (f) { return f.id === id; });
    const antigo = grade.querySelector('[data-id="' + id + '"]');
    const novo = criarCard(filme);
    antigo.replaceWith(novo);
    return novo;
}

formBusca.addEventListener("submit", function (evento) {
    evento.preventDefault(); 
    buscar(campoBusca.value);
});

btnLimpar.addEventListener("click", restaurarLista);

grade.addEventListener("click", function (evento) {
    const botao = evento.target.closest("button[data-acao]");
    if (!botao) {
        return;
    }

    const acao = botao.dataset.acao;

    if (acao === "restaurar") {
        restaurarLista();
        return;
    }

    const card = botao.closest(".card");
    const id = Number(card.dataset.id);

    if (acao === "detalhes") {
        alternarNoConjunto(estado.expandidos, id);
        atualizarCard(id).querySelector('[data-acao="detalhes"]').focus();
    } else if (acao === "favoritar") {
        alternarNoConjunto(estado.favoritos, id);
        atualizarCard(id).querySelector('[data-acao="favoritar"]').focus();
        atualizarContadorFavoritos();
    }
});

renderizar();
