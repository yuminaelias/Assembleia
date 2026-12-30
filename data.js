const APP_DATA = {
  dailyVerses: [
    {
      ref: "Salmos 23:1",
      summary: "Deus cuida de nós como um bom pastor que guia e protege o Seu rebanho, não nos deixando faltar o essencial."
    },
    {
      ref: "Filipenses 4:13",
      summary: "Encontramos força e resiliência para atravessar qualquer desafio quando confiamos em Cristo."
    },
    {
      ref: "Provérbios 3:5-6",
      summary: "Entregar os nossos planos a Deus e confiar Nele de todo o coração nos ajuda a seguir o caminho certo."
    }
  ],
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
            },
            {
              type: "mcq",
              prompt: "O que simboliza a terra boa?",
              options: [
                "Um coração aberto que ouve, entende e pratica a Palavra",
                "Alguém que ouve mas esquece logo",
                "Pessoas que só pensam em preocupações",
                "Um lugar onde ninguém ouve"
              ],
              answer: 0
            }
          ]
        },
        {
          id: "filho-prodigo",
          title: "O Filho Pródigo",
          ref: "Lucas 15:11-24",
          xp: 25,
          reading: "Um filho pede a sua parte da herança e desperdiça tudo longe de casa. Quando fica sem nada e se arrepende, decide voltar para pedir trabalho ao pai. Porém, o pai o vê de longe, corre ao seu encontro, o abraça e prepara uma grande festa.",
          questions: [
            {
              type: "mcq",
              prompt: "Qual foi a atitude do pai ao ver o filho voltando arrependido?",
              options: [
                "Fechou a porta",
                "Correu, abraçou-o e celebrou o seu retorno",
                "Pediu que pagasse uma dívida primeiro",
                "Ignorou o filho por um ano"
              ],
              answer: 1
            },
            {
              type: "tf",
              prompt: "Esta parábola ensina sobre o amor perdoador de Deus quando nos arrependemos.",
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
          reading: "Um viajante é assaltado e deixado ferido na estrada. Dois líderes religiosos passam por ele sem ajudar. Mas um samaritano para, cuida dos ferimentos do homem, leva-o a uma hospedaria e paga pelas despesas do seu tratamento.",
          questions: [
            {
              type: "mcq",
              prompt: "Quem realmente agiu como 'próximo' do homem ferido?",
              options: ["O primeiro viajante", "O salteador", "O samaritano que parou para ajudar", "O dono da estrada"],
              answer: 2
            },
            {
              type: "mcq",
              prompt: "Qual é a principal lição desta parábola?",
              options: [
                "Evitar viajar sozinho",
                "Ajudar apenas quem é da nossa família",
                "Demonstrar compaixão prática a qualquer pessoa necessitada",
                "Guardar dinheiro para viagens"
              ],
              answer: 2
            }
          ]
        },
        {
          id: "talentos",
          title: "Os Talentos",
          ref: "Mateus 25:14-30",
          xp: 30,
          reading: "Antes de viajar, um senhor confia moedas (talentos) a três servos, conforme a capacidade de cada um. Dois deles investem e multiplicam o que receberam, sendo elogiados pela fidelidade. O terceiro esconde o seu talento por medo e não produz nada.",
          questions: [
            {
              type: "mcq",
              prompt: "Por que o senhor elogiou os dois primeiros servos?",
              options: [
                "Porque gastaram tudo rápido",
                "Porque foram fiéis e multiplicaram o que lhes foi confiado",
                "Porque esconderam as moedas",
                "Porque reclamaram do trabalho"
              ],
              answer: 1
            },
            {
              type: "tf",
              prompt: "Esconder os dons que Deus nos deu por medo é a atitude recomendada na parábola.",
              options: ["Verdadeiro", "Falso"],
              answer: 1
            }
          ]
        }
      ]
    }
  ]
};
