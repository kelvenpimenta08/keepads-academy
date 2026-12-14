// Simulado da Aula 09 (Adriano Gianini): questões de treino, diferentes das da prova.
// Os ids não podem mudar depois de publicados.
(function () {
  const aula = ((window.AULAS || {})["adriano-ia-trafego"] || {})[9];
  if (!aula) return;
  aula.simulado = [
    { id: "a9-s01", pergunta: "O Adriano compara as recomendações automáticas do Google Ads com as fases do otimizador. Qual é a comparação?",
      opcoes: ["Elas são a fase 1, porque definem as regras do anunciante", "São um auditor que, pelas regras do Google e não pelas suas, mostra o que otimizar: travadas, equivalem à fase 2; sem a trava, pulam para a fase 3 e aplicam tudo", "Não têm nada a ver com o otimizador", "São a fase 3 sempre, porque não pedem aprovação"],
      correta: 1, explicacao: "O próprio Google Ads já trabalha nessas três fases. A diferença é que, no seu otimizador, as regras são as suas." },
    { id: "a9-s02", pergunta: "No caso do cancelamento de notas fiscais geradas pela recorrência da Hotmart, por que parte da automação ainda está na fase 2?",
      opcoes: ["Porque a Hotmart não tem API", "Porque o financeiro prefere cancelar manualmente", "Porque notas fiscais não podem ser automatizadas", "Porque só vai para a fase 3 o que já foi validado com o financeiro e o fiscal; o que ele ainda está entendendo continua passando por aprovação"],
      correta: 3, explicacao: "A mesma lógica vale para a campanha: libera-se a decisão automática cenário a cenário, à medida que a regra fica validada." },
    { id: "a9-s03", pergunta: "Um aluno diz que perde horas negativando termos e não aguenta mais, mas sabe que escrever todas as regras de todas as otimizações vai levar semanas. O que o Adriano sugere?",
      opcoes: ["Fazer as fases 1 e 2 (e talvez a 3) só da negativação de termos primeiro, e depois partir para a próxima otimização", "Esperar até ter todas as regras escritas para construir qualquer tela", "Pular a fase 1 e pedir para o Claude inventar as regras", "Contratar alguém para negativar enquanto escreve as regras"],
      correta: 0, explicacao: "É o caminho de quem quer dopamina mais cedo: uma otimização de cada vez, completa." },
    { id: "a9-s04", pergunta: "Por que o Adriano diz para não contratar, se você quer alguém muito bom em Google Ads, uma pessoa que aprendeu Meta antes de Google?",
      opcoes: ["Porque o Meta não ensina nada de dados", "Porque quem vem do Meta não sabe escrever anúncio", "Porque ela traz vícios do Meta, como duplicar a campanha que parou de performar; quando funciona por acaso na primeira vez, a crença errada se reforça", "Porque o Google Ads exige certificação específica"],
      correta: 2, explicacao: "No Meta a duplicação pode funcionar. No Google Ads, das dez vezes, as dez não funcionam, mas a primeira vitória por acaso fica na cabeça." },
    { id: "a9-s05", pergunta: "O Jarvis local transcreve os vídeos do canal com o Whisper instalado na máquina. Por que o Adriano não levou isso para a nuvem?",
      opcoes: ["Porque o Whisper não funciona na nuvem", "Porque a nuvem é proibida para conteúdo de YouTube", "Porque o que o computador faz com programas instalados nem sempre vai de graça para a nuvem; para usar duas vezes por semana, não compensava o custo", "Porque o computador local é mais rápido que qualquer servidor"],
      correta: 2, explicacao: "O computador local faz muita coisa sem custo extra. Na nuvem, tudo isso precisaria ser construído e pago." },
    { id: "a9-s06", pergunta: "Depois de restaurar o Mac pelo backup do Time Machine, o Adriano precisou refazer algo no Claude. O quê, e por quê?",
      opcoes: ["As tarefas agendadas, porque ficam associadas ao computador: basta desmarcar e marcar de novo para renovar a associação", "Todas as Skills, porque o backup não salva arquivos .md", "As conexões de API, porque expiram a cada restauração", "Nada, o Claude não guarda nada localmente"],
      correta: 0, explicacao: "Foi uma das poucas coisas a refazer. Mesmo assim, a viagem mostrou o lado ruim de depender da máquina local." },
    { id: "a9-s07", pergunta: "Um aluno quer sempre preencher os 15 títulos do anúncio responsivo “porque o Google deixa”. O que o Adriano responde?",
      opcoes: ["Está certo: quanto mais títulos, melhor o índice de qualidade", "Preencha os 15 e deixe o Google escolher", "Use sempre exatamente 3 títulos", "Só escreva o que tiver gatilho para escrever: em geral de quatro a seis títulos, oito se houver o que dizer; no pior cenário, quatro títulos e uma descrição"],
      correta: 3, explicacao: "Quinze títulos são quinze formas realmente diferentes de falar do que você vende? Raramente. E 15 títulos com 4 descrições já viram milhares de combinações." },
    { id: "a9-s08", pergunta: "Você anuncia apartamentos e quer falar ao mesmo tempo com quem vai morar e com investidor no mesmo anúncio. Qual é o problema?",
      opcoes: ["Nenhum, porque o anúncio responsivo resolve sozinho", "Falando com todo mundo você não fala com ninguém e ainda prejudica o índice de qualidade; se é para investidor, a cópia é para investidor, então é melhor separar", "O Google proíbe dois públicos no mesmo anúncio", "Só é problema na correspondência ampla"],
      correta: 1, explicacao: "Os ângulos são travados pela persona." },
    { id: "a9-s09", pergunta: "Por que o Adriano diz que o otimizador de Google Ads dá muito mais trabalho que o de Meta?",
      opcoes: ["Porque o Meta não permite automação", "Porque o Meta exige mais regras de política", "Porque no Meta o Claude não tem acesso aos dados", "Porque o Google tem muitas alavancas (termos, palavras-chave, anúncios, correspondência, lance, demografia), enquanto no Meta com CBO, Advantage+ e Andromeda a otimização é basicamente criativo, página, verba e duplicação"],
      correta: 3, explicacao: "Em Meta, no jogo atual, tudo é criativo e página. No Google, cada detalhe precisa de regra e exceção." },
    { id: "a9-s10", pergunta: "Ao definir a régua de performance do otimizador, o Adriano citou a régua de proteção da própria empresa. Como ela funciona?",
      opcoes: ["Gastar no máximo 50% do faturamento em mídia", "Não há régua: cada campanha é avaliada sozinha", "Gastar no máximo 10% do faturamento em verba (um retorno de 10 vezes), sabendo que há clientes em que dá para trabalhar com 5 ou 6; por isso a régua pode ser própria ou do cliente", "Usar sempre a régua do Google para todos os clientes"],
      correta: 2, explicacao: "Um cliente de margem apertada é mais exigente; um de margem maior, menos. A regra precisa saber de qual régua partir." },
    { id: "a9-s11", pergunta: "Você está em dúvida se cria um otimizador de anúncio e outro separado de extensões. Qual foi o critério do Adriano?",
      opcoes: ["Se houver risco de o otimizador de extensão seguir uma regra que vá contra o anúncio, é melhor um pacote só, já que extensão é extensão de anúncio", "Sempre separar, porque extensão é outra campanha", "Nunca otimizar extensões", "Deixar as extensões para as recomendações automáticas do Google"],
      correta: 0, explicacao: "Pode separar, mas a otimização continua sendo de anúncio." },
    { id: "a9-s12", pergunta: "Por que o Adriano insiste em construir o otimizador “impecável”, mesmo que leve um mês?",
      opcoes: ["Porque a mentoria exige entrega perfeita", "Porque essa é a cadeira que permite dobrar a quantidade de clientes; depois de pronta, a liberdade é enorme e quase permanente", "Porque o Claude só aceita projetos terminados", "Porque o cliente paga mais por agente impecável"],
      correta: 1, explicacao: "Ele resolve cada problema da melhor forma possível para que nunca mais seja um problema." }
  ];
})();
