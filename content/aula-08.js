// Mentoria Adriano Gianini (Agentes de IA para Tráfego Pago): conteúdo da Aula 08,
// extraído da transcrição completa da aula.
// Os ids (a8-...) não podem mudar depois que a equipe começar a estudar,
// porque o progresso de cada card fica salvo pelo id.
window.AULAS = window.AULAS || {};
window.AULAS["adriano-ia-trafego"] = window.AULAS["adriano-ia-trafego"] || {};
window.AULAS["adriano-ia-trafego"][8] = {
  numero: 8,
  titulo: "Auditoria de campanha passo a passo",
  resumo: "A construção, do zero e ao vivo, do processo de auditoria de uma campanha de rede de pesquisa (regras, classificação, gatilho e formato de saída), a revisão das auditorias da turma como base do futuro otimizador, o fofoqueiro no WhatsApp e a visão do Adriano sobre operar com menos gente e mais margem.",

  flashcards: [
    { id: "a8-c01", pergunta: "Qual é a trava que a Aula 8 quer resolver?", resposta: "Depois do conhecimento técnico e dos cérebros, as dúvidas técnicas sumiram e a trava virou: “como eu planejo um processo grande?”. Muitos descobriram que não tinham processo, só um jeito meio artesanal de fazer." },
    { id: "a8-c02", pergunta: "Por que a primeira parte do otimizador é uma auditoria?", resposta: "Porque não existe otimizador sem auditoria: o processo de otimização começa olhando as informações. Auditoria é análise e resultado; o que fazer com ela é outro processo, “dez vezes maior”." },
    { id: "a8-c03", pergunta: "O que a auditoria de rede de pesquisa analisa, na ordem em que o Adriano escreveu?", resposta: "Resultado de conversões e KPIs principais, resultados por grupo, palavras-chave, anúncios, termos de pesquisa, dados demográficos e locais. Depois entraram índice de qualidade, estratégia de lance x orçamento e o site da campanha." },
    { id: "a8-c04", pergunta: "Qual foi a régua de classificação usada no exemplo?", resposta: "Ruim: custo por conversão acima de R$ 50. Boa: entre R$ 30 e R$ 50. Ótima: abaixo de R$ 30." },
    { id: "a8-c05", pergunta: "O que fazer com uma campanha sem nenhuma conversão na auditoria?", resposta: "Não auditar com esse processo. Campanha que não vendeu se analisa de um jeito completamente diferente, porque não tem o validador (a venda). São dois processos: construir separados e só depois juntar." },
    { id: "a8-c06", pergunta: "Qual limite mínimo de dados entrou nas regras da auditoria?", resposta: "Só auditar campanhas com pelo menos 100 cliques de histórico. Os problemas levantados viram regras escritas no processo." },
    { id: "a8-c07", pergunta: "Quais são as duas fases de um processo novo?", resposta: "Fase 1: construir o processo. Fase 2: colocá-lo à prova fazendo a tarefa real seguindo o processo, passo a passo, e corrigindo cada etapa que faltou. É “chato nível dez”, mas é o que valida." },
    { id: "a8-c08", pergunta: "Que paralelo o Adriano fez com o processo comercial?", resposta: "Se o vendedor encontra falhas no processo e ninguém corrige, todo mundo passa a ignorá-lo. Um roteiro que pressupõe que o cliente tem uma hora quebra no primeiro que diz “só tenho cinco minutos, vai direto pro preço”." },
    { id: "a8-c09", pergunta: "Se você já otimiza campanhas toda semana, você tem processo?", resposta: "Tem. Você só não olhou para ele como processo. Dá para escrever, ou até deixar a IA assistir gravações da sua tela para entender como você faz." },
    { id: "a8-c10", pergunta: "O que o Adriano quer que a IA olhe no site da campanha?", resposta: "Só a primeira dobra para a copy (coerente com os anúncios); a parte técnica (botões funcionando, carregamento nos padrões atuais, responsivo); e se o resto da página explica os serviços, quebra objeções e tem prova social." },
    { id: "a8-c11", pergunta: "O que é uma “constante” no prompt da auditoria?", resposta: "Algo que se define uma vez e se reutiliza. Depois de explicar que “classificação” é ruim, boa ou ótima, basta escrever “traga a classificação” em cada item. Tudo o que se repete muito vira constante." },
    { id: "a8-c12", pergunta: "Que opções de gatilho foram discutidas para a auditoria?", resposta: "Manual, rotina diária, variação de X% no custo por conversão ou volume (a cada 300 cliques ou 48 horas). A dúvida “diária ou semanal pela maturidade” se resolve no gatilho, mas no começo: rode manual todo dia." },
    { id: "a8-c13", pergunta: "Qual é o problema das parcelas da Hotmart com a emissão de notas?", resposta: "Cada parcela entra como uma transação nova, e a ferramenta de notas trata como uma nova solicitação. Uma compra em 10 parcelas vira 10 notas, e o financeiro tinha de cancelar as duplicadas à mão." },
    { id: "a8-c14", pergunta: "Como o Jarvis vai resolver as notas duplicadas?", resposta: "Verifica cada venda: é a primeira parcela paga? Gera nota. É a parcela seguinte de uma compra já emitida? Cancela. Roda a cada uma hora, pela janela de 24 horas para cancelar, e nasce no Jarvis web." },
    { id: "a8-c15", pergunta: "Quais são os dois riscos do processo de notas?", resposta: "Deixar de emitir uma nota (problema fiscal) e emitir nota duplicada (pagar imposto duas vezes). Por isso a primeira versão só sugere e o financeiro revisa; quando estiver 100% validada, vira automática." },
    { id: "a8-c16", pergunta: "Por que dar um número de WhatsApp para a sua IA?", resposta: "Porque alerta que fica dentro da IA só é visto se você estiver dentro dela. Com um chip pré-pago só para a IA, todo “me avise por WhatsApp” chega de verdade no seu celular." },
    { id: "a8-c17", pergunta: "Qual é a dica para a ordem das informações em qualquer relatório ou dashboard?", resposta: "Definir a prioridade e usar essa ordem como critério de tamanho. Na auditoria: conversões, taxa de conversão e custo por conversão primeiro; depois palavras-chave e anúncios; depois o resto." },
    { id: "a8-c18", pergunta: "Até que ponto explicar o raciocínio de cada etapa para a IA?", resposta: "Peque por excesso: você não quer que ela crie um processo, quer que ela siga o seu. E diga o que é e também o que não é (o contraponto), principalmente no que é sério e frequente. Isso tira o achismo." },
    { id: "a8-c19", pergunta: "O que é o fofoqueiro?", resposta: "Um número de WhatsApp que está nos grupos e lê tudo (transcreve áudios com o Whisper). Aponta sinais como “mandava cinco perguntas por dia e há duas semanas não manda nenhuma”, sem concluir só por um ângulo." },
    { id: "a8-c20", pergunta: "Que “upgrade” o fofoqueiro ganhou durante a aula?", resposta: "Resumo diário dos grupos de clientes, virar gatilho de auditoria quando o cliente diz que a campanha piorou e até responder quando o cliente marca a IA perguntando como estão as campanhas hoje." },
    { id: "a8-c21", pergunta: "Fofoqueiro precisa de API oficial do WhatsApp?", resposta: "Não: ele só lê e manda pouquíssimas mensagens, então WhatsApp Web numa VPS (que simula um navegador logado) basta. API oficial é para volume, como o mensageiro que mandou 487 mensagens de login em 30 dias." },
    { id: "a8-c22", pergunta: "Quais cuidados com o número na VPS?", resposta: "Usar VPS nacional (logado no Brasil e na Alemanha ao mesmo tempo, o WhatsApp bane), não usar o seu número pessoal e não passar mais de 14 dias sem abrir o WhatsApp no aparelho do chip." },
    { id: "a8-c23", pergunta: "Como lidar com cliente que não informa vendas nem meta?", resposta: "Ter três bases: o cliente que entrega 100% dos resultados e tem CAC-teto; o que dá uma visão geral; e o que não entrega nada, em que a régua é o custo por conversão mais barato, junto com feedback. Mas sempre ter alguma régua." },
    { id: "a8-c24", pergunta: "Por que comparar com a meta e com o período anterior?", resposta: "São as informações que mais guiam o Adriano na otimização. Com a meta estampada (ex.: CPA de R$ 50), ele vê na hora que R$ 84 é ruim e R$ 33 é ótimo, sem sair da tela." },
    { id: "a8-c25", pergunta: "Qual é a ideia do bloco “resumo da última otimização”?", resposta: "Mostrar o que foi feito na conta da última vez (novo anúncio em teste, orçamento de 100 para 150, troca de lance) e pedir à IA que correlacione as mudanças com a melhora ou a piora." },
    { id: "a8-c26", pergunta: "Quais são os três botões da sugestão de otimização?", resposta: "Aprovado (implemente), quase aprovado (quero alterações) e reprovado (não vai nada). A IA diz o que faria e você só decide." },
    { id: "a8-c27", pergunta: "Como o Adriano faz uma otimização “a jato” numa conta grande?", resposta: "Hierarquiza: o que está ruim pausa, o que está excepcional recebe mais verba e o que está mais ou menos ganha ajustes (anúncio, negativação de termos). É o 80/20." },
    { id: "a8-c28", pergunta: "Como resolver a conexão com a API do Google Ads que pede reautenticação a cada poucos dias?", resposta: "Sair da conexão local por autenticação e guardar as chaves num lugar próprio (no Jarvis, um menu de integrações que sincroniza sozinho). E dizer ao Claude que outros já resolveram, para ele reler a API em vez de “achar”." },
    { id: "a8-c29", pergunta: "Por que a IA do Vinícius não deveria trazer sugestões de otimização?", resposta: "Porque é a auditoria; sugestões são papel do próximo agente. Se no início da tarefa você diz que está construindo a auditoria que vai alimentar o otimizador, isso já nasce como uma trava." },
    { id: "a8-c30", pergunta: "Por que o Adriano enxugou a operação de infoproduto?", resposta: "Ele quer margem e tempo, não equipe inflada. Saiu de 13 lideranças para uma (no CS, a área mais humana), cortou reuniões, treinamentos e ferramentas, e reprogramou a empresa por uma meta de lucro." }
  ],

  // Prova teórica (nível difícil, situações práticas). "correta" é o índice da opção certa;
  // a ordem das opções é embaralhada a cada tentativa.
  prova_teorica: [
    { id: "a8-t01", pergunta: "Você está escrevendo sua auditoria e pergunta: dá para um único processo servir tanto para campanha que está vendendo quanto para campanha que não vendeu nada?",
      opcoes: ["Sim, basta tratar a campanha sem conversão como se tivesse CPA acima do limite de “ruim”", "Sim: dá, mas o Adriano faria os dois separados e só depois transformaria em um, porque cada um se analisa de um jeito", "Não, campanha sem conversão nunca deve ser analisada", "Sim, e é melhor começar pelo processo único para economizar tempo"],
      correta: 1, explicacao: "Campanha que vende tem o validador, a venda. A estratégia de construção é separar, validar cada processo e só então juntar." },
    { id: "a8-t02", pergunta: "A Thamiris escreveu todo o processo de otimização dela e quer saber se já pode transformar em Skill. O que a aula manda fazer antes?",
      opcoes: ["Pedir ao Claude que revise o texto e aprove", "Mostrar o processo para um colega ler", "Transformar direto em agente automático, que ele aprende rodando", "Otimizar uma campanha real com o processo do lado, passo a passo, voltando e escrevendo cada etapa que faltou"],
      correta: 3, explicacao: "Fase 2 é colocar o processo à prova fazendo a tarefa. Processo que não se aplica à realidade acaba ignorado, como o roteiro comercial que ninguém segue." },
    { id: "a8-t03", pergunta: "Uma etapa da sua auditoria é avaliar a relevância dos termos de pesquisa. Você acha que, por ser IA, ela já sabe o que é relevante. Qual é a orientação?",
      opcoes: ["Pecar por excesso: dizer o que é um termo relevante e também o que não é, porque você quer o seu processo, não um processo dela", "Não explicar, para não enviesar a análise", "Dar só um exemplo positivo, porque o negativo confunde o modelo", "Deixar a IA definir relevância e corrigir depois"],
      correta: 0, explicacao: "O contraponto (o que não é) tira o achismo. Nesse caso, o excesso não traz nenhum malefício." },
    { id: "a8-t04", pergunta: "Sua auditoria ficou pronta hoje. O Valdimir pergunta se ela deve rodar todo dia ou toda semana conforme a maturidade da campanha. O que o Adriano recomenda para o começo?",
      opcoes: ["Definir já um critério de maturidade bem detalhado para a IA decidir", "Deixar hospedada rodando a cada hora", "Simplificar: rodar manual todo dia enquanto valida o processo e só depois ir colocando automação", "Rodar só quando o cliente reclamar"],
      correta: 2, explicacao: "Definir maturidade abre um buraco gigantesco. Você está validando um processo: primeiro valida, depois automatiza." },
    { id: "a8-t05", pergunta: "O processo das notas fiscais tem uma janela máxima de 24 horas para cancelar e roda a cada uma hora. Por que o Adriano nem cogitou deixá-lo no Jarvis local?",
      opcoes: ["Porque o Jarvis local não tem acesso à API da ferramenta de notas", "Porque o Claude não roda localmente", "Porque o financeiro não tem acesso ao computador dele", "Porque o que roda sozinho precisa de máquina ligada o tempo todo, e com 24 análises por dia e risco fiscal ele já nasce hospedado no Jarvis web"],
      correta: 3, explicacao: "Dava para rodar no computador dele, mas teria de deixá-lo ligado sem necessidade, e a gravidade (deixar de emitir ou duplicar) pede robustez." },
    { id: "a8-t06", pergunta: "Você configurou vários alertas no seu agente (“se isso der ruim, me avise”), mas nunca vê nenhum a tempo. Qual é a correção sugerida?",
      opcoes: ["Dar à IA um número de WhatsApp próprio (um chip pré-pago) e mandá-la avisar por ali", "Aumentar a quantidade de alertas", "Abrir a IA de hora em hora para conferir", "Trocar os alertas por um relatório mensal"],
      correta: 0, explicacao: "Alerta que só aparece dentro da IA não serve para nada se você não estiver dentro dela." },
    { id: "a8-t07", pergunta: "Você vai pedir o HTML da auditoria e quer que ele seja útil no dia a dia. Qual é a dica do Adriano sobre a organização da tela?",
      opcoes: ["Colocar todos os indicadores do mesmo tamanho, para não enviesar", "Seguir a ordem em que o Google Ads mostra os dados", "Usar só tabelas, sem destaque visual", "Definir a ordem de prioridade (conversões, taxa e custo por conversão primeiro) e usar essa ordem como critério para o tamanho de cada informação"],
      correta: 3, explicacao: "O top 2 ou top 3 aparece maior, “gritando”, porque é o que você mais olha; o resto fica menor." },
    { id: "a8-t08", pergunta: "O Valdimir tem clientes com metas muito diferentes e a auditoria classifica tudo pela mesma régua de R$ 30 e R$ 50. O que fazer?",
      opcoes: ["Abandonar a classificação, porque não serve para vários clientes", "Usar uma regra universal (como gastar no máximo 10% da verba sobre o faturamento) ou cadastrar a meta de cada cliente num lugar que a IA acesse, cruzando com o número da conta", "Pedir ao Claude que invente uma meta para cada cliente", "Usar sempre o CPA médio do mercado"],
      correta: 1, explicacao: "Com um cadastro de clientes, a auditoria verifica metas por produto ou serviço; sem meta, segue a regra universal. Cruzar com a conta evita confundir dois clientes parecidos." },
    { id: "a8-t09", pergunta: "O CPA de um cliente explodiu nas últimas semanas, com o mesmo volume de leads. Sua auditoria mostra que a conversão do time comercial caiu de 10 em 10 para 2 em 10. Qual é a leitura certa?",
      opcoes: ["A campanha desandou e precisa ser refeita do zero", "Pode não ser a campanha: é preciso conferir com critérios de lead qualificado e abordar o cliente perguntando o que aconteceu com o comercial", "É erro de rastreamento, então deve ser ignorado", "Pausar todas as campanhas até o comercial melhorar"],
      correta: 1, explicacao: "Se a conversão do comercial cai, o CPA sobe. Pode ser lead ruim, mas pode ser que o melhor vendedor saiu ou tirou férias. Pelo menos você sabe onde está o problema." },
    { id: "a8-t10", pergunta: "Uma campanha está em “maximizar conversões” e entrega muitas conversões baratas. Um título aparece 26 vezes. Por que o Adriano sonha em cruzar isso com o CRM?",
      opcoes: ["Porque o CRM aumenta o índice de qualidade", "Porque o Google exige CRM para maximizar conversões", "Porque maximizar conversões entrega o máximo de conversões, não as melhores; só cruzando com quem pagou dá para descobrir, por exemplo, que esse título traz quem nunca fecha", "Porque o CRM substitui a auditoria"],
      correta: 2, explicacao: "Uma conversão de R$ 100 ou de R$ 500 só é boa ou ruim dependendo de quanto entrou de dinheiro." },
    { id: "a8-t11", pergunta: "Sua IA sugere otimizações e você aprova com um botão. Quando o Adriano liberaria a aplicação automática, sem aprovação?",
      opcoes: ["Depois de cerca de três meses em que ela passou por todo tipo de cenário (vendendo, escalando, em queda, ataque de concorrente, parou de vender) e você concordou com 100% das sugestões", "Depois da primeira semana sem erros", "Assim que a auditoria ficar bonita", "Nunca: aplicação automática é proibida"],
      correta: 0, explicacao: "A régua de segurança é alta porque o efeito de uma cagada é grande. Quem quiser mais segurança põe seis meses, ou fica sendo quem aperta o botão." },
    { id: "a8-t12", pergunta: "A Dayvina conectou o Claude à API do Google Ads, mas de tempos em tempos precisa autorizar de novo. O que o Adriano disse sobre isso?",
      opcoes: ["Que é limitação do Google e não tem solução", "Que ela precisa trocar de modelo", "Que ele também passou por isso; resolveu saindo da conexão local por autenticação e guardando as chaves num menu de integrações no Jarvis, e que ela deve dizer ao Claude que outros já resolveram", "Que basta reconectar toda segunda-feira"],
      correta: 2, explicacao: "O Claude muitas vezes “acha” e diz que não dá. Quando você afirma que outras pessoas resolveram, ele relê a API e encontra a saída." },
    { id: "a8-t13", pergunta: "A auditoria do Vinícius ficou ótima, mas começou a trazer sugestões de otimização sem ninguém pedir. Pela proposta da aula:",
      opcoes: ["Ótimo, aproveita e junta auditor e otimizador já", "Ignorar, porque sugestão nunca atrapalha", "Trocar de modelo, porque é alucinação", "Travar: tirar as sugestões, que são papel do próximo agente, e já dizer no início da tarefa que essa auditoria vai servir de base para o otimizador"],
      correta: 3, explicacao: "O Claude é proativo. O contexto inicial já criaria a trava para ele não invadir a área do otimizador." },
    { id: "a8-t14", pergunta: "Um cliente investe R$ 2 mil por mês e não pode aumentar. Uma palavra converte a R$ 50 e outra a R$ 100, e o teto dele é R$ 100. O que o Adriano faria?",
      opcoes: ["Manter as duas, porque as duas estão dentro do teto", "Avaliar se compensa: com disputa por verba, tirar dinheiro da de R$ 100 e pôr na de R$ 50 pode dobrar as conversões", "Pausar a de R$ 50 para testar a outra", "Aumentar o lance das duas"],
      correta: 1, explicacao: "Com ROI positivo e verba infinita, bom e muito bom compensam. Com verba fixa, a camada intermediária depende de regras de negócio." },
    { id: "a8-t15", pergunta: "Na auditoria do Vinícius apareceu a palavra-chave de um concorrente, que ele compra sem pôr o nome no anúncio. O que o Adriano explicou?",
      opcoes: ["Que, sem o nome no anúncio, não há risco nenhum", "Que o Google proíbe e suspende a conta", "Que a justiça entende como uso indevido de marca registrada, pode quebrar o sigilo da conta e já houve mentorado condenado a pagar 50 mil; se o concorrente não tem marca registrada, o risco não existe", "Que só é problema se o concorrente for multinacional"],
      correta: 2, explicacao: "O Google diz que pode, mas a jurisprudência citada é em cima de marca registrada. Negócio local muitas vezes nem registrou a marca." },
    { id: "a8-t16", pergunta: "A Thamiris quer um número de WhatsApp para o fofoqueiro dar alertas e pergunta se precisa da API oficial. Qual é a regra?",
      opcoes: ["Não precisa: ele só lê e manda pouquíssimas mensagens, então WhatsApp Web numa VPS resolve; API oficial é para disparos em volume, como login de compra ou carrinho abandonado", "Sim, sempre, porque WhatsApp Web é proibido", "Sim, porque só a API oficial transcreve áudio", "Não, basta deixar logado no celular pessoal"],
      correta: 0, explicacao: "Cem vendas num minuto disparariam cem mensagens e bloqueariam o número. Aí é API oficial, com a chatice do cadastro no Meta e cobrança por mensagem." }
  ],

  pratica: [
    {
      id: "a8-p1",
      titulo: "Criar a sua auditoria de campanha de pesquisa",
      descricao: "Copiar o documento do Adriano (ou melhorar a auditoria que você já tem) e montar a Skill de auditoria de rede de pesquisa: KPIs principais, grupos, palavras-chave, anúncios, termos, dados demográficos, locais, índice de qualidade, lance x orçamento e site. Rodar no Claude numa conta real e levar para revisão.",
      perguntas: [
        { id: "a8-pq01", pergunta: "Na primeira análise da auditoria (resultado de conversões e KPIs principais), quais indicadores o Adriano mandou trazer?",
          opcoes: ["Só custo por conversão", "Alcance, frequência e CPM", "Quantidade de conversões, custo por conversão, CTR, CPC e impressões", "Índice de qualidade e parcela de impressões apenas"],
          correta: 2, explicacao: "Todas as análises seguintes também devem trazer os indicadores pedidos junto com a classificação." },
        { id: "a8-pq02", pergunta: "Com a régua da aula (ruim acima de R$ 50, boa entre R$ 30 e R$ 50, ótima abaixo de R$ 30), como fica um grupo com custo por conversão de R$ 42?",
          opcoes: ["Ótima", "Boa", "Ruim", "Sem classificação, porque está no meio"],
          correta: 1, explicacao: "Fica na faixa entre R$ 30 e R$ 50. A régua pode ser universal ou cadastrada cliente a cliente." }
      ]
    },
    {
      id: "a8-p2",
      titulo: "Transformar os problemas em regras",
      descricao: "Listar os casos que travariam a auditoria (campanha sem conversão, pouco histórico, falta de meta) e escrevê-los como regras no processo. Definir também as constantes, como “classificação”, para não repetir a explicação em cada item.",
      perguntas: [
        { id: "a8-pq03", pergunta: "Qual regra de histórico mínimo ficou definida para uma campanha entrar na auditoria?",
          opcoes: ["Pelo menos 30 dias no ar", "Pelo menos mil impressões", "Pelo menos 10 conversões", "Pelo menos 100 cliques de histórico"],
          correta: 3, explicacao: "Junto com “se não tiver conversão, não auditar”, porque campanha que não vendeu é outro processo." },
        { id: "a8-pq04", pergunta: "O Marcelo já tinha um app com vários agentes “vigias” e rodou a auditoria da aula mesmo assim. Qual estratégia o Adriano validou?",
          opcoes: ["Construir separado, validar e trazer para o sistema dele o que fizer sentido para melhorar o que ele já tem", "Apagar o app antigo e usar só a auditoria da aula", "Não mexer em nada, porque o dele já era melhor", "Juntar os dois imediatamente num só"],
          correta: 0, explicacao: "Construir à parte permite comparar e aproveitar a expertise de um no outro sem quebrar o que já funciona." }
      ]
    },
    {
      id: "a8-p3",
      titulo: "Definir o gatilho e o formato de saída",
      descricao: "Decidir quando a auditoria roda (manual, rotina diária, variação de X% no CPA ou a cada N cliques ou horas) e como ela entrega o resultado: HTML em artefato, com a sua identidade visual e a hierarquia das informações. Prever também em quais contas ela vai rodar, uma após a outra.",
      perguntas: [
        { id: "a8-pq05", pergunta: "Sua auditoria rodou certinho, mas só na primeira das suas dez contas de Google Ads. Que lição da aula isso ilustra?",
          opcoes: ["Que a IA não consegue rodar em mais de uma conta", "Que há detalhes simples, como em quais contas rodar e em que ordem, que precisam estar no processo; se não pensar antes, você descobre na primeira execução", "Que cada conta exige uma Skill diferente", "Que é preciso pagar um plano maior"],
          correta: 1, explicacao: "“Qual conta, uma após a outra, lista de adimplentes”: tem de pensar e escrever." },
        { id: "a8-pq06", pergunta: "Você quer que a auditoria rode sozinha a cada 300 cliques. O que precisa estar resolvido?",
          opcoes: ["Ter um prompt maior", "Ter o Opus como modelo", "Ter um dashboard pronto", "Ou a sua máquina fica ligada o tempo todo, ou o processo fica hospedado como um agente"],
          correta: 3, explicacao: "Tudo o que tiver que rodar automaticamente depende de onde ele roda." }
      ]
    },
    {
      id: "a8-p4",
      titulo: "Deixar o relatório pronto para decidir",
      descricao: "Melhorar o HTML da auditoria com o que saiu na revisão do Marcelo: comparativo com a semana anterior e com a meta em cada indicador, bloco com o resumo da última otimização, conversão do comercial, colunas clicáveis e classificáveis e filtros por ruim, boa e ótima.",
      perguntas: [
        { id: "a8-pq07", pergunta: "Você colocou ao lado dos KPIs um bloco com o resumo da última otimização. Que pedido extra o Adriano sugeriu?",
          opcoes: ["Pedir à IA que correlacione as mudanças feitas com a melhora ou a piora, apontando quando o resultado não foi fruto da otimização", "Pedir que a IA desfaça a última otimização se o resultado piorar", "Esconder o bloco do cliente", "Mostrar só as mudanças de orçamento"],
          correta: 0, explicacao: "Além de poupar o tempo de procurar o que foi feito, mostra se as mudanças têm relação com o resultado. Serve até no relatório para o cliente." }
      ]
    },
    {
      id: "a8-p5",
      titulo: "Travar a auditoria no papel de auditor",
      descricao: "Revisar a sua auditoria e retirar sugestões de otimização que a IA tenha trazido por conta própria. Reescrever o início da tarefa deixando claro que esta é a auditoria que vai servir de base para o próximo agente, o otimizador.",
      perguntas: [
        { id: "a8-pq08", pergunta: "Em que condição o Adriano juntaria auditor e otimizador num agente só?",
          opcoes: ["Assim que os dois estiverem escritos", "Quando a conta tiver mais de dez campanhas", "Só quando confiasse 100% na auditoria e 100% nas decisões do otimizador", "Nunca, porque precisam ficar separados para sempre"],
          correta: 2, explicacao: "O auditor é mais pragmático (número, classificação, CAC-teto) e quase vira uma Skill; o otimizador é bem mais difícil." }
      ]
    },
    {
      id: "a8-p6",
      titulo: "Preparar o terreno do otimizador",
      descricao: "Antes da próxima aula, refletir sobre como você otimiza campanha que está indo bem, campanha que está mal, campanha que não vendeu e campanha sem indicador real de performance. Esboçar a sugestão de otimização com os botões de aprovação.",
      perguntas: [
        { id: "a8-pq09", pergunta: "A IA sugeriu: novo anúncio em teste e aumento de orçamento, mas você quer mudar o valor. Qual botão do modelo do Adriano você aperta?",
          opcoes: ["Aprovado", "Quase aprovado, quero alterações", "Reprovado", "Nenhum, edita direto na conta"],
          correta: 1, explicacao: "Os três botões são aprovar (faça), quase aprovado (alterações) e reprovado (não vai nada)." },
        { id: "a8-pq10", pergunta: "Para o futuro otimizador, como o Adriano separa as réguas de clientes que entregam informações diferentes?",
          opcoes: ["Uma régua única para todos, baseada no CPC", "Só otimiza quem entrega 100% das vendas", "Pela verba: acima de 10 mil uma régua, abaixo outra", "Três bases: quem entrega 100% dos resultados e tem CAC-teto; quem dá uma visão geral; e quem não entrega nada, em que vale o custo por conversão mais barato com feedback"],
          correta: 3, explicacao: "O cenário ideal não existe, mas não dá para ficar sem régua. O combinado não sai caro." }
      ]
    },
    {
      id: "a8-p7",
      titulo: "Providenciar o número e a VPS do fofoqueiro",
      descricao: "Comprar um chip pré-pago só para a IA e preparar uma VPS barata e nacional para manter o WhatsApp Web logado. Listar o que o seu fofoqueiro deve observar nos grupos de clientes e definir com a IA o que é, e o que não é, um cliente satisfeito.",
      perguntas: [
        { id: "a8-pq11", pergunta: "Por que não usar o seu próprio número de WhatsApp como número da IA?",
          opcoes: ["Porque o número pessoal não entra em grupos", "Porque o Whisper não transcreve áudios de número pessoal", "Porque, se ganhar volume, pode dar ruim e você perde o seu próprio número; é mais fácil trocar um chip que é só da IA", "Porque a VPS não aceita número pessoal"],
          correta: 2, explicacao: "Um número só para a IA isola o risco. Cada um deve providenciar o chip antes da aula do fofoqueiro." }
      ]
    },
    {
      id: "a8-p8",
      titulo: "Regra de concorrentes na auditoria",
      descricao: "Acrescentar à auditoria a lista de concorrentes (passada por você ou puxada do documento de persona) e uma regra para identificar novos concorrentes nos termos de pesquisa, trazendo-os já prontos para negativar.",
      perguntas: [
        { id: "a8-pq12", pergunta: "Você pede que a auditoria identifique novos concorrentes. Para não deixar a IA decidir sozinha o que é concorrente, que condição o Adriano colocou?",
          opcoes: ["Só trazer o concorrente com a URL depois de acessá-la e confirmar que está na mesma cidade e vende a mesma coisa", "Considerar concorrente todo termo com nome próprio", "Negativar automaticamente qualquer termo com CPC alto", "Perguntar ao cliente a cada termo novo"],
          correta: 0, explicacao: "Com a regra clara, a IA faz o trabalho de busca e entrega a lista pronta para negativar." }
      ]
    }
  ]
};
