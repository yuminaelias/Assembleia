const APP_DATA = {
  dailyRefs: [
    { label: "Salmos 23:1", bookId: 19, chapter: 23, verse: 1 },
    { label: "Filipenses 4:13", bookId: 50, chapter: 4, verse: 13 },
    { label: "Provérbios 3:5", bookId: 20, chapter: 3, verse: 5 },
    { label: "João 3:16", bookId: 43, chapter: 3, verse: 16 },
    { label: "Romanos 8:28", bookId: 45, chapter: 8, verse: 28 },
    { label: "Isaías 41:10", bookId: 23, chapter: 41, verse: 10 },
    { label: "Mateus 11:28", bookId: 40, chapter: 11, verse: 28 }
  ],
  bibleBooks: [
    { name: "Gênesis", id: 1, chapters: 50 },
    { name: "Êxodo", id: 2, chapters: 40 },
    { name: "Salmos", id: 19, chapters: 150 },
    { name: "Provérbios", id: 20, chapters: 31 },
    { name: "Isaías", id: 23, chapters: 66 },
    { name: "Mateus", id: 40, chapters: 28 },
    { name: "Marcos", id: 41, chapters: 16 },
    { name: "Lucas", id: 42, chapters: 24 },
    { name: "João", id: 43, chapters: 21 },
    { name: "Atos", id: 44, chapters: 28 },
    { name: "Romanos", id: 45, chapters: 16 },
    { name: "1 Coríntios", id: 46, chapters: 16 },
    { name: "Efésios", id: 49, chapters: 6 },
    { name: "Filipenses", id: 50, chapters: 4 },
    { name: "Tiago", id: 59, chapters: 5 },
    { name: "Apocalipse", id: 66, chapters: 22 }
  ],
  connectionsGame: {
    title: "Desafio 4 por 4: Conexões Bíblicas",
    xp: 40,
    groups: [
      { category: "Parábolas de Jesus", items: ["Semeador", "Talentos", "Dez Virgens", "Filho Pródigo"], color: "#D8F3DC" },
      { category: "Evangelhos", items: ["Mateus", "Marcos", "Lucas", "João"], color: "#FEF3C7" },
      { category: "Fruto do Espírito", items: ["Amor", "Alegria", "Paz", "Paciência"], color: "#DBEAFE" },
      { category: "Discípulos", items: ["Pedro", "Tiago", "André", "Filipe"], color: "#F3E8FF" }
    ]
  },
  units: [
    {
      id: "unit-1",
      title: "Unidade 1: Parábolas de Jesus",
      lessons: [
        {
          id: "semeador",
          title: "O Semeador",
          ref: "Mateus 13:3-8",
          xp: 20,
          reading: "Nesta parábola, Jesus conta sobre um agricultor que lança sementes em diferentes tipos de solo: na beira do caminho, entre pedras, entre espinhos e em terra boa. Apenas a semente que cai em terra fértil cresce e produz fruto abundante.",
          questions: [
            {
              type: "mcq",
              prompt: "Na parábola do semeador, o que a semente representa?",
              options: ["A riqueza material", "A Palavra de Deus", "A tradição antiga", "O tempo"],
              answer: 1
            },
            {
              type: "tf",
              prompt: "A semente que caiu entre os espinhos deu o maior fruto.",
              options: ["Verdadeiro", "Falso"],
              answer: 1
            }
          ]
        },
        {
          id: "filho-prodigo",
          title: "O Filho Pródigo",
          ref: "Lucas 15:11-24",
          xp: 25,
          reading: "Um filho pede a sua parte da herança e desperdiça tudo longe de casa. Quando fica sem nada e se arrepende, decide voltar. O pai o vê de longe, corre ao seu encontro, o abraça e prepara uma grande festa.",
          questions: [
            {
              type: "mcq",
              prompt: "Qual foi a atitude do pai ao ver o filho voltando arrependido?",
              options: ["Fechou a porta", "Correu, abraçou-o e celebrou o seu retorno", "Pediu pagamento primeiro", "Ignorou o filho"],
              answer: 1
            },
            {
              type: "tf",
              prompt: "Esta parábola ensina sobre o amor perdoador de Deus.",
              options: ["Verdadeiro", "Falso"],
              answer: 0
            }
          ]
        },
        {
          id: "bom-samaritano",
          title: "O Bom Samaritano",
          ref: "Lucas 10:30-37",
          xp: 25,
          reading: "Um viajante é assaltado e deixado ferido. Dois líderes religiosos passam sem ajudar. Um samaritano para, cuida das feridas, leva-o a uma hospedaria e paga pelas despesas.",
          questions: [
            {
              type: "mcq",
              prompt: "Quem realmente agiu como 'próximo' do homem ferido?",
              options: ["O primeiro viajante", "O salteador", "O samaritano que parou para ajudar", "O dono da estrada"],
              answer: 2
            }
          ]
        },
        {
          id: "talentos",
          title: "Os Talentos",
          ref: "Mateus 25:14-30",
          xp: 30,
          reading: "Um senhor confia talentos a três servos. Dois investem e multiplicam o que receberam, sendo elogiados. O terceiro esconde o seu talento por medo e não produz nada.",
          questions: [
            {
              type: "tf",
              prompt: "Esconder os dons que Deus nos deu por medo é a atitude recomendada na parábola.",
              options: ["Verdadeiro", "Falso"],
              answer: 1
            }
          ]
        }
      ]
    },
    {
      id: "unit-2",
      title: "Unidade 2: Milagres de Jesus",
      lessons: [
        {
          id: "cana",
          title: "Bodas de Caná",
          ref: "João 2:1-11",
          xp: 25,
          reading: "Durante uma festa de casamento, o vinho acabou. A pedido de Maria, Jesus mandou encher seis talhas de água e transformou a água no melhor vinho da festa — o Seu primeiro sinal.",
          questions: [
            {
              type: "mcq",
              prompt: "Onde aconteceu o primeiro milagre registrado de Jesus?",
              options: ["Cafarnaum", "Caná da Galileia", "Jerusalém", "Belém"],
              answer: 1
            },
            {
              type: "tf",
              prompt: "Jesus transformou água em vinho nas bodas de Caná.",
              options: ["Verdadeiro", "Falso"],
              answer: 0
            }
          ]
        },
        {
          id: "multiplicacao",
          title: "Pães e Peixes",
          ref: "João 6:1-14",
          xp: 30,
          reading: "Uma multidão seguia Jesus e estava com fome. Com apenas cinco pães e dois peixinhos oferecidos por um rapaz, Jesus deu graças, distribuiu a todos e ainda sobraram doze cestos cheios.",
          questions: [
            {
              type: "mcq",
              prompt: "Quantos cestos cheios sobraram depois que todos comeram?",
              options: ["Três", "Sete", "Doze", "Cinco"],
              answer: 2
            }
          ]
        },
        {
          id: "tempestade",
          title: "A Tempestade",
          ref: "Marcos 4:35-41",
          xp: 30,
          reading: "Enquanto atravessavam o mar, uma grande tempestade atingiu o barco. Os discípulos ficaram com medo, mas Jesus acordou, repreendeu o vento e o mar, e houve grande bonança.",
          questions: [
            {
              type: "tf",
              prompt: "O milagre mostra que até o vento e o mar obedecem a Jesus.",
              options: ["Verdadeiro", "Falso"],
              answer: 0
            }
          ]
        }
      ]
    }
  ]
};
