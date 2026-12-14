// Simulado da Aula 08 (Adriano Gianini): questões de treino, diferentes das da prova.
// Os ids não podem mudar depois de publicados.
(function () {
  const aula = ((window.AULAS || {})["adriano-ia-trafego"] || {})[8];
  if (!aula) return;
  aula.simulado = [
    { id: "a8-s01", pergunta: "O Adriano dividiu a mentoria em momentos. O que caracteriza o momento atual, tratado na Aula 8?",
      opcoes: ["A falta de conhecimento técnico sobre IA", "A descoberta dos cérebros, que permitem fazer algo sem saber", "A trava de planejar processos grandes: as dúvidas técnicas sumiram e muitos perceberam que trabalham de forma artesanal", "A escolha do melhor modelo de IA"],
      correta: 2, explicacao: "Primeiro é preciso corrigir esse problema de processo para depois transformá-lo em agente semiautomático ou automático." },
    { id: "a8-s02", pergunta: "Você não sabe descrever o seu próprio jeito de otimizar campanhas. Que alternativa o Adriano citou para extrair o processo?",
      opcoes: ["Deixar a IA assistir gravações da sua tela para entender como você faz, do mesmo jeito que ela aprende a editar assistindo", "Copiar o processo de outro gestor sem adaptar", "Esperar o processo surgir com o tempo", "Pedir ao cliente para escrever"],
      correta: 0, explicacao: "Os caminhos são vários: escrever, observar a si mesmo ou deixar a IA observar. Escolha o melhor para você." },
    { id: "a8-s03", pergunta: "Na análise de anúncios da auditoria, além das políticas do Google Ads, o que o Adriano pediu para verificar?",
      opcoes: ["Só a taxa de cliques de cada anúncio", "A quantidade de caracteres de cada título", "O horário em que cada anúncio rodou", "Se o anúncio está coerente com o site (o caminho inverso da análise do site), se é direto e objetivo e se há títulos repetidos ou desnecessários"],
      correta: 3, explicacao: "O site é avaliado pela coerência com o anúncio e o anúncio pela coerência com o site: a mesma coisa, só que no sentido reverso." },
    { id: "a8-s04", pergunta: "Na parte técnica do site, quais pontos o Adriano quer que a IA avalie?",
      opcoes: ["Só a cor dos botões", "Se os botões funcionam, se o tempo de carregamento segue os padrões atuais e se a página é totalmente responsiva", "Quantas páginas o site tem", "Se o site está no topo do orgânico"],
      correta: 1, explicacao: "Sem critérios, a IA não tem como dizer se o site está ou não alinhado à campanha. É preciso dizer o que olhar." },
    { id: "a8-s05", pergunta: "Você quer uma versão web da sua planilha de análise de funil. Pelo princípio do contexto, tarefa e resultado, qual é o caminho mais curto?",
      opcoes: ["Descrever em detalhes cada coluna e cor", "Subir a planilha como exemplo e pedir: “transforma isso numa página web”", "Desenhar o layout à mão antes", "Pedir ao Claude que imagine uma planilha parecida"],
      correta: 1, explicacao: "Se você já tem um exemplo do que quer, não perca tempo descrevendo: mande o exemplo." },
    { id: "a8-s06", pergunta: "Na auditoria do Valdimir, a IA não testou o envio real dos formulários para não gerar lead falso. O que isso ensina?",
      opcoes: ["Que a IA não consegue testar sites", "Que teste de formulário é proibido", "Que é preciso trocar de modelo", "Que tudo o que você não especifica, ela decide por você; dá para escrever a regra, como clicar no botão de WhatsApp e ver se a conversa abre"],
      correta: 3, explicacao: "Ela decide pelo que já sabe das suas preferências, e o modelo usado também influencia a decisão." },
    { id: "a8-s07", pergunta: "Por que o Adriano proíbe VPS internacional para o número do fofoqueiro?",
      opcoes: ["Porque o WhatsApp vê o número logado no Brasil e, ao mesmo tempo, em outro país, e pode banir", "Porque é mais cara", "Porque não roda o Whisper", "Porque a LGPD proíbe servidores fora do Brasil"],
      correta: 0, explicacao: "A VPS nacional e barata simula um navegador logado sem levantar suspeita." },
    { id: "a8-s08", pergunta: "O fofoqueiro aponta que um mentorado parou de mandar perguntas no grupo há duas semanas. Por que isso, sozinho, não prova que ele está desengajado?",
      opcoes: ["Porque o fofoqueiro erra a contagem", "Porque perguntas no grupo não importam", "Porque pode não haver atividade passada no período ou ele pode preferir tirar dúvidas ao vivo; usar só um ângulo pode levar a uma conclusão errada", "Porque só a CS pode avaliar engajamento"],
      correta: 2, explicacao: "O sinal é um alerta, não uma conclusão. É preciso cruzar com outros ângulos." },
    { id: "a8-s09", pergunta: "O Henrique alertou o Adriano sobre um detalhe ao escrever os termos de uso da IA dele. Qual?",
      opcoes: ["Que não é preciso termo nenhum para IA", "Que basta copiar os termos de outro app", "Que os dados devem ser apagados toda semana", "Que há compras de dezenas de países, e a lei de dados do país do comprador pode ser outra; por isso eles decidiram cobrir as duas regras"],
      correta: 3, explicacao: "Com a IA, a execução do serviço acontece onde o usuário está. Foram para o plano mais seguro." },
    { id: "a8-s10", pergunta: "Alguém diz que não dá para a IA pré-responder os e-mails da empresa “porque levaria meses treinar o tom de voz”. Qual foi a resposta do Adriano?",
      opcoes: ["Que é preciso contratar um redator para escrever exemplos", "Que a IA deve responder e enviar sozinha desde o primeiro dia", "Mandar a IA ler o histórico de e-mails, descartar a época de quem respondia mal, aprender com quem respondia bem e marcar alerta jurídico para alguém revisar", "Que e-mail não se automatiza"],
      correta: 2, explicacao: "Com milhares de e-mails na história da empresa, não há o que treinar à mão. Você só lê se a resposta está certa." },
    { id: "a8-s11", pergunta: "A sua auditoria traz em cada item um texto “do tamanho de uma redação”. O que o Adriano prefere?",
      opcoes: ["Um resumo de uma frase, não de um parágrafo, e um botão de diagnóstico completo para quem quiser ler mais", "Texto longo, porque é mais seguro", "Nenhum texto, só números", "Áudio em vez de texto"],
      correta: 0, explicacao: "Se é para ler tudo aquilo, ele mesmo teria feito. Quanto mais essencial, melhor." },
    { id: "a8-s12", pergunta: "Como o Adriano define a consultoria que ele voltou a oferecer, em contraste com a gestão de uma agência?",
      opcoes: ["Um serviço contínuo e sem prazo", "Algo com começo, meio e fim: entra, gera muito valor e sai, cobrando bem; virar gestão encareceria o ticket sem resultados extraordinários contínuos", "Um curso gravado", "Uma assinatura mensal de relatórios"],
      correta: 1, explicacao: "Depois do salto inicial, o resultado tende a estabilizar, que é o jogo natural. Por isso a consultoria tem prazo de validade." }
  ];
})();
