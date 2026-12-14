// Simulado da Aula 10 (Adriano Gianini): questões de treino, diferentes das da prova.
// Os ids não podem mudar depois de publicados.
(function () {
  const aula = ((window.AULAS || {})["adriano-ia-trafego"] || {})[10];
  if (!aula) return;
  aula.simulado = [
    { id: "a10-s01", pergunta: "O fofoqueiro aponta que, de dois vendedores do time, um segue o playbook e converte 40%, e o outro não segue e converte 20%. Que tipo de uso é esse?",
      opcoes: ["Disparo ativo de mensagens de venda", "Recuperação de carrinho abandonado", "Uso passivo: a IA só lê as conversas e compara o atendimento com o playbook", "Integração com o CRM via API oficial"],
      correta: 2, explicacao: "Nesse nível ele não manda nada: lê, guarda e você decide o que fazer com a informação." },
    { id: "a10-s02", pergunta: "Um aluno diz que vai deixar o fofoqueiro para daqui a alguns meses, porque “dá para exportar as conversas depois”. Qual é o alerta do Adriano?",
      opcoes: ["Numa dessas você troca de chip, não exporta ou não faz backup diário e perde o histórico; acumular dados desde já é o mais barato", "Que exportar conversas é proibido pelo WhatsApp", "Que a exportação só funciona na API oficial", "Nenhum: exportar depois dá o mesmo resultado"],
      correta: 0, explicacao: "Até dá para fazer no futuro, desde que você tenha todo o histórico exportado. Na prática, quase ninguém tem." },
    { id: "a10-s03", pergunta: "Por que o fofoqueiro precisa de uma VPS em vez de rodar no seu computador?",
      opcoes: ["Porque o Claude não roda no Windows", "Porque a VPS dispensa o chip", "Porque a VPS libera a API oficial de graça", "Porque ele simula um WhatsApp Web que precisa ficar aberto o tempo todo; no seu computador, isso é viver numa prisão"],
      correta: 3, explicacao: "É melhor pagar uma VPS do que ficar à mercê de um computador ligado só para isso." },
    { id: "a10-s04", pergunta: "A Andréia comprou o chip correndo no almoço. Qual WhatsApp deve ser instalado nele para o fofoqueiro?",
      opcoes: ["O WhatsApp normal, porque é mais leve", "O WhatsApp Business, porque o número pessoal tem mais restrições", "Qualquer um, tanto faz", "Nenhum: o chip vai direto para a VPS"],
      correta: 1, explicacao: "“Não baixem o WhatsApp normal”: compra o número, baixa o Business e transforma em Business." },
    { id: "a10-s05", pergunta: "Qual destas tarefas NÃO foi citada como função do Mensageiro do Adriano?",
      opcoes: ["Enviar o login de acesso pelo WhatsApp depois da compra", "Tentar recuperar carrinho abandonado e compra recusada", "Ler os grupos de mentoria e apontar mentorados em risco", "Tentar o upsell depois de uma compra"],
      correta: 2, explicacao: "Ler os grupos é o papel do fofoqueiro. O Mensageiro é ativo e faz trabalho de venda." },
    { id: "a10-s06", pergunta: "Para os disparos por e-mail que complementam o WhatsApp, qual serviço o Adriano disse usar?",
      opcoes: ["Resend", "Hostinger", "Datacrazy", "Hotmart"],
      correta: 0, explicacao: "Ele conheceu o Resend logo de cara e nem perdeu tempo procurando outros." },
    { id: "a10-s07", pergunta: "O Adriano sugeriu transformar um número dado à IA em “porta de entrada”. Qual exemplo ele deu?",
      opcoes: ["Usar o número para responder concorrentes", "Usar o número só para receber boletos", "Migrar tudo para o Telegram, que é o canal principal", "Mandar um áudio pedindo para criar eventos, convidar as pessoas e lembrar um dia e uma hora antes, como uma secretária"],
      correta: 3, explicacao: "O Telegram tem bots e é mais flexível, mas, nas palavras dele, é lugar que a gente só vai quando o WhatsApp bloqueia." },
    { id: "a10-s08", pergunta: "Mesmo sendo de tráfego, o Adriano admite dificuldade com uma parte da API oficial. Qual?",
      opcoes: ["Escrever as mensagens de venda", "A configuração: é um processo quase impossível de decorar, ele pede ao Claude o passo a passo toda vez e às vezes pede ajuda a um colega", "Pagar as mensagens Utility", "Ler os relatórios de entrega"],
      correta: 1, explicacao: "É boba de fazer, mas chata de achar, e exige acesso à BM do cliente." },
    { id: "a10-s09", pergunta: "Ao checar o CRM de um cliente para uso com IA, quais são as duas coisas que o Adriano pede ao Claude para confirmar na API?",
      opcoes: ["Preço por usuário e número de integrações", "Se tem aplicativo de celular e se tem chat interno", "Se permite adicionar números de API oficial do WhatsApp e se dá para acessar todas as conversas pela própria API", "Se tem dashboard e se exporta para planilha"],
      correta: 2, explicacao: "Quando ele contratou o CRM dele, ler as conversas pela API foi uma premissa." },
    { id: "a10-s10", pergunta: "Num grupo de mentoria com muitas dúvidas repetidas, o que o fofoqueiro poderia fazer antes de qualquer resposta?",
      opcoes: ["Ver se alguém já fez aquela pergunta e, se já, responder com base no playbook montado a partir das dúvidas anteriores", "Apagar as perguntas repetidas", "Silenciar o grupo por um dia", "Encaminhar tudo para o mentor responder"],
      correta: 0, explicacao: "Tudo o que já foi perguntado vira um grande playbook." },
    { id: "a10-s11", pergunta: "Na instalação do Vinícius, o Claude encheu a resposta de alertas sobre ler conversas de consumidores. Que orientação de contexto o Adriano deu?",
      opcoes: ["Ignorar o Claude e instalar outro programa", "Desistir dos números comerciais", "Mudar o pedido para ler só grupos", "Dar mais contexto, ditando se quiser: todos os números são dele, são comerciais e não há nada restrito ou sensível de LGPD; a decisão final é dele"],
      correta: 3, explicacao: "O Claude está fazendo o trabalho dele ao alertar. Com uma frase só, falta contexto." },
    { id: "a10-s12", pergunta: "Por que o Adriano tem hoje tantas ideias de uso para o fofoqueiro?",
      opcoes: ["Porque comprou um pacote de ideias pronto", "Porque começou com um problema simples (saber se havia mentorado em risco sem pedir relatório) e, usando, as outras ideias foram surgindo naturalmente", "Porque o arquivo instalador já vem com cem funções", "Porque copiou o CRM de um amigo"],
      correta: 1, explicacao: "Ele também lembra que o mais difícil foi alguém ter a ideia; depois, um amigo mandou um arquivo pronto para o Claude dele." }
  ];
})();
