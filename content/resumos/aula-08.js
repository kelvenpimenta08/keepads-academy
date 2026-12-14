// Resumo por hora e mapa mental da Aula 08 (Adriano Gianini), feitos a partir da transcrição completa.
(function () {
  const aula = ((window.AULAS || {})["adriano-ia-trafego"] || {})[8];
  if (!aula) return;
  aula.fases = [
    {
      hora: 1,
      tempo: "0:00 a 1:00",
      titulo: "Construindo a auditoria de campanha do zero",
      ideia: "Para destravar quem não sabe planejar um processo grande, o Adriano escreve ao vivo, do começo ao fim, a auditoria de uma campanha de rede de pesquisa: o que analisar, as regras, a classificação, o gatilho e o formato de saída. Depois apresenta o fofoqueiro, que ganha um upgrade durante a própria explicação.",
      aprender: [
        "A turma passou da fase técnica e da fase dos cérebros e travou nos processos grandes. Muitos descobriram que não tinham processo, só um jeito artesanal. Mas se você otimiza campanha toda semana, já tem um processo: só não olhou para ele como processo.",
        "Não existe otimizador sem auditoria. A auditoria analisa conversões e KPIs principais, grupos, palavras-chave, anúncios, termos de pesquisa, dados demográficos, locais, índice de qualidade, lance x orçamento e a primeira dobra e a parte técnica do site.",
        "Cada indicador recebe uma classificação: ruim acima de R$ 50 de custo por conversão, boa entre R$ 30 e R$ 50 e ótima abaixo de R$ 30. Depois de definida, a classificação vira uma constante, e basta pedir que cada análise traga a classificação.",
        "Os problemas viram regras: campanha sem conversão não entra, porque campanha que não vendeu se analisa de outro jeito, e só se auditam campanhas com pelo menos 100 cliques. Os dois processos se constroem separados e só depois se juntam.",
        "Fase 1 é construir o processo; fase 2 é fazer a tarefa real seguindo o processo e corrigindo cada etapa que faltou. Processo que não se aplica à realidade é ignorado, como o roteiro comercial que quebra no cliente que só tem cinco minutos.",
        "No gatilho, simplifique: rode manual todo dia enquanto valida. O exemplo das notas fiscais da Hotmart mostra o outro extremo: com 24 horas para cancelar e risco fiscal, o processo roda a cada hora, já nasce no Jarvis web e começa só sugerindo para o financeiro aprovar.",
        "No formato de saída, se você tem um exemplo, mande o exemplo. Defina a ordem de prioridade e use-a para o tamanho das informações. Quanto ao raciocínio, peque por excesso e diga o que é e o que não é. E dê à IA um número de WhatsApp para os alertas chegarem até você."
      ],
      executar: [
        "Copiar o documento da auditoria e adaptar ao seu processo de otimização de rede de pesquisa.",
        "Escrever as regras de exclusão: sem conversão, não auditar; menos de 100 cliques, não auditar.",
        "Definir a régua de classificação e a ordem de prioridade do relatório em HTML.",
        "Rodar a auditoria numa conta real, seguindo o processo passo a passo e corrigindo o que faltar."
      ],
      frase: "Se você já faz, já tem um processo. Você só não olhou para ele como um processo."
    },
    {
      hora: 2,
      tempo: "1:00 a 2:00",
      titulo: "Revisando as auditorias da turma rumo ao otimizador",
      ideia: "Com as auditorias da turma na tela, o Adriano mostra o que transforma um relatório bonito numa ferramenta de decisão e prepara o terreno do otimizador. No caminho, responde sobre WhatsApp oficial ou web, termos de uso com IA, a API do Google que cai e o risco de comprar a palavra do concorrente.",
      aprender: [
        "O fofoqueiro só lê e transcreve, então não precisa de API oficial: WhatsApp Web numa VPS nacional basta, sem passar 14 dias sem abrir o aparelho. API oficial é para volume, como as 487 mensagens de login em 30 dias do mensageiro.",
        "Se a IA trata dados de clientes, os termos de uso e a política de privacidade precisam dizer como os dados são tratados e salvos. Na dúvida, peça ao Claude para ler a LGPD e, se o dado for sensível, consulte um advogado.",
        "Na auditoria do Marcelo: comparar cada indicador com a semana anterior e com a meta, mostrar o resumo da última otimização e pedir a correlação com o resultado, acompanhar a conversão do comercial e deixar as colunas clicáveis e filtráveis.",
        "Maximizar conversões entrega o máximo de conversões, não as melhores. Cruzar títulos e termos com quem de fato pagou, via CRM, revela o que traz quem nunca fecha.",
        "O próximo passo é transformar a auditoria em diagnóstico com sugestão de otimização e três botões: aprovado, quase aprovado e reprovado. A aplicação automática só vem depois de uns três meses concordando com 100% das sugestões em todo tipo de cenário.",
        "Hierarquize para otimizar a jato: pause o ruim, ponha mais verba no excepcional e ajuste o mais ou menos. Com verba travada, até uma conversão boa pode perder para outra mais barata. Prefira resumo de uma frase com um botão de diagnóstico completo.",
        "Trave a auditoria: dizendo no início que ela vai alimentar o otimizador, a IA não invade a área do próximo agente. E comprar a palavra-chave de concorrente com marca registrada pode virar processo, como o mentorado que pagou 50 mil."
      ],
      executar: [
        "Acrescentar ao relatório o comparativo com o período anterior e com a meta em cada indicador.",
        "Criar o bloco de resumo da última otimização e pedir a correlação com o resultado.",
        "Revisar a auditoria e retirar sugestões de otimização, explicando no início que ela alimenta o otimizador.",
        "Conferir na lista de concorrentes quais têm marca registrada antes de comprar as palavras deles."
      ],
      frase: "Tudo aquilo que eu não especifico letra por letra, ele decide por mim."
    },
    {
      hora: 3,
      tempo: "2:00 ao fim",
      titulo: "Menos gente, mais margem e os próximos agentes",
      ideia: "Respondendo ao Leandro sobre o papel dos coordenadores, o Adriano conta como enxugou a operação para ganhar margem e tempo e como a IA muda o tamanho da carteira de um gestor. Fecha com a ordem dos próximos agentes.",
      aprender: [
        "O Adriano está numa fase de quanto menos ser humano, melhor: saiu de 13 lideranças para uma, no CS, a área mais humana, cortou reuniões de feedback, treinamentos e ferramentas, e a empresa reduziu à metade.",
        "Ele reprogramou a empresa por uma meta de lucro livre, trocou lançamento por VSL e prefere ter o mesmo lucro trabalhando o mínimo possível a ter dez vezes mais faturamento com equipe inflada.",
        "Na agência, se um gestor cuidava de 30 contas, agora tem de cuidar de 60, porque não faz mais o trabalho braçal. E quem fica no time precisa usar IA e saber construir com ela.",
        "Dá para conectar o e-mail e pré-responder todas as mensagens aprendendo o tom de voz de quem melhor atendia, descartando as épocas ruins e marcando alerta jurídico para alguém revisar.",
        "Para decidir entre muitas frentes, aplique a matriz RICE ou leia o livro A Meta. Masterminds, por exemplo, parecem bonitos, mas a maioria dá prejuízo.",
        "Consultoria, para o Adriano, tem começo, meio e fim. Uma auditoria rápida permitiu analisar seis meses de uma conta de 700 mil por mês em duas horas. Próximas aulas: otimizador de campanha, planejador e criador de campanha e o fofoqueiro."
      ],
      executar: [
        "Listar tarefas da operação que tomam muito tempo e trazem pouco retorno e avaliar quais a IA assume.",
        "Aplicar a matriz RICE às frentes que você decidiu tocar ao mesmo tempo.",
        "Calcular quantas contas cada gestor pode cuidar com auditoria e otimização assistidas por IA.",
        "Pensar como você otimiza campanha boa, ruim, que não vendeu e sem indicador real, para a aula do otimizador."
      ],
      frase: "Você está concorrendo com a minha filha."
    }
  ];
  aula.mapa = {
    centro: "Auditoria: a base do otimizador",
    ramos: [
      { titulo: "O que auditar", itens: ["KPIs e conversões", "Grupos, palavras e anúncios", "Termos, demografia e locais", "Primeira dobra e técnica do site"] },
      { titulo: "Regras e classificação", itens: ["Ruim, boa e ótima", "Sem conversão não audita", "Mínimo de 100 cliques", "Classificação como constante"] },
      { titulo: "Construir e validar", itens: ["Fase 1: escrever o processo", "Fase 2: fazer seguindo o processo", "Pecar por excesso no raciocínio", "Dizer o que é e o que não é"] },
      { titulo: "Gatilho e saída", itens: ["Manual todo dia no começo", "Hospedado se roda sozinho", "Ordem define o tamanho", "Comparar com meta e período anterior"] },
      { titulo: "Rumo ao otimizador", itens: ["Travar a auditoria no papel dela", "Três botões de aprovação", "Três meses antes de automatizar", "Ruim pausa, excepcional escala"] },
      { titulo: "Fofoqueiro e WhatsApp", itens: ["Chip só da IA", "VPS nacional com WhatsApp Web", "API oficial só para volume", "Alerta que chega no celular"] },
      { titulo: "Operação enxuta", itens: ["Meta de lucro, não de equipe", "Gestor com o dobro de contas", "Time que constrói com IA", "Consultoria com começo, meio e fim"] }
    ]
  };
})();
