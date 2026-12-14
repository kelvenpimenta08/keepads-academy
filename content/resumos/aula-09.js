// Resumo por hora e mapa mental da Aula 09 (Adriano Gianini), feitos a partir da transcrição completa.
(function () {
  const aula = ((window.AULAS || {})["adriano-ia-trafego"] || {})[9];
  if (!aula) return;
  aula.fases = [
    {
      hora: 1,
      tempo: "0:00 a 1:00",
      titulo: "Do auditor ao otimizador: as três fases",
      ideia: "Com o auditor pronto, o Adriano começa a construção do otimizador de campanha em três fases e usa a negativação de termos de pesquisa como primeiro exercício. Nas dúvidas, explica regras por nicho, quando rodar local ou na nuvem e mostra a Skill de negativação da Natália.",
      aprender: [
        "Não construa algo grande de uma tacada: desmembre. É como contratar dois gestores, um que só traz métricas brutas e outro que decide. Faltou dado? Volte no auditor e melhore. Nunca absorva no otimizador uma tarefa do auditor, senão vira um Frankenstein.",
        "As três fases do otimizador: definir as regras, os cenários e as exceções de cada otimização; construir aprovações depois de sugestões de ação; e conceder liberdade para decisões automáticas. É a cadeira mais complexa, e depois dela o método se replica para qualquer outra.",
        "A regra de negativação precisa ser explicada, porque relação direta é subjetivo. E tem exceção: termo sem relevância que traz conversão fica. Quem tem MCC com muitas contas pode pedir a análise de 12 meses de negativações para achar os padrões por nicho.",
        "A fase 2 funciona como as recomendações automáticas do Google Ads: uma página com sugestões e botões de aprovar, recusar, aprovar todas e recusar todas. Dá para fazer as fases 1 e 2 de uma otimização só antes de ir para a próxima.",
        "Termo de pesquisa é subproduto da palavra-chave: olhe primeiro a palavra-chave e a correspondência. Na exata espere de 90 a 100% de termos qualificados, na frase uns 70% e na ampla uns 50%. Se os termos estão zoados na ampla, a otimização vira mudança de correspondência.",
        "Se 70% da otimização é igual entre nichos, use uma base única com exceções, como o Jarvis faz ao consultar regras da OAB e do CRM na análise de política. Assim, cada melhoria na base vale para todos.",
        "Local ou nuvem: local é mais seguro e usa a sua conta, mas depende do computador ligado; na nuvem você paga tokens via API. O Jarvis Web roda 24/7 na nuvem; o Jarvis local e a Alice rodam na máquina."
      ],
      executar: [
        "Escrever o rascunho das suas regras de negativação de termos de pesquisa, com as exceções que você conhece.",
        "Voltar ao auditor e garantir que ele traga todos os dados e cruzamentos que essas regras exigem.",
        "Pedir ao Claude uma Skill que sugira negativações de um grupo, com o porquê de cada sugestão e os botões de aprovação.",
        "Registrar o porquê de cada sugestão recusada e pedir que a Skill aprenda com esse feedback."
      ],
      frase: "Os porquês são mais importantes do que a própria sugestão."
    },
    {
      hora: 2,
      tempo: "1:00 ao fim",
      titulo: "Regras de anúncio e a preparação do fofoqueiro",
      ideia: "O exercício passa para a otimização de anúncios no Google Ads e mostra o tamanho do universo de regras que um gestor carrega na cabeça. O Adriano recapitula as funções do auditor e do otimizador, deixa a tarefa de documentar o processo e prepara a turma para o fofoqueiro.",
      aprender: [
        "Escrever as regras de otimização é uma bucha sem precedente, e muitas regras foram aprendidas erradas. Quem vem do Meta tende a duplicar campanha no Google Ads; quando funciona por acaso na primeira vez, a crença errada se reforça.",
        "Na otimização de anúncio, performance depende de tempo e volume, então o auditor precisa trazer quantidade e tempo. O olhar muda se o cliente passa ou não as vendas, e a régua pode ser própria ou do cliente. Pontuação de otimização não conta; índice de qualidade sim.",
        "O anúncio precisa estar alinhado com a palavra-chave e a página tem de continuar a conversa dele. As saídas são pausar, manter ou melhorar e criar um novo para teste. Editar cria um corte no histórico que a IA precisa saber.",
        "No anúncio novo, se uma dor responde por quase tudo, escreva outro ângulo da mesma dor. Nos títulos, três de 30 caracteres tendem a mostrar só dois; com 20, 20 e 27 tendem a aparecer os três. Concorrência é um caminho a mais, não regra.",
        "O auditor lê, agrupa e cruza os dados. O otimizador lê os dados, decide ou sugere frente às regras e executa, que pode ser manual, por botão e, no futuro, automático. Antes de sugerir, ele deve olhar o que já foi testado e se o teste foi bem feito.",
        "Anúncio responsivo é um universo de milhares de combinações. O Google decide por volume, por volta dos 100 cliques, ou por tempo, em cerca de uma semana, e a estratégia de lance muda a régua. Escreva só os títulos que tiver gatilho para escrever, de quatro a seis em geral.",
        "As próximas aulas serão do fofoqueiro, que lê os grupos de WhatsApp e traz resumos. Para isso, é preciso um chip com WhatsApp Business e uma VPS no Brasil, na Hostinger, no plano mais barato."
      ],
      executar: [
        "Escrever as regras de otimização de anúncios: premissas mínimas, régua de performance e critérios para pausar, manter ou testar.",
        "Documentar o processo completo de otimização até a volta do tema, partindo das aulas de otimização do Máquina.",
        "Pedir ao Claude o cálculo de quantas combinações o seu anúncio responsivo gera e revisar quantos títulos realmente fazem sentido.",
        "Comprar e ativar o chip com WhatsApp Business e deixar pronto o pagamento da VPS no Brasil."
      ],
      frase: "Pega uma coisa, faz muito bem feita e deixa ela rodando."
    }
  ];
  aula.mapa = {
    centro: "Construir o otimizador de campanha",
    ramos: [
      { titulo: "Auditor e otimizador", itens: ["Auditor só traz dados", "Otimizador lê, decide e executa", "Faltou dado: melhore o auditor", "No fim vira uma coisa só"] },
      { titulo: "As três fases", itens: ["Regras, cenários e exceções", "Sugestões com aprovação", "Decisões automáticas", "Uma otimização por vez"] },
      { titulo: "Termos de pesquisa", itens: ["Subproduto da palavra-chave", "Exata 90 a 100%, frase 70%, ampla 50%", "Não negativar o que vende", "Concorrente com verificação"] },
      { titulo: "Ensinar a IA", itens: ["Pedir o porquê das sugestões", "Explicar o porquê do não", "Histórico de 12 meses da MCC", "Base única com exceções por nicho"] },
      { titulo: "Otimização de anúncios", itens: ["Premissas de volume e tempo", "Índice de qualidade, não pontuação", "Pausar, manter ou testar novo", "Evitar editar o campeão"] },
      { titulo: "Local ou nuvem", itens: ["Local: mais seguro e sem API", "Nuvem: 24/7 com tokens", "Jarvis local, Jarvis Web e Alice", "Tarefas agendadas ligadas ao computador"] },
      { titulo: "Próximo passo: fofoqueiro", itens: ["Chip com WhatsApp Business", "VPS no Brasil na Hostinger", "Plano mais barato", "Resumos dos grupos de clientes"] }
    ]
  };
})();
