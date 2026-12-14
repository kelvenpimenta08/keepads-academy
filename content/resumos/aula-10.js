// Resumo por hora e mapa mental da Aula 10 (Adriano Gianini), feitos a partir da transcrição completa.
(function () {
  const aula = ((window.AULAS || {})["adriano-ia-trafego"] || {})[10];
  if (!aula) return;
  aula.fases = [
    {
      hora: 1,
      tempo: "0:00 a 1:00",
      titulo: "O conceito do fofoqueiro e a instalação",
      ideia: "O Adriano explica o fofoqueiro, um chip de WhatsApp dado à IA para ler grupos e conversas, e mostra o leque de usos em atendimento, comercial, retenção e conteúdo. Depois alerta para o risco de volume de envio e começa a instalação ao vivo com o Flávio.",
      aprender: [
        "O fofoqueiro é um número de WhatsApp que você dá para a sua IA. Onde esse chip estiver, ela lê tudo. Dá para ver se o time atende bem e rápido, se o vendedor segue o playbook e quais mensagens geram vendas: um vendedor que segue o playbook pode estar com 40% de conversão e o outro com 20%.",
        "No modo passivo ele só lê, guarda e você decide o que fazer: resumo da semana, alerta de grupo silencioso, playbook com as dúvidas já respondidas. Atender cada cliente num grupo, com um ID no nome, permite colocar o chip lá dentro e comparar o atendimento de quem cancelou com o de quem ficou.",
        "A aplicação mais barata de todas é começar a acumular dados. Dá para exportar depois, mas numa dessas você troca de chip ou não faz backup e perde o histórico.",
        "Dá para o fofoqueiro ser ativo, mas cuidado com o volume. Duas mensagens por dia nunca deram problema; quando o Adriano passou para quatro, o chip foi bloqueado. Para responder clientes em escala, ele pensaria em API oficial com mensagens Utility.",
        "O Mensageiro é a versão ativa, na API oficial: login de acesso, recuperação de carrinho abandonado e de compra recusada e upsell, tudo automático. Num funil de VSL de uns 40 mil, cerca de 6 mil vieram da recuperação. Para e-mail, ele usa o Resend.",
        "Para instalar: chip novo com WhatsApp Business, uma VPS brasileira por causa da Meta (ele recomenda a Hostinger, no plano mais barato) e dois passos no Claude: dar o contexto do viés e anexar o arquivo instalador, pedindo que ele siga e pergunte o que você quer.",
        "O Daniel conectou o WhatsApp de um cliente com autorização: o agente identifica os pedidos confirmados e envia as conversões ao Google e ao Meta, e ainda revelou um comercial que demorava duas horas para responder um lead.",
        "Um CRM com IA lê as conversas se a API dele incluir essa parte, mas não tem um chip para entrar em grupos. E um número cadastrado na API oficial não roda mais no WhatsApp normal nem no Business, então não serve para o fofoqueiro."
      ],
      executar: [
        "Escrever o viés do seu fofoqueiro e decidir se aquilo vai virar ação diária.",
        "Comprar o chip, instalar o WhatsApp Business e contratar uma VPS pequena no Brasil.",
        "Instalar o fofoqueiro no Claude com o contexto e o arquivo instalador, até escanear o QR Code.",
        "Configurar poucos alertas úteis, como cliente silencioso há três dias ou insatisfeito."
      ],
      frase: "A mais barata de todas é você começar a acumular dados."
    },
    {
      hora: 2,
      tempo: "1:00 ao fim",
      titulo: "API oficial, casos da turma e o próximo passo",
      ideia: "O Adriano mostra o Mensageiro por dentro e admite que a API oficial é chata de configurar. Depois discute com a Camille se vale construir agora, ouve o caso da Patrícia, do Victor, destrava a instalação do Vinícius e prepara a turma para o otimizador.",
      aprender: [
        "O Mensageiro dispara e recebe mensagens pela API oficial e mostra a performance do funil de mensagens: enviadas, entregues e lidas. Configurar a API oficial é quase impossível de decorar; o Adriano pede ajuda ao Claude a cada vez e precisa de acesso à BM do cliente.",
        "A instalação é simples, mesmo demorando: você explica o que quer, ele pede a VPS, instala, emula o WhatsApp Web e termina com o QR Code. Depois vem a parte visual. Por isso a recomendação de contratar a VPS antes da aula.",
        "As ideias de uso surgiram aos poucos. O fofoqueiro começou com um problema simples, saber se havia mentorado em risco sem pedir relatório a ninguém, e depois as mensagens dos grupos viraram ideias de conteúdo.",
        "Para a Camille, que atende sozinha, o ganho seria uma análise de fora, porque ninguém admite que atende mal. Mas o filtro do Adriano é claro: se ninguém vai cuidar daquilo todo dia, não construa, para não criar um Frankenstein solto.",
        "Follow-up automático para leads de anúncio é o Mensageiro: com envio ativo, vá de API oficial, e o desafio é aprovar as mensagens como Utility. Confirmação de reunião todo dia é humanamente inviável e a IA resolve.",
        "A Patrícia, do Victor, é um conjunto de agentes que vende camisetas personalizadas, com supervisores e um gerente de processo corrigindo. Chegou perto de 17% de conversão contra 12% a 13% dos humanos, com cerca de 350 atendimentos por dia. Taxa de conversão sempre se lê junto com o volume.",
        "O Vinícius tinha três números, um na API oficial e dois no Business. A orientação foi dar um passo atrás: conectar primeiro os números, começando pelos Business, e só depois construir, com mais contexto para o Claude sobre o que é cada número."
      ],
      executar: [
        "Testar a sequência de recuperação do Mensageiro na página indicada pelo Adriano e anotar a copy.",
        "Pedir ao Claude que confirme se o CRM do cliente aceita API oficial e libera as conversas na API.",
        "Se tiver mais de um número, conectar todos antes de construir o fofoqueiro.",
        "Documentar o seu processo de otimização para a aula do otimizador."
      ],
      frase: "Separa a conexão dos números do que você vai construir."
    }
  ];
  aula.mapa = {
    centro: "O fofoqueiro: a IA lendo o WhatsApp",
    ramos: [
      { titulo: "Conceito", itens: ["Chip dado à IA", "Lê grupos e conversas diretas", "Você escolhe o que ler", "Acumular dados é o mais barato"] },
      { titulo: "Usos", itens: ["Playbook de vendas e atendimento", "Resumo e grupo silencioso", "Retenção e cancelamento", "Ideias de conteúdo e “tá pago”"] },
      { titulo: "Cuidados", itens: ["Volume de envio bloqueia", "Limitar respostas a clientes", "API oficial com Utility para escala", "Explicar ao cliente antes de ler"] },
      { titulo: "Instalação", itens: ["Chip com WhatsApp Business", "VPS brasileira e pequena", "Contexto do viés e arquivo instalador", "QR Code e parte visual"] },
      { titulo: "API oficial e CRM", itens: ["Mensageiro: envio ativo", "Número na API não vai para o Business", "CRM precisa de API com conversas", "Acesso à BM do cliente"] },
      { titulo: "Casos da turma", itens: ["Daniel: conversões pelo WhatsApp", "Victor: a Patrícia vendedora", "Vinícius: três números", "Camille: só se virar ação"] },
      { titulo: "Próximo passo", itens: ["Otimizador na próxima aula", "Cada otimizador é diferente", "Levar o processo de otimização"] }
    ]
  };
})();
