const filmes = [
    {
        id: 1,
        titulo: "Jogos Vorazes: Amanhecer da Colheita",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTosnrrRi8fCphEh6P6amaYeXiTBWqXVy_JKrow7-NGZA&s=10",
        categorias: ["Ficção científica", "Ação"],
        sinopse: "Jogos Vorazes: Amanhecer na Colheita se passa em Panem 24 anos antes da história de Katniss Everdeen e acompanha um jovem Haymitch Abernathy (16 anos) durante a colheita e a disputa dos 50º Jogos Vorazes, o Segundo Massacre Quaternário.",
        destaque: false
    },
    {
        id: 2,
        titulo: "Homem-Aranha: Um Novo Dia",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZPuZvqvE3BCiw1FC6lXdZoZ8WqpEjS4tGg9q-9Td38tnb_036YchvXmj6&s=10",
        categorias: ["Ação"],
        sinopse: "Homem-Aranha: Um Novo Dia (Spider-Man: Brand New Day), lançado em julho de 2026, acompanha Peter Parker quatro anos após Sem Volta para Casa, vivendo anônimo e sozinho em Nova York depois que o mundo esqueceu sua identidade.",
        destaque: true
    },
    {
        id: 3,
        titulo: "A Odisseia",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIv9d4sb-J814D56pAMmAZ_kKk32wnxXianVMofs9ZMQ&s=10",
        categorias: ["Aventura"],
        sinopse: "A Odisseia pode se referir ao poema épico da Grécia Antiga atribuído a Homero ou ao filme épico de 2026 dirigido por Christopher Nolan, além de ser usada no dia a dia para descrever uma jornada longa e cheia de percalços.",
        destaque: false
    },
    {
        id: 4,
        titulo: "Toy Story 5",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbPfHKyTvtz9hsy2HErObrqQTotnnNWDksBLXAXpx0gA&s=10",
        categorias: ["Animação"],
        sinopse: "Em Toy Story 5, a turma de brinquedos tradicionais enfrenta o impacto da tecnologia quando Bonnie, agora com 8 anos, ganha um tablet chamado Lilypad que prende toda a sua atenção e os deixa em segundo plano.",
        destaque: false
    },
    {
        id: 5,
        titulo: "Matilda",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQI4VDCS6e8uvShvEvlxWI638sMnAIIzgxbyZvL7Yim3g&s=10",
        categorias: ["Comédia"],
        sinopse: "Matilda (1996), dirigido por Danny DeVito e baseado no livro de Roald Dahl, acompanha Matilda Wormwood (Mara Wilson), uma menina superdotada e leitora voraz que vive com uma família negligente e descobre que tem poderes de telecinésia.",
        destaque: false
    },
    {
        id: 6,
        titulo: "O Pequenino",
        imagem: "https://br.web.img3.acsta.net/pictures/210/364/21036473_20130905212653924.jpg",
        categorias: ["Comédia"],
        sinopse: "O Pequenino (Little Man, 2006) acompanha Calvin Sims (Marlon Wayans), um ladrão de joias de baixíssima estatura recém-saído da prisão que se disfarça de bebê abandonado para recuperar um diamante valioso escondido por acaso na bolsa de um casal que sonha em ter filhos.",
        destaque: false
    },
    {
        id: 7,
        titulo: "As Branquelas",
        imagem: "https://br.web.img2.acsta.net/c_310_420/medias/nmedia/18/97/52/82/20534159.jpg",
        categorias: ["Comédia"],
        sinopse: "As Branquelas (White Chicks, 2004) acompanha dois irmãos agentes do FBI, Marcus e Kevin Copeland, que se disfarçam de duas socialites brancas e ricas para evitar serem demitidos e investigar um plano de sequestro.",
        destaque: false
    },
    {
        id: 8,
        titulo: "Meu Malvado Favorito",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGijJ8dfkFTApzGYsPg1inaklsJaq-LK7QDDwxMYpzCYBQJnFX1aO-n_tw&s=10",
        categorias: ["Comédia", "Animação"],
        sinopse: "Gru é um supervilão que planeja roubar a Lua com a ajuda dos Minions e do Dr. Nefario, mas seu plano sai dos trilhos quando ele precisa lidar com Vetor e acaba adotando três órfãs — Margo, Edith e Agnes — que mudam sua vida.",
        destaque: false
    },
    {
        id: 9,
        titulo: "Hotel Transilvânia",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzuN0F_X-byKKFin68qezTxF9bpSUjbl9ozPXmknu0uw&s=10",
        categorias: ["Comédia", "Animação"],
        sinopse: "O Hotel Transilvânia é um resort de luxo cinco estrelas escondido e comandado pelo Conde Drácula, onde monstros famosos podem descansar longe dos humanos. A confusão começa quando Drácula reúne os amigos para celebrar os 118 anos da filha, Mavis, e um jovem humano chamado Jonathan aparece por acaso no hotel e se apaixona por ela.",
        destaque: false
    },
    {
        id: 10,
        titulo: "Guardiões da Galáxia",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8VVuAuxQFW6clg-7kNvcndB1yly7yrmaP4dIHELlShWFh902oW7jqNqQ3uCBw0m0i_-zLWAQL5YxI6nzldPfjd0iQGA6ftz_SEDVBm3k&s=10",
        categorias: ["Ação", "Ficção científica"],
        sinopse: "Guardiões da Galáxia (2014) acompanha o aventureiro espacial Peter Quill (Chris Pratt), que vira alvo de caçadores de recompensas após roubar uma esfera misteriosa cobiçada pelo poderoso vilão Ronan, o Acusador (Lee Pace). Para escapar e impedir que o artefato destrua a galáxia, Quill se alia a um grupo improvável de desajustados: Gamora (Zoe Saldana), Rocket Raccoon (Bradley Cooper), Groot (Vin Diesel) e Drax, o Destruidor (Dave Bautista).",
        destaque: false
    },
    {
        id: 11,
        titulo: "10 Coisas Que Eu Odeio Em Você",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaNWkDX95tKpD6TlEKkouBAPMcWOOqh3QbscCYlK-uAA&s=10",
        categorias: ["Romance", "Comédia"],
        sinopse: "10 Coisas que Eu Odeio em Você (1999) acompanha o estudante recém-chegado Cameron (Joseph Gordon-Levitt), que se apaixona pela popular Bianca (Larisa Oleynik) — mas só pode namorá-la se a irmã mais velha dela, a temperamental e independente Kat (Julia Stiles), arrumar um namorado primeiro. Para resolver o impasse, Cameron contrata o misterioso bad boy Patrick Verona (Heath Ledger) para tentar conquistar Kat, dando início a uma comédia romântica inspirada na peça A Megera Domada, de William Shakespeare.",
        destaque: false
    }
];
