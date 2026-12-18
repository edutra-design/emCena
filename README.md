Nome:
Em Cena

Integrantes:

Júlia Dutra Fernandes
Emilly Vitória Dutra Batista
Ana Cândida de Azevedo Santos
Sofia de Carvalho Beserra Matos

Tema e objetivo da interface:

Catálogo de filmes e séries, com o objetivo de ajudar o usuário a encontrar boas opções para assistir.

Funcionalidades implementadas:

Catálogo de filmes e séries: exibição em grade responsiva (3 colunas no desktop, 2 em tablets e 1 em celulares) com imagem, título, sinopse e destaque visual (card-featured com selo "projeto destaque" para Homem-Aranha: Um Novo Dia).

Navegação por páginas e categorias: barra de navegação fixa (sticky) com links para Início (index.html), Filmes (filmes.html), Série (serie.html) e menu suspenso (dropdown) de categorias direcionando para Terror (terror.html), Romance (romance.html), Comédia (comedia.html), Ação (acao.html) e Ficção científica (ficcao.html).

Base de dados centralizada (dados.js): estrutura em array de objetos JavaScript contendo id, titulo, imagem, categorias, sinopse e destaque para 11 filmes.

Estilização para busca, detalhes e favoritos (filmes.css): estilos prontos para barra de busca, mensagens de status/erro, contador de favoritos, tags de categoria, expansão de sinopse e estado vazio (sem resultados).

Acessibilidade básica: uso de HTML semântico (header, nav, main, section, article, footer), atributos alt nas imagens e indicador visual de foco (:focus-visible) para navegação por teclado.

Instruções para executar o projeto:

Baixe ou clone o repositório no seu computador.

Mantenha todos os arquivos (.html, .css e .js) na mesma pasta.

Abra o arquivo filmes.html (ou acao.html, comedia.html, ficcao.html) diretamente em qualquer navegador web moderno.

(Opcional) Para uma melhor experiência de desenvolvimento no VS Code, utilize a extensão Live Server e clique em "Go Live".

Descrição das contribuições individuais:

Sofia de Carvalho Beserra Matos: desenvolvimento do JavaScript (dados.js e script.js), estruturando a base de dados dos filmes e a lógica do catálogo.

Emilly Vitória Dutra Batista: gravação/edição do vídeo de apresentação e elaboração da documentação do projeto (README.md).

Ana Cândida de Azevedo Santos: construção da estrutura HTML das páginas do catálogo e categorias (filmes.html, acao.html, comedia.html, ficcao.html, entre outras).

Júlia Dutra Fernandes: estilização com CSS (filmes.css, acao.css, comedia.css, ficcao.css), paleta de cores, layout dos cards e responsividade.

Componentes reaproveitados:

Estrutura base do cabeçalho (header / navbar), menu dropdown de categorias, grade de cards (.grade-filmes, .card) e rodapé (footer) reaproveitados entre as páginas de categorias.

Variáveis de cores, espaçamentos e regras de responsividade padronizados nos arquivos CSS.

Checklist dos testes realizados

[ ] Abertura e renderização correta das páginas filmes.html, acao.html, comedia.html e ficcao.html.

[ ] Funcionamento dos links da barra de navegação e do menu dropdown de categorias.

[ ] Carregamento das imagens de capa dos filmes e séries (externas).

[ ] Adaptação do layout (responsividade) em diferentes tamanhos de tela (desktop > 900px, tablet ≤ 900px e celular ≤ 600px).

[ ] Navegação por teclado e visibilidade do contorno de foco (:focus-visible).

[ ] Validação do carregamento de dados.js e script.js sem erros no console do navegador.

Registro do uso de IA

Ferramentas utilizadas: Google Gemini (uso pontual).

Finalidade: auxílio na estruturação e revisão da documentação (README.md) e apoio pontual na organização do projeto.

Componentes reaproveitados / gerados: apenas trechos de texto e sugestões de organização, revisados e adaptados pela equipe.

Link da apresentação em vídeo:

[Inserir o link da apresentação em vídeo aqui]
