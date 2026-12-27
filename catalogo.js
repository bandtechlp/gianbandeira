/* CATÁLOGO DA LOJA
   Para mudar a loja, mexa só aqui.
   preco: null = "Preço no orçamento". Com preço, escreva o número com ponto: 35.90
   foto: a peça recortada. real: a foto original, que aparece na página do produto.
   selo: texto curto sobre a foto, ou "" para nenhum. */
window.CATALOGO = {
  whatsapp: "5599991351548",
  categorias: {
    plaquinhas: { nome: "Plaquinhas", texto: "Arte exclusiva com o nome da sua ave, em acrílico, adesivo e resina.", campo: "Nome da ave" },
    trofeus: { nome: "Troféus", texto: "Troféus personalizados para torneios, corridas e eventos.", campo: "Nome do evento" }
  },
  produtos: [
    { id: "plaquinha-revoada", cat: "plaquinhas", nome: "Plaquinha Revoada", foto: "peca-plaquinha-revoada.webp", real: "plaquinha-revoada.jpg", alt: "Plaquinha Revoada, com contorno azul e um pássaro no topo", video: "7670883919725743380", preco: null, selo: "" },
    { id: "trofeu-coleirista", cat: "trofeus", nome: "Troféu Coleirista", foto: "peca-trofeu-coleirista.webp", real: "trofeu-coleirista.jpg", alt: "Troféu preto e dourado Coleirista do Lago, com base preta e placa de campeão", video: "7712584675297955092", preco: null, selo: "" },
    { id: "plaquinha-raio", cat: "plaquinhas", nome: "Plaquinha Raio", foto: "peca-plaquinha-raio.webp", real: "plaquinha-raio.jpg", alt: "Plaquinha Raio, com letras brancas em relevo", video: "7577906808174480648", preco: null, selo: "" },
    { id: "trofeu-corrida", cat: "trofeus", nome: "Troféu Corrida", foto: "peca-trofeu-corrida.webp", real: "trofeu-corrida.jpg", alt: "Troféu de corrida com a silhueta de um corredor", video: "7695061785501568276", preco: null, selo: "" },
    { id: "plaquinha-cascavel", cat: "plaquinhas", nome: "Plaquinha Cascavel", foto: "peca-plaquinha-cascavel.webp", real: "plaquinha-cascavel.jpg", alt: "Plaquinha Cascavel, com uma serpente no topo", video: "7670884252510211349", preco: null, selo: "" },
    { id: "trofeu-trinca-ferro", cat: "trofeus", nome: "Troféu Trinca-Ferro", foto: "peca-trofeu-trinca-ferro.webp", real: "trofeu-trinca-ferro.jpg", alt: "Troféu azul e dourado do Torneio de Trinca-Ferro, com base preta", video: "7712584254747692309", preco: null, selo: "" },
    { id: "plaquinha-sao-raphael", cat: "plaquinhas", nome: "Plaquinha São Raphael", foto: "peca-plaquinha-sao-raphael.webp", real: "plaquinha-sao-raphael.jpg", alt: "Plaquinha São Raphael, com um anjo de asas abertas", video: "7671945325870845205", preco: null, selo: "" }
  ],
  /* Aparecem na busca e levam para a página do serviço. */
  servicos: [
    { nome: "CR de atirador", link: "defensio.html", busca: "cr cac registro arma documentacao despachante defensio tiro" },
    { nome: "Equipamentos para o tiro esportivo", link: "defensio.html", busca: "equipamentos loja defensio cac tiro" },
    { nome: "Logotipos, flyers e artes", link: "bandtech.html#grafica", busca: "logo logotipo flyer arte grafica convite marca certificado adesivo video" },
    { nome: "Impressão, xerox e currículo", link: "bandtech.html#documentos", busca: "impressao xerox curriculo digitacao boleto papelaria serasa spc" },
    { nome: "Formatação e suporte de computador", link: "bandtech.html#ti", busca: "computador notebook formatar formatacao wifi rede impressora backup informatica ti" },
    { nome: "RG, CPF, GOV.BR, INSS e DETRAN", link: "bandtech.html#documentos", busca: "rg cpf gov inss detran passaporte certidao documento governo vacina" },
    { nome: "Jogos e controles de PS2", link: "bandtech.html#games", busca: "ps2 playstation jogo game controle bandgames" }
  ]
};
