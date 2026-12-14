// Resumo por parte e mapa mental da Aula 07 (Adriano Gianini), feitos a partir da transcrição completa.
(function () {
  const aula = ((window.AULAS || {})["adriano-ia-trafego"] || {})[7];
  if (!aula) return;
  aula.fases = [
    {
      hora: 1,
      rotulo: "1ª parte",
      tempo: "0:00 a 0:20",
      titulo: "A revisão do plano: do problema ao processo",
      ideia: "Na volta das férias, o Adriano revisa as tarefas e o plano de construção. A turma já não tem dificuldade técnica: o que trava é priorizar e, principalmente, desenhar o processo daquilo que foi priorizado.",
      aprender: [
        "Além da Freedom documentada, o Adriano começou duas novas IAs: uma para a consultoria que voltou a dar e uma assistente pessoal, como a Skill que acha um freezer com as medidas certas e que entregue no CEP dele.",
        "Poder fazer praticamente tudo é um problema, porque a turma constrói um monte de coisa que não vai servir para nada. Passar cinco horas automatizando algo de dez minutos só compensa se aquilo se repete centenas ou milhares de vezes.",
        "Com três ou quatro coisas importantes, a pergunta é qual muda o jogo se estiver pronta agora. Por isso o Adriano deixou a VSL esperando e focou de manhã, tarde e noite na IA que faz parte da oferta.",
        "A régua continua a mesma: o que me faz vender mais, o que me economiza tempo e o que me economiza dinheiro. Cada parte pode ser uma Skill ou uma IA de um recurso só, mas construída separada.",
        "O plano tem três passos: definir os maiores problemas, que resolve a priorização; criar cada parte separadamente, pensando nos próximos passos; e juntar tudo na Freedom. Planejar campanha, por exemplo, vira persona, palavra-chave, anúncio e configurações.",
        "Auditar a conta de um cliente novo não é jogar tudo fora: é diagnosticar o que manter e o que refazer, com um plano para o que for refeito. Você não vai chutar o pau da barraca.",
        "O buraco não é definir a prioridade, e sim construir o processo dela. A prioridade depende do momento: quem fecha muito cliente precisa de planejamento; quem tem a casa cheia, de otimização. Se 70% da carteira é serviço, comece por serviço."
      ],
      executar: [
        "Retomar a lista de problemas, passar pela régua e escolher o que mais dói hoje.",
        "Escrever as etapas do processo da prioridade, gravando a tela se não conseguir descrever de cabeça.",
        "Aplicar o 80/20 dentro da prioridade, começando pelo tipo de cliente que ocupa a maior parte da carteira.",
        "Fazer os exercícios das férias que ficaram pendentes."
      ],
      frase: "Vocês perceberam que já tem um bom tempo que ninguém tem dificuldade técnica."
    },
    {
      hora: 2,
      rotulo: "2ª parte",
      tempo: "0:20 a 0:53",
      titulo: "Conteúdo, mapa de linguagem e cadeiras",
      ideia: "Respondendo à Camille, o Adriano abre o Jarvis local e mostra como construiu o processo de YouTube etapa por etapa. Com a Natália, mostra que muita coisa bagunçada se resolve centralizando recursos e separando a função em cadeiras.",
      aprender: [
        "O processo de YouTube do Adriano tem dez etapas. Ele identificou todas e trabalhou uma só, a definição de pauta, até ficar melhor do que o jeito que fazia. Se não fosse melhor, continuava fazendo na mão com o funcionário.",
        "Uma coisa é construir, outra é metrificar: as métricas vieram muito depois. A edição de vídeo ficou com os editores, porque a IA avançou muito na criação de vídeos e pouco na edição; já o designer da capa e a publicação saíram do processo.",
        "Para produzir conteúdo para alguém, é preciso entender o que ele vende, a jornada de compra e o manual de voz da marca. O Adriano tem dois mapas de linguagem: o formal, do livro, para blog post, e o falado, dos vídeos do YouTube, para roteiro.",
        "Sem mapa de linguagem, a IA entrega os clichês de copy da internet. E o feedback tem limite: ele só resolve quando o que falta é feedback; se a base não foi construída, é preciso voltar e construí-la. Nenhuma pauta do Adriano é pré-aprovada até hoje.",
        "Para rastrear WhatsApp e devolver eventos, há a API oficial e os intermediários. O Daniel instalou o Evolution no próprio servidor, com ajuda do Claude, e cortou o custo da API paga; o Adriano pediu que ele documentasse e compartilhasse no grupo.",
        "Prefira uma coisa extremamente útil a quatro mais ou menos. Enquanto a IA faz pior que você, volta o é melhor eu fazer; quando fica melhor, dá para pensar no que ela faz que você jamais conseguiria.",
        "Centralize num recurso só e acrescente as nuances, em vez de um processo por nicho. Não microgerencie como o Claude organiza os cérebros. E não tente criar uma Natália: separe estrategista, Google, Meta, comercial e empresária em cadeiras."
      ],
      executar: [
        "Construir só a primeira etapa do processo até ela ficar melhor do que você.",
        "Montar o mapa de linguagem de um cliente: jornada de compra, tom de voz e regras de estilo.",
        "Pedir ao Claude uma visão geral dos cérebros e dizer o que não é relevante e por quê.",
        "Listar os papéis misturados num agente só e separar cada um em uma cadeira."
      ],
      frase: "Tem que ser melhor do que eu estava fazendo."
    },
    {
      hora: 3,
      rotulo: "3ª parte",
      tempo: "0:53 ao fim",
      titulo: "Automação, etapas e o próximo passo da turma",
      ideia: "A Dayvina mostra a social media e as análises automáticas que construiu, e o Adriano explica quando automatizar e por que manter cadeiras e etapas separadas. Fecha com uma enquete sobre quem está travado e a proposta da próxima aula.",
      aprender: [
        "A Dayvina criou a Rose, uma social media que aprendeu por uma Skill que estudou um canal do YouTube, separada em subagentes de edição, copy e carrossel, e que já agenda as postagens. Também automatizou a análise diária das campanhas e do saldo.",
        "Tudo dá para deixar automático; a pergunta é se você confia. O que acontece igual todo dia, como puxar dados para um relatório, é fácil. Interpretar e agir depende de contexto, como eleição, Copa ou Carnaval: dá, mas o Adriano acha que não deve.",
        "Tudo o que é automático no Adriano nasceu com pré-aprovação. Depois de aprovar muitas vezes, ele usa cinquenta como número hipotético, e ver que veio sempre do jeito certo, passa a aprovar direto.",
        "Não misture cadeiras e etapas numa coisa só. Cadeira é cargo: um copy de criativo já sabe o que você quer, enquanto um copy genérico enche você de perguntas até ter o briefing completo.",
        "Etapas evitam voltas infinitas, porque cada uma depende da aprovação da anterior, e permitem ter um agente que audita a etapa anterior antes de começar a próxima.",
        "O Vinícius automatizou parte do faturamento pela API do sistema da empresa, mas trava na melhoria de campanhas. O conselho foi voltar ao método do Máquina Black e adaptar a Skill de persona do Adriano, porque para aprovar é preciso discernimento.",
        "O Jarvis local não precisa de VPS; só o fofoqueiro, que emula um computador logado no WhatsApp. A próxima aula deve ser a construção de algo bem complexo com a turma, do desenho das etapas até juntar tudo."
      ],
      executar: [
        "Dividir cada processo em etapas com aprovação manual entre elas.",
        "Liberar a pré-aprovação só das etapas que vierem repetidamente do jeito que você aprovaria.",
        "Avaliar onde vale um agente que audita a etapa anterior antes de seguir.",
        "Se travar na otimização, assistir às duas primeiras trilhas do método antes de automatizar."
      ],
      frase: "Tudo que vocês fazem dá para deixar automático. A pergunta é se vocês confiam."
    }
  ];
  aula.mapa = {
    centro: "Do problema ao processo",
    ramos: [
      { titulo: "Plano de construção", itens: ["Definir os maiores problemas", "Criar as partes separadas", "Juntar na Freedom", "Régua: vender, tempo, dinheiro"] },
      { titulo: "Priorização", itens: ["Qual muda o jogo agora", "A dor de hoje decide", "80/20 da carteira", "Automatizar só o repetitivo"] },
      { titulo: "Etapa por etapa", itens: ["Identificar todas as etapas", "Uma até ficar melhor que você", "Construir antes de metrificar", "Edição ainda com editores"] },
      { titulo: "Conteúdo com a voz certa", itens: ["Jornada de compra", "Manual de voz da marca", "Mapa formal e mapa falado", "Limite do feedback"] },
      { titulo: "Cadeiras", itens: ["Não criar “uma Natália”", "Um agente por especialidade", "Copy de criativo já briefado", "Um recurso central com nuances"] },
      { titulo: "Automação com confiança", itens: ["Dados repetitivos: automatize", "Interpretação: com cuidado", "Pré-aprovação até confiar", "Agente que audita a etapa anterior"] },
      { titulo: "Infra e próximos passos", itens: ["Jarvis local sem VPS", "VPS só para o fofoqueiro", "Evolution no próprio servidor", "Próxima aula: construção complexa"] }
    ]
  };
})();
