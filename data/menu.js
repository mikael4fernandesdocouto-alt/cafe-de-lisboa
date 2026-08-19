const RESTAURANT = {
  name: 'Café de Lisboa',
  kicker: 'Café · Pastelaria · Curitiba',
  tagline: 'Um pedacinho de Lisboa no coração de Curitiba.',
  rating: 4.9,
  city: 'Batel, Curitiba',
  address: 'Av. 7 de Setembro, 4568 – Lj 01 · Batel',
  hours: {
    seg: ['08:00', '20:00'],
    ter: ['08:00', '20:00'],
    qua: ['08:00', '20:00'],
    qui: ['08:00', '20:00'],
    sex: ['08:00', '20:00'],
    sab: ['09:00', '21:00'],
    dom: ['09:00', '18:00']
  },
  whatsapp: '5541999999999',
  instagram: '@cafedelisboa.curitiba'
};

const CATEGORIES = [
  {
    id: 'cafes',
    nome: 'Cafés',
    sub: 'Bebidas quentes da casa',
    destaque: false,
    img: 'images/cat-cafes.jpg',
    items: [
      { id: 'bica', nome: 'Bica (Espresso)', desc: 'Espresso curto e intenso, com creme aveludado. O nosso cafezinho.', preco: 8, tags: [], icon: 'cafe' },
      { id: 'meia-de-leite', nome: 'Meia de Leite', desc: 'Metade café, metade leite vaporizado. O clássico da manhã portuguesa.', preco: 10, tags: [], icon: 'cafe' },
      { id: 'galao', nome: 'Galão', desc: 'Café suave com muito leite cremoso, servido em copo alto.', preco: 12, tags: [], icon: 'cafe' },
      { id: 'cappuccino', nome: 'Cappuccino', desc: 'Espresso, leite vaporizado e espuma encorpada com canela.', preco: 14, tags: [], icon: 'cafe' },
      { id: 'cafe-de-lisboa', nome: 'Café de Lisboa', desc: 'Blend assinatura da casa com toque de canela e cardamomo.', preco: 15, tags: ['Destaque'], icon: 'cafe' },
      { id: 'mocha', nome: 'Mocha', desc: 'Espresso, chocolate belga e leite vaporizado.', preco: 16, tags: [], icon: 'cafe' },
      { id: 'descafeinado', nome: 'Descafeinado', desc: 'Mesma torra, sem cafeína. Para qualquer hora.', preco: 9, tags: [], icon: 'cafe' }
    ]
  },
  {
    id: 'gelados',
    nome: 'Gelados',
    sub: 'Cafés frios e refrescantes',
    destaque: false,
    img: 'images/cat-gelados.jpg',
    items: [
      { id: 'iced-latte', nome: 'Iced Latte', desc: 'Espresso duplo, leite gelado e gelo cristalino.', preco: 14, tags: [], icon: 'gelo' },
      { id: 'cold-brew', nome: 'Cold Brew', desc: 'Extraído a frio por 18 horas: doce natural e baixa acidez.', preco: 13, tags: [], icon: 'gelo' },
      { id: 'espresso-tonica', nome: 'Espresso Tônica', desc: 'Espresso sobre tônica artesanal com toque de limão siciliano.', preco: 16, tags: [], icon: 'gelo' },
      { id: 'iced-cappuccino', nome: 'Iced Cappuccino', desc: 'O cappuccino da casa, agora gelado.', preco: 15, tags: [], icon: 'gelo' },
      { id: 'affogato', nome: 'Affogato', desc: 'Bola de sorvete de creme coberta com espresso quente.', preco: 18, tags: ['Destaque'], icon: 'gelo' }
    ]
  },
  {
    id: 'pastelaria',
    nome: 'Pastelaria Portuguesa',
    sub: 'A alma da casa — forno na hora',
    destaque: true,
    img: 'images/cat-pastelaria.jpg',
    items: [
      { id: 'pastel-de-nata', nome: 'Pastel de Nata', desc: 'Massa folhada estaladiça e creme de ovos caramelizado. O queridinho de Lisboa.', preco: 9, tags: ['Mais vendido', 'Destaque'], icon: 'nata', img: 'images/banner-nata.jpg' },
      { id: 'pastel-de-belem', nome: 'Pastel de Belém', desc: 'Inspirado no original de Belém, com canela e açúcar de confeiteiro.', preco: 12, tags: ['Destaque'], icon: 'nata' },
      { id: 'queijada-de-sintra', nome: 'Queijada de Sintra', desc: 'Doce conventual de queijo fresco e canela.', preco: 9, tags: [], icon: 'bolo' },
      { id: 'travesseiro-de-sintra', nome: 'Travesseiro de Sintra', desc: 'Massa folhada recheada com creme de amêndoa.', preco: 12, tags: [], icon: 'bolo' },
      { id: 'bolo-de-amendoa', nome: 'Bolo de Amêndoa', desc: 'Amêndoas torradas e toque de limão. Sem glúten.', preco: 10, tags: ['Sem glúten'], icon: 'bolo' },
      { id: 'cestinha-de-frutas', nome: 'Cestinha de Frutas da Estação', desc: 'Frutas frescas e creme de amêndoa em massa leve.', preco: 14, tags: ['Vegano'], icon: 'bolo' }
    ]
  },
  {
    id: 'brunch',
    nome: 'Brunch & Pães',
    sub: 'Para começar bem o dia',
    destaque: false,
    img: 'images/cat-brunch.jpg',
    items: [
      { id: 'tosta-mista', nome: 'Tosta Mista', desc: 'Pão artesanal, presunto e queijo derretido, tostado na hora.', preco: 16, tags: [], icon: 'croissant' },
      { id: 'tosta-de-abacate', nome: 'Tosta de Abacate com Ovo Pochê', desc: 'Pão de fermentação natural, abacate, ovo pochê e brotos.', preco: 26, tags: ['Vegetariano'], icon: 'croissant' },
      { id: 'croissant-de-manteiga', nome: 'Croissant de Manteiga', desc: 'Folhado francês amanteigado, assado pela manhã.', preco: 12, tags: [], icon: 'croissant' },
      { id: 'pao-de-chourico', nome: 'Pão de Chouriço', desc: 'Massa de pão com chouriço português defumado.', preco: 14, tags: [], icon: 'croissant' },
      { id: 'pastel-de-bacalhau', nome: 'Pastel de Bacalhau', desc: 'Crocante por fora, cremoso por dentro. Receita da casa.', preco: 11, tags: ['Destaque'], icon: 'croissant' },
      { id: 'tabuleiro-de-frios', nome: 'Tabuleiro de Frios e Queijos', desc: 'Seleção de frios e queijos portugueses com pão da casa.', preco: 38, tags: ['Compartilhar'], icon: 'pin' }
    ]
  },
  {
    id: 'doces',
    nome: 'Doces Gourmet',
    sub: 'A doçaria portuguesa encontra o gourmet',
    destaque: false,
    img: 'images/cat-doces.jpg',
    items: [
      { id: 'brigadeiro-de-pistache', nome: 'Brigadeiro Gourmet de Pistache', desc: 'Chocolate nobre com pasta de pistache italiano.', preco: 9, tags: [], icon: 'bolo' },
      { id: 'pudim-abade-de-priscos', nome: 'Pudim Abade de Priscos', desc: 'Pudim clássico português com fios de ovos.', preco: 15, tags: ['Destaque'], icon: 'bolo' },
      { id: 'bolo-de-canela', nome: 'Bolo de Canela com Calda', desc: 'Fatia generosa de bolo de canela com calda quente.', preco: 14, tags: [], icon: 'bolo' },
      { id: 'mousse-de-chocolate', nome: 'Mousse de Chocolate Belga', desc: 'Leve e intensa, com raspas de chocolate.', preco: 15, tags: ['Sem glúten'], icon: 'bolo' }
    ]
  },
  {
    id: 'bebidas',
    nome: 'Bebidas & Sucos',
    sub: 'Para acompanhar qualquer momento',
    destaque: false,
    img: 'images/cat-bebidas.jpg',
    items: [
      { id: 'suco-de-laranja', nome: 'Suco de Laranja', desc: 'Laranjas espremidas na hora.', preco: 10, tags: [], icon: 'copo' },
      { id: 'limonada-portuguesa', nome: 'Limonada Portuguesa', desc: 'Limão, hortelã e um toque de açúcar mascavo.', preco: 11, tags: [], icon: 'copo' },
      { id: 'cha-preto-com-laranja', nome: 'Chá Preto com Laranja', desc: 'Infusão quente com casca de laranja.', preco: 9, tags: ['Vegano'], icon: 'copo' },
      { id: 'vinho-do-porto', nome: 'Vinho do Porto (taça)', desc: 'Taça 60ml de vinho do porto.', preco: 22, tags: [], icon: 'copo' },
      { id: 'agua-com-gas', nome: 'Água Mineral c/s gás', desc: 'Garrafa 500ml.', preco: 6, tags: [], icon: 'copo' }
    ]
  }
];
