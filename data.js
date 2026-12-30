const APP_DATA = {
  dailyRefs: [
    "Salmos 23:1-3",
    "Filipenses 4:13",
    "Provérbios 3:5-6",
    "João 3:16",
    "Romanos 8:28",
    "Isaías 41:10",
    "Mateus 11:28"
  ],
  bibleBooks: [
    { name: "Gênesis", api: "Genesis", chapters: 50 },
    { name: "Êxodo", api: "Exodus", chapters: 40 },
    { name: "Salmos", api: "Psalms", chapters: 150 },
    { name: "Provérbios", api: "Proverbs", chapters: 31 },
    { name: "Isaías", api: "Isaiah", chapters: 66 },
    { name: "Mateus", api: "Matthew", chapters: 28 },
    { name: "Marcos", api: "Mark", chapters: 16 },
    { name: "Lucas", api: "Luke", chapters: 24 },
    { name: "João", api: "John", chapters: 21 },
    { name: "Atos", api: "Acts", chapters: 28 },
    { name: "Romanos", api: "Romans", chapters: 16 },
    { name: "1 Coríntios", api: "1 Corinthians", chapters: 16 },
    { name: "Efésios", api: "Ephesians", chapters: 6 },
    { name: "Filipenses", api: "Philippians", chapters: 4 },
    { name: "Tiago", api: "James", chapters: 5 },
    { name: "Apocalipse", api: "Revelation", chapters: 22 }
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
