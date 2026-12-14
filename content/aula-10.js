// Mentoria Adriano Gianini (Agentes de IA para Tráfego Pago): conteúdo da Aula 10,
// extraído da transcrição completa da aula.
// Os ids (a10-...) não podem mudar depois que a equipe começar a estudar,
// porque o progresso de cada card fica salvo pelo id.
window.AULAS = window.AULAS || {};
window.AULAS["adriano-ia-trafego"] = window.AULAS["adriano-ia-trafego"] || {};
window.AULAS["adriano-ia-trafego"][10] = {
  numero: 10,
  titulo: "O fofoqueiro: a IA lendo o WhatsApp",
  resumo: "O conceito do fofoqueiro (um chip de WhatsApp dado à IA para ler grupos e conversas), seus usos em atendimento, comercial, retenção e conteúdo, os cuidados com volume de envio e a instalação ao vivo com chip Business, VPS brasileira e o arquivo instalador; além do Mensageiro com API oficial, dos limites do CRM e dos casos da turma, preparando a próxima aula do otimizador.",

  flashcards: [
    { id: "a10-c01", pergunta: "O que é o fofoqueiro?", resposta: "Um número de WhatsApp (um chip) que você dá para a sua IA. Onde esse chip estiver inserido, nos grupos ou nas conversas do próprio número, ela lê tudo. O Adriano compara a um conceito de onipresença: o chip vira os seus olhos." },
    { id: "a10-c02", pergunta: "O que daria para descobrir lendo todos os grupos de WhatsApp do time e dos clientes?", resposta: "Se alguém atende bem e na velocidade certa, se o vendedor segue o playbook de vendas, se o CS segue o playbook de atendimento, um resumo do dia, as mensagens que mais geram vendas e aquelas em que as pessoas param de responder." },
    { id: "a10-c03", pergunta: "Qual foi o exemplo dos dois vendedores?", resposta: "Todo dia a IA pode avisar: “você tem dois vendedores; um segue o playbook e o outro ignora totalmente”. E, coincidentemente, o que segue está com 40% de taxa de conversão e o que não segue, com 20%." },
    { id: "a10-c04", pergunta: "O que significa usar o fofoqueiro de forma passiva?", resposta: "Ele só lê. Guarda as informações e você decide o que fazer com elas: um resumo do assunto da semana, um alerta quando o grupo fica silencioso etc. Os áudios também podem ser transcritos." },
    { id: "a10-c05", pergunta: "Como o fofoqueiro poderia ajudar num grupo de mentoria?", resposta: "Pegando tudo o que já foi perguntado e transformando num grande playbook. A cada nova pergunta, antes de qualquer coisa, ele verifica se alguém já perguntou e, se já, responde." },
    { id: "a10-c06", pergunta: "Por que atender o cliente num grupo e não no privado?", resposta: "Porque no grupo dá para colocar o chip lá dentro. E um ID no nome de cada grupo facilita a referência: em vez de explicar qual é o grupo, você cita o ID." },
    { id: "a10-c07", pergunta: "Que análise de cancelamento o fofoqueiro permite?", resposta: "Pedir: “dá uma olhada neste grupo e naquele e compara o que eu fiz de errado, já que este cliente cancelou e aquele não”. Ou ver como alguém do time atendeu nos últimos seis meses." },
    { id: "a10-c08", pergunta: "Qual é, segundo o Adriano, “a mais barata de todas” as aplicações?", resposta: "Começar a acumular dados. Dá para analisar no futuro exportando o histórico, mas numa dessas você troca de chip, não exporta ou não faz backup diário, e perde tudo." },
    { id: "a10-c09", pergunta: "O que aconteceu quando o chip do Jarvis passou de duas para quatro mensagens por dia?", resposta: "O chip foi bloqueado. As duas mensagens diárias (uma em cada grupo de mentores, com as dúvidas sem resposta há mais de três dias) nunca deram problema; quando ele somou as notificações de notas fiscais, chegando a quatro por dia, bloqueou." },
    { id: "a10-c10", pergunta: "Se o fofoqueiro for responder clientes (“como está hoje?”), quais são os cuidados?", resposta: "Volume. O cliente ansioso pode perguntar a cada hora: dá para limitar a uma vez por dia. Com 10, 20 ou 30 clientes, o Adriano já pensaria em API oficial, com mensagens Utility (a mais barata), ou testaria com um chip bem aquecido." },
    { id: "a10-c11", pergunta: "O que é o Mensageiro do Adriano?", resposta: "Um vendedor ativo, na API oficial: comprou o curso, recebe o login de acesso pelo WhatsApp; abandonou o carrinho ou teve a compra recusada, ele tenta recuperar; comprou qualquer produto, ele tenta o upsell. Tudo automático." },
    { id: "a10-c12", pergunta: "Qual resultado do Mensageiro o Adriano mostrou no funil de VSL?", resposta: "De um funil que vendeu cerca de 40 mil, uns 6 mil vieram da recuperação. Construir custou uma tarde; a parte trabalhosa é escrever a copy e a sequência das mensagens." },
    { id: "a10-c13", pergunta: "Que serviço o Adriano usa para os disparos por e-mail?", resposta: "O Resend. Ele conheceu logo de cara, ficou nele e nem perdeu tempo procurando outros." },
    { id: "a10-c14", pergunta: "O fofoqueiro usa API oficial do WhatsApp?", resposta: "Não. O Adriano não usa nenhuma (nem Evolution, nem Z-API). O fofoqueiro simula o WhatsApp Web e, por isso, precisa de um WhatsApp Web aberto o tempo todo." },
    { id: "a10-c15", pergunta: "Por que o chip do fofoqueiro precisa ser WhatsApp Business?", resposta: "Porque o número pessoal tem mais restrições. Compra o chip, baixa o WhatsApp Business (não o normal) e transforma o número em Business." },
    { id: "a10-c16", pergunta: "Por que hospedar numa VPS e por que brasileira?", resposta: "Porque deixar o WhatsApp Web aberto no seu computador o tempo todo é “viver numa prisão”; a VPS emula esse WhatsApp Web. E precisa ser brasileira por causa da Meta: nada de Vercel ou servidor internacional. Ele recomenda a Hostinger, no plano mais barato se for só para isso." },
    { id: "a10-c17", pergunta: "Quais são os dois passos para instalar o fofoqueiro?", resposta: "1) Dar o contexto do viés: analisar o comercial, os grupos de clientes, trazer ideias de conteúdo ou tudo. 2) Dizer que você tem um arquivo instalador criado por outro Claude que já roda, anexar e pedir que siga, perguntando o que você quer e o que não quer. Depois é só seguir." },
    { id: "a10-c18", pergunta: "O que acontece depois que o Claude começa a instalação?", resposta: "Ele pede a VPS (e os acessos), instala o que precisa, emula o WhatsApp Web e termina com um QR Code: no WhatsApp, em dispositivos conectados, você escaneia. Depois vem a prototipagem da parte visual, do jeito que você quiser." },
    { id: "a10-c19", pergunta: "Qual é o cuidado com o QR Code quando o número é do cliente?", resposta: "O QR Code tem duração. Gere no momento em que o cliente puder escanear; se você mandar e ele escanear uma hora depois, vai dar errado." },
    { id: "a10-c20", pergunta: "Dá para escolher o que o fofoqueiro lê?", resposta: "Sim, você controla o chip na construção: pode pedir para ler só as conversas diretas e nada de grupo, ou só os grupos e nada das diretas." },
    { id: "a10-c21", pergunta: "Para que o Adriano monitora expressões como “tá pago” nos grupos?", resposta: "Para contar quantas vezes saíram e entender o que ele entregou na mentoria ou na aula que gerou o sentimento de “valeu o investimento”. Às vezes você tem um ouro na mão, algo que acha bobo, e esquece do elogio do cliente; o fofoqueiro transforma isso em relatório." },
    { id: "a10-c22", pergunta: "Como usar o fofoqueiro na retenção de clientes?", resposta: "Definindo o padrão de cliente indo para cancelamento (quem fala todo dia passou três dias calado, quem disse “estou insatisfeito”) e pedindo um WhatsApp na hora, com o grupo e o cliente. Poucas notificações assim não dão bloqueio." },
    { id: "a10-c23", pergunta: "Como o Daniel usou o fofoqueiro para rastrear vendas pelo WhatsApp?", resposta: "Antes o cliente preenchia uma planilha para subir ao Google. Agora o agente identifica na conversa a marcação de “pedido confirmado” com o valor, lança na planilha e envia a conversão ao Google e ao Meta. Dá até para ler só as conversas que chegam de anúncio." },
    { id: "a10-c24", pergunta: "Que “bônus” comercial o Daniel encontrou num cliente?", resposta: "Numa loja de colchões, descobriu que o comercial demorava duas horas para responder um lead. Também passou a identificar padrões do que vende e do que não vende e onde o cliente erra na venda." },
    { id: "a10-c25", pergunta: "Um CRM com IA faz o mesmo que o fofoqueiro?", resposta: "Sim e não. Se a API do CRM inclui as conversas, dá para ler tudo o que passa pelo WhatsApp conectado. Mas o CRM não tem um chip para você colocar em grupos. E nem toda API é completa: às vezes uma parte do sistema tem API e outra não." },
    { id: "a10-c26", pergunta: "Dá para usar no fofoqueiro um número cadastrado na API oficial?", resposta: "Não. Depois de cadastrado na API oficial, o número não funciona mais no WhatsApp normal nem no Business, então não há aparelho para emular. A leitura tem de vir pela API, da Meta ou do CRM." },
    { id: "a10-c27", pergunta: "Como um número dado à IA pode virar “porta de entrada”?", resposta: "Você manda um áudio: “tenho cinco eventos semana que vem, cria, põe na agenda, convida todo mundo e manda lembrete um dia antes e uma hora antes”. Vira um trabalho de secretária. Dá para fazer no Telegram, que tem bots, mas “é um lugar que a gente só vai quando o WhatsApp bloqueia”." },
    { id: "a10-c28", pergunta: "Qual é o filtro do Adriano antes de construir uma ideia com o time?", resposta: "“Vamos fazer isso? Você vai cuidar todos os dias? Vai olhar?” Se a resposta é não, não constrói, para não ficar um monte de Frankenstein solto. Se depois de pronto você vai jogar fora, não perca tempo." },
    { id: "a10-c29", pergunta: "O que é a Patrícia, do Victor?", resposta: "Um agente de vendas de camisetas personalizadas, formado por vários agentes: atendimento, edição de imagem para o mockup e todo o trâmite da venda, inclusive conferir o Pix. Tem supervisores e um gerente de processo corrigindo; chegou perto de 17% de conversão, contra 12% a 13% dos vendedores humanos, com cerca de 350 atendimentos por dia." },
    { id: "a10-c30", pergunta: "Por que o fofoqueiro entrou antes do otimizador?", resposta: "Para dar tempo de cada um organizar o próprio processo de otimização, já que cada otimizador é diferente. Quem chegar à próxima aula sem processo vai entender a construção, mas não vai conseguir fazer a sua." }
  ],

  // Prova teórica (nível difícil, situações práticas). "correta" é o índice da opção certa;
  // a ordem das opções é embaralhada a cada tentativa.
  prova_teorica: [
    { id: "a10-t01", pergunta: "Um gestor atende seus 10 clientes no privado do próprio WhatsApp e quer que a IA analise a qualidade desse atendimento com o fofoqueiro. Que ajuste a aula sugere?",
      opcoes: ["Atender cada cliente num grupo com o chip do fofoqueiro dentro e com um ID no nome do grupo, para facilitar a referência", "Pedir a cada cliente que encaminhe as conversas por e-mail toda semana", "Trocar o WhatsApp por um CRM antes de qualquer análise", "Nenhum: o fofoqueiro lê qualquer conversa do WhatsApp de qualquer pessoa"],
      correta: 0, explicacao: "O grupo existe para o chip “espião” entrar e ler. Se o número usado no atendimento fosse o próprio chip do fofoqueiro, aí não precisaria de grupo." },
    { id: "a10-t02", pergunta: "O seu fofoqueiro manda duas mensagens por dia em dois grupos sem problema. Você decide incluir também avisos de notas fiscais, chegando a quatro mensagens diárias. O que a experiência do Adriano indica?",
      opcoes: ["Nada muda, porque o fofoqueiro foi feito para disparar", "Risco real de bloqueio: com quatro mensagens por dia, o chip dele foi bloqueado", "O WhatsApp só bloqueia a partir de cem mensagens por dia", "O bloqueio só acontece em número pessoal, nunca no Business"],
      correta: 1, explicacao: "Só ler não dá problema. O cuidado é o volume de envio, conforme o uso cresce." },
    { id: "a10-t03", pergunta: "Você quer que o fofoqueiro responda automaticamente quando um dos seus 30 clientes perguntar no grupo “como está hoje?”. Qual é a recomendação?",
      opcoes: ["Liberar sem limite, porque o cliente gosta de resposta rápida", "Desistir, porque é impossível automatizar respostas no WhatsApp", "Limitar a pergunta a uma vez por dia e, com esse volume, já pensar em API oficial com mensagens Utility, ou testar num chip bem aquecido", "Usar o próprio número pessoal, que tem menos restrições"],
      correta: 2, explicacao: "Um cliente ansioso pode perguntar a cada hora. Com dezenas de clientes, o volume de mensagens pode bloquear o chip não oficial." },
    { id: "a10-t04", pergunta: "O Flávio quer instalar o fofoqueiro numa VPS que já hospeda vários sites, inclusive o de um órgão público, e que já caiu uma vez. O que foi recomendado?",
      opcoes: ["Instalar ali mesmo, porque o fofoqueiro não consome nada", "Instalar no computador pessoal e deixá-lo ligado", "Migrar todos os sites para a Vercel antes", "Contratar uma VPS pequena só para isso; e, se for usar a atual por ora, pedir ao Claude que prepare a instalação como módulo para trocar de VPS depois"],
      correta: 3, explicacao: "A estrutura do fofoqueiro pode conflitar com o servidor, e a adaptação manual dá mais trabalho e põe em risco um servidor que já caiu." },
    { id: "a10-t05", pergunta: "Um aluno já usa Vercel para tudo e quer subir o fofoqueiro lá. Pelo que o Adriano disse, qual é o problema?",
      opcoes: ["O número precisa estar numa VPS brasileira por causa da Meta; não use Vercel nem servidor internacional", "Nenhum, a Vercel é a opção recomendada", "A Vercel é cara demais para um projeto pequeno", "A Vercel não roda Claude Code"],
      correta: 0, explicacao: "A restrição não é do Claude: é da Meta. Ele recomenda a Hostinger, no plano mais barato se for só para isso." },
    { id: "a10-t06", pergunta: "O cliente do Markus atende os leads num número conectado à API oficial via CRM. O Markus quer escanear esse mesmo número no fofoqueiro. O que o Adriano respondeu?",
      opcoes: ["Basta escanear o QR Code no aparelho do cliente", "Não dá: depois de cadastrado na API oficial, o número não roda mais no WhatsApp normal nem no Business; a leitura tem de vir pela API da Meta ou do CRM", "Precisa descadastrar o número da API e voltar ao Business", "Precisa migrar o cliente para o Telegram"],
      correta: 1, explicacao: "O Adriano descobriu isso quando tentou, sem sucesso, instalar no Business um número que estava cadastrado como API oficial." },
    { id: "a10-t07", pergunta: "O Felipe pergunta se conectar a IA ao CRM do cliente substitui o fofoqueiro. Qual é a resposta mais precisa?",
      opcoes: ["Sim, sempre, porque todo CRM tem API completa", "Não, porque o CRM nunca guarda conversas", "Em parte: se a API do CRM incluir as conversas, dá para ler o WhatsApp conectado, mas o CRM não tem um chip para entrar em grupos", "Sim, desde que o CRM custe mais de 59 reais por mês"],
      correta: 2, explicacao: "O CRM tem o chip dele, mas não é um chip seu para colocar onde quiser. E a parte de conversas precisa estar na API, porque nem toda API é completa." },
    { id: "a10-t08", pergunta: "O Vinícius tem três canais (e-commerce na API oficial, balcão e atacado no Business). Ao receber o arquivo instalador, o Claude disse que o fofoqueiro não serviria. O que o Adriano orientou?",
      opcoes: ["Desistir e voltar a ler as conversas manualmente", "Instalar só no número do e-commerce, que tem mais mensagens", "Criar um grupo por cliente para cada canal", "Dar um passo atrás: explicar que quer expandir a ideia para três números, conectar primeiro os dois Business e deixar a API oficial por último, e só depois construir"],
      correta: 3, explicacao: "O arquivo base era de um chip só. A regra: separar a conexão dos números do que você vai construir." },
    { id: "a10-t09", pergunta: "A Camille faz sozinha todo o atendimento e ainda não sabe se precisa do fofoqueiro agora. Qual é o critério do Adriano?",
      opcoes: ["Só construir se aquilo vai virar ação: a análise de fora ajuda, porque ninguém admite que atende mal, mas se ninguém vai cuidar todo dia, não construa", "Construir sempre, porque todo aprendizado se paga", "Construir só quando tiver mais de 30 clientes", "Esperar o Claude lançar um fofoqueiro oficial"],
      correta: 0, explicacao: "Ele está bloqueando ideias que viram Frankenstein solto. Se depois de pronto você vai jogar fora, não perca tempo." },
    { id: "a10-t10", pergunta: "A Camille quer usar o número dos anúncios para montar uma sequência de follow-up dos leads sem depender dela. O que o Adriano disse?",
      opcoes: ["Que isso é o fofoqueiro passivo, sem nenhum risco", "Que isso é o Mensageiro: com envio ativo, vá de API oficial, e o maior desafio é conseguir aprovar as mensagens como Utility", "Que follow-up automático é proibido pela Meta", "Que o ideal é fazer por e-mail, nunca por WhatsApp"],
      correta: 1, explicacao: "Disparar com chip não oficial arrisca bloqueio. Algumas mensagens a Meta não aprova como Utility, porque percebe que é marketing." },
    { id: "a10-t11", pergunta: "O Victor conta que a Patrícia chegou a cerca de 17% de conversão, contra 12% a 13% dos vendedores humanos. Que pergunta o Adriano fez questão de fazer?",
      opcoes: ["Qual modelo de IA ela usa", "Quanto custa a assinatura do Claude", "Sobre qual volume: 15% de 60 atendimentos é uma coisa; 17% de 350 é outra", "Se os clientes sabem que falam com uma IA"],
      correta: 2, explicacao: "Taxa de conversão sem volume não diz muito. A capacidade de atendimento dela é o que impressiona." },
    { id: "a10-t12", pergunta: "Um cliente do Daniel precisava preencher uma planilha com as vendas do WhatsApp para alimentar as conversões no Google. Como o fofoqueiro mudou isso?",
      opcoes: ["O cliente passou a mandar a planilha por áudio", "O Daniel passou a preencher a planilha manualmente", "O Google passou a ler o WhatsApp direto", "O agente identifica na conversa a marcação de “pedido confirmado” com o valor, lança na planilha e envia a conversão ao Google e ao Meta"],
      correta: 3, explicacao: "O cliente recebe um documento explicando tudo, aceita e escaneia. Dá até para ler só as conversas que vêm de anúncio." },
    { id: "a10-t13", pergunta: "Você quer saber antes do cliente cancelar. Como a aula sugere usar o fofoqueiro nos grupos?",
      opcoes: ["Definir o padrão de cliente indo para cancelamento (quem fala todo dia sumiu por três dias, quem diz “estou insatisfeito”) e receber um WhatsApp na hora com o grupo e o cliente", "Mandar uma pesquisa de satisfação diária em todos os grupos", "Ler todos os grupos pessoalmente uma vez por semana", "Esperar o relatório mensal do CRM"],
      correta: 0, explicacao: "Poucas notificações assim não dão bloqueio. Quem entra em grupo de cliente, no fundo, entra para monitorar problema." },
    { id: "a10-t14", pergunta: "Você vai conectar o WhatsApp de um cliente ao fofoqueiro. Gera o QR Code, manda por mensagem e ele escaneia uma hora depois. O que acontece?",
      opcoes: ["Funciona normalmente, o QR Code vale por um dia", "Dá errado: o QR Code tem duração, então gere no momento em que o cliente puder escanear", "Funciona só se o cliente estiver no Wi-Fi", "Funciona, mas conecta só os grupos"],
      correta: 1, explicacao: "Combine com o cliente para fazer isso ao mesmo tempo." },
    { id: "a10-t15", pergunta: "Um prestador de serviço quer descobrir qual parte da entrega faz o cliente sentir que “valeu a pena contratar”. Como o Adriano faz isso com o Jarvis?",
      opcoes: ["Manda um formulário de NPS depois de cada entrega", "Pergunta diretamente a cada cliente no fim do mês", "Configura expressões como “tá pago” e conta quantas vezes aparecem nos grupos, cruzando com o que foi entregue", "Lê o próprio histórico de e-mails"],
      correta: 2, explicacao: "Às vezes você tem um ouro na mão, algo que acha bobo, e esquece do elogio. Com o fofoqueiro, isso vira relatório." },
    { id: "a10-t16", pergunta: "Na próxima aula a turma volta ao otimizador. Qual é a premissa para avançar?",
      opcoes: ["Ter o fofoqueiro instalado em todos os clientes", "Ter a API oficial aprovada", "Ter assinado o plano mais caro do Claude", "Ter o seu processo de otimização em mãos, porque cada otimizador é diferente"],
      correta: 3, explicacao: "Sem processo, você entende a construção, mas não faz a sua. O fofoqueiro entrou justamente para dar esse tempo." }
  ],

  pratica: [
    {
      id: "a10-p1",
      titulo: "Definir o viés do fofoqueiro",
      descricao: "Antes de instalar, escrever para que você quer o fofoqueiro: analisar o comercial, os grupos de clientes, a retenção, trazer ideias de conteúdo ou tudo isso. Se tiver dúvida, apresentar o conceito ao Claude e perguntar quais dos seus problemas ele resolveria. Decidir com honestidade se aquilo vai virar ação diária; se não vai, não construir agora.",
      perguntas: [
        { id: "a10-pq01", pergunta: "Você está em dúvida se o fofoqueiro faz sentido para a sua operação. Qual foi a sugestão do Adriano?",
          opcoes: ["Instalar mesmo assim e descobrir depois", "Explicar o conceito ao Claude, que já conhece os seus problemas, e perguntar quais deles daria para resolver; se a conclusão for que agora não faz diferença, é só seguir e ignorar", "Perguntar no grupo quantas pessoas instalaram", "Esperar um cliente pedir"],
          correta: 1, explicacao: "Ele te dá a ideia ou te ajuda a concluir que não é o momento. As duas respostas são válidas." },
        { id: "a10-pq02", pergunta: "Quando o Adriano gerou o arquivo instalador, que instrução ele deixou para o Claude sobre o viés de cada aluno?",
          opcoes: ["Perguntar às pessoas para o que elas querem usar, porque cada uma pode querer um viés diferente", "Instalar exatamente o fofoqueiro dele, sem mudanças", "Instalar só a parte de grupos de mentoria", "Instalar só a parte de comercial"],
          correta: 0, explicacao: "Por isso o primeiro passo é você dar esse contexto." }
      ]
    },
    {
      id: "a10-p2",
      titulo: "Preparar o chip Business e a VPS brasileira",
      descricao: "Comprar um chip novo, instalar o WhatsApp Business (não o normal) e transformar o número em Business. Contratar uma VPS no Brasil, de preferência pequena e só para isso (o Adriano usa a Hostinger, no plano mais barato), e deixar os acessos prontos para o Claude.",
      perguntas: [
        { id: "a10-pq03", pergunta: "O Flávio já tinha dado ao Claude acesso à hospedagem dele. O que isso muda na instalação?",
          opcoes: ["Nada, o Claude pede tudo de novo", "Impede a instalação, por segurança", "É uma etapa a menos: o Claude reconhece que já tem acesso e faz; quem não deu acesso vai receber pedidos de acesso, como aconteceu com a Vercel", "Obriga a usar a API oficial"],
          correta: 2, explicacao: "O Adriano lembra que o Claude avançou nisso: dá até para logar no navegador e deixar que ele faça." }
      ]
    },
    {
      id: "a10-p3",
      titulo: "Instalar o fofoqueiro com o arquivo instalador",
      descricao: "Abrir o Claude Code com o melhor modelo, dar o contexto do viés, anexar o arquivo instalador do fofoqueiro enviado no grupo e pedir que ele siga, perguntando o que você quer e o que não quer. Acompanhar até o QR Code, escanear em dispositivos conectados do WhatsApp e, depois, prototipar a parte visual.",
      perguntas: [
        { id: "a10-pq04", pergunta: "Ao revisar a tela do Flávio, o Adriano notou um detalhe na sessão do Claude. Qual?",
          opcoes: ["Que ele deveria usar o Haiku para economizar", "Que ele precisava apagar a memória do projeto", "Que o arquivo instalador estava desatualizado", "Que estava no Sonnet e deveria trocar para o Opus"],
          correta: 3, explicacao: "O Flávio confirmou que usa o Opus em tudo; aquela sessão estava num modelo abaixo." },
        { id: "a10-pq05", pergunta: "O QR Code foi escaneado e o número está conectado. Qual é a próxima etapa?",
          opcoes: ["Comprar a API oficial", "Prototipar a parte visual do painel, do jeito que você quiser", "Desinstalar e reinstalar para testar", "Exportar todas as conversas manualmente"],
          correta: 1, explicacao: "Depois disso, “aí é você”: as ideias de uso vão surgindo." }
      ]
    },
    {
      id: "a10-p4",
      titulo: "Configurar relatórios e alertas dos grupos",
      descricao: "Pedir ao fofoqueiro relatórios e alertas úteis: resumo do assunto da semana, aviso quando um grupo fica silencioso, padrão de cliente indo para cancelamento, expressões de satisfação como “tá pago”, perguntas que todo cliente faz no onboarding. Manter poucas notificações para não arriscar bloqueio.",
      perguntas: [
        { id: "a10-pq06", pergunta: "Você decidiu criar um perfil para produzir conteúdo. Que pedido ao fofoqueiro o Adriano sugeriu?",
          opcoes: ["Copiar os posts dos concorrentes", "Postar automaticamente nos grupos de clientes", "Levantar as primeiras perguntas que todo cliente faz no onboarding e já trazer isso roteirizado para conteúdo", "Contar quantos clientes têm Instagram"],
          correta: 2, explicacao: "Foi assim que ele mesmo achou outro caminho: as mensagens dos grupos viraram ideias de vídeo." }
      ]
    },
    {
      id: "a10-p5",
      titulo: "Conectar o WhatsApp de um cliente com autorização",
      descricao: "Plantar a semente com o cliente (“tenho uma IA que pode ler o seu WhatsApp, só preciso da sua permissão”), enviar um documento explicando tudo o que será usado e, com o aceite, gerar o QR Code no momento em que ele puder escanear. Definir o que será lido e, se o objetivo for rastrear vendas, marcar os pedidos confirmados com valor para enviar as conversões.",
      perguntas: [
        { id: "a10-pq07", pergunta: "Por que o Adriano insiste em explicar ao cliente o motivo antes de ele escanear o QR Code?",
          opcoes: ["Porque ele pode usar o número também para coisas pessoais, e você acabaria lendo a vida inteira dele e descobrindo o que não deveria", "Porque o QR Code só funciona com um texto de consentimento", "Porque a Meta exige um contrato assinado", "Porque o Claude se recusa a ler sem isso"],
          correta: 0, explicacao: "O Daniel resolve isso com um documento que explica tudo; o cliente aceita, abre e escaneia." },
        { id: "a10-pq08", pergunta: "O cliente do Daniel se preocupa em ter todas as conversas lidas. Que configuração o Daniel destacou como boa para a segurança?",
          opcoes: ["Ler só os áudios", "Apagar as conversas depois de lidas", "Ler só as conversas de clientes antigos", "Fazer o agente rastrear apenas as conversas que chegam de anúncio"],
          correta: 3, explicacao: "Você controla o chip na construção: o que ler e o que não ler." }
      ]
    },
    {
      id: "a10-p6",
      titulo: "Verificar se o CRM do cliente libera as conversas na API",
      descricao: "Mandar ao Claude o link do CRM do cliente com o pedido: “Preciso ter 100% de certeza de que este CRM permite adicionar números de API oficial do WhatsApp e de que consigo acessar todas as conversas pela própria API dele. Ache a API e confirme se essas duas coisas são possíveis.” Se for um CRM próprio feito no Claude, pedir que ele crie essa API.",
      perguntas: [
        { id: "a10-pq09", pergunta: "O Markus está construindo o próprio CRM no Claude e quer ler as conversas dele. Como o Adriano classificou esse caso?",
          opcoes: ["Impossível, porque CRM próprio não conecta no WhatsApp", "“Mamão com açúcar”: basta pedir ao Claude que crie uma API que libere a leitura dessas conversas", "Precisa contratar um CRM de mercado", "Precisa de um chip extra para cada vendedor"],
          correta: 1, explicacao: "O Markus já tinha feito. A dúvida dele era outra: o número na API oficial não serve para o fofoqueiro." }
      ]
    },
    {
      id: "a10-p7",
      titulo: "Testar a sequência de recuperação do Mensageiro",
      descricao: "Entrar na página de vendas indicada pelo Adriano, preencher nome, e-mail e WhatsApp, ficar alguns minutos e sair sem comprar, para receber a sequência de mensagens de carrinho abandonado. Observar a copy e o ritmo e anotar onde uma sequência assim (recuperação, confirmação de reunião, upsell) caberia nos seus clientes.",
      perguntas: [
        { id: "a10-pq10", pergunta: "Por que o Adriano pediu para ficar uns cinco minutos na página antes de sair?",
          opcoes: ["Para o pixel registrar a visualização da página", "Para o vídeo da página carregar até o fim", "Porque ele não sabia depois de quanto tempo a Hotmart dispara o evento de carrinho abandonado, que aciona as três ou quatro mensagens", "Porque o WhatsApp só aceita mensagens depois de cinco minutos"],
          correta: 2, explicacao: "É o mesmo conceito do fofoqueiro, mas ativo e com API oficial." }
      ]
    },
    {
      id: "a10-p8",
      titulo: "Levar o seu processo de otimização para a próxima aula",
      descricao: "Documentar o seu processo de otimização de campanhas, do jeito que você faz hoje, para usá-lo como base na construção do otimizador na próxima aula. Sem esse processo em mãos, você vai entender a construção, mas não vai conseguir construir o seu.",
      perguntas: [
        { id: "a10-pq11", pergunta: "Por que o Adriano não pode simplesmente entregar o otimizador dele pronto para todos?",
          opcoes: ["Porque cada otimizador é diferente: o seu não é o dele nem o de outro aluno, então precisa partir do seu processo", "Porque o arquivo é grande demais para o Claude", "Porque ele ainda não terminou o dele", "Porque o otimizador só roda na API oficial"],
          correta: 0, explicacao: "Depois do otimizador, a turma segue para as outras “cadeiras” de agentes." }
      ]
    }
  ]
};
