// Mentoria Adriano Gianini (Agentes de IA para Tráfego Pago): conteúdo da Aula 09,
// extraído da transcrição completa da aula.
// Os ids (a9-...) não podem mudar depois que a equipe começar a estudar,
// porque o progresso de cada card fica salvo pelo id.
window.AULAS = window.AULAS || {};
window.AULAS["adriano-ia-trafego"] = window.AULAS["adriano-ia-trafego"] || {};
window.AULAS["adriano-ia-trafego"][9] = {
  numero: 9,
  titulo: "Otimizador de campanha: regras e exceções",
  resumo: "Depois do auditor, começa a construção do otimizador de campanha em três fases (definir regras, cenários e exceções; sugerir com aprovação; liberar decisões automáticas), com exercícios de regras para termos de pesquisa e anúncios no Google Ads, a escolha entre rodar local ou na nuvem e a preparação do fofoqueiro.",

  flashcards: [
    { id: "a9-c01", pergunta: "O que o auditor de campanhas, criado na aula anterior, faz com a auditoria?", resposta: "Absolutamente nada. O papel dele é só auditar: trazer os dados. A missão desta aula é começar a construir o otimizador de campanha, que usa esses dados." },
    { id: "a9-c02", pergunta: "Qual é a analogia dos dois gestores de tráfego?", resposta: "É como contratar duas pessoas: uma só traz a visão de métricas, número bruto, sem interpretar nem decidir; a outra recebe esses números e toma as decisões. Auditor e otimizador são essas duas cadeiras." },
    { id: "a9-c03", pergunta: "Faltou um dado (ex.: relatório demográfico) para otimizar. Onde se resolve?", resposta: "No auditor. Nunca absorva no otimizador uma tarefa que é do auditor: volte nele e peça o dado ou o cruzamento. Senão vira um Frankenstein. O auditor entra num processo de melhoria eterna." },
    { id: "a9-c04", pergunta: "Quais são as três fases de construção do otimizador?", resposta: "1) Definir as regras, ou seja, os cenários e as exceções de cada otimização; 2) construir aprovações depois de sugestões de ação; 3) conceder liberdade de tomada automática de decisões." },
    { id: "a9-c05", pergunta: "Por que a fase 1 é chamada de “bucha dos infernos”?", resposta: "Porque é ali que você descobre o quanto aprendeu de tráfego pago na vida: precisa escrever todas as regras e exceções que o seu cérebro aplica de forma automática. O Adriano diz que não sabe dizer quando ela acaba." },
    { id: "a9-c06", pergunta: "Quais otimizações de rede de pesquisa o Adriano usou como exemplo?", resposta: "Otimização de palavra-chave, negativação (termos de pesquisa), otimização de anúncios e estratégia de lance. Ele deixa claro que existem muitas outras." },
    { id: "a9-c07", pergunta: "Para que servem os termos de pesquisa na otimização?", resposta: "São a base para negativar e também para decidir se uma palavra-chave fica ou sai e se a correspondência é mantida ou não." },
    { id: "a9-c08", pergunta: "Qual exceção clássica mostra que a regra “negative tudo que não tem relação direta” não basta?", resposta: "Termos sem relevância aparente que estão trazendo conversão. A gente não negativa termo que está trazendo venda. Por isso se definem as regras e depois se monitoram as exceções até fechar a regra." },
    { id: "a9-c09", pergunta: "Por que não dá para “meter o louco” e criar o otimizador direto na fase 3?", resposta: "Porque você vai construir uma IA literal, que age de forma literal, sem os contextos de exceção. “Vai dar merda.”" },
    { id: "a9-c10", pergunta: "Como quem tem muitas contas pode acelerar a fase 1?", resposta: "Pedir para olhar toda a MCC (ex.: 30 contas): todas as campanhas de pesquisa, palavras-chave, termos e tudo o que foi ou não negativado nos últimos 12 meses, e achar os padrões. Dá para separar por nicho, como advogado, imobiliária e desentupidora." },
    { id: "a9-c11", pergunta: "Por que as recomendações automáticas do Google Ads ilustram as fases 2 e 3?", resposta: "Elas são um auditor que, pelas regras dele (não as suas), mostra o que otimizar: travadas, são a fase 2. Sem a trava, pulam para a fase 3 e saem aplicando tudo. O próprio Google Ads já trabalha nessas três fases." },
    { id: "a9-c12", pergunta: "Como deve ser a tela da fase 2?", resposta: "Uma página com as sugestões do que o otimizador faria a partir dos dados do auditor e das regras. Cada sugestão vem com botão aprovar ou recusar, além de aprovar todas e recusar todas." },
    { id: "a9-c13", pergunta: "Qual é o atalho para quem quer dopamina mais cedo?", resposta: "Fazer as fases 1, 2 e talvez 3 de uma otimização só (ex.: negativação de termos) antes de partir para a próxima, em vez de escrever todas as regras de tudo primeiro." },
    { id: "a9-c14", pergunta: "O que o caso das notas fiscais ensina sobre a fase 3?", resposta: "O cancelamento de notas geradas pela recorrência da Hotmart foi automatizado, mas só o que já foi validado com o financeiro e o fiscal está na fase 3. O que ele ainda está entendendo continua na fase 2, com aprovação." },
    { id: "a9-c15", pergunta: "Por que não se desesperar para chegar à fase 3?", resposta: "Porque a fase 3 é libertadora e, uma vez conquistada, vale quase para sempre. Se levar um mês, tudo bem: o otimizador é a cadeira que permite dobrar a quantidade de clientes." },
    { id: "a9-c16", pergunta: "Qual é a primeira coisa a olhar numa análise de termos de pesquisa?", resposta: "A palavra-chave e a correspondência. Termo de pesquisa é subproduto da palavra-chave: só dá para dizer se é relevante sabendo com o quê ele deveria ser coerente." },
    { id: "a9-c17", pergunta: "Quanto de termo qualificado o Adriano espera em cada correspondência?", resposta: "Exata: de 90 a 100%. Frase: em média 70% (30% de público sujo). Ampla: em média 50% (50% de público sujo). A ampla e o AI Max são basicamente a mesma coisa." },
    { id: "a9-c18", pergunta: "Se os termos estão zoados semana após semana na ampla, qual é a otimização?", resposta: "Mudar a correspondência. A otimização de termos vira otimização de correspondência: vai para a exata; deu bom, abre para frase; zoou na frase, fica ou volta para a exata, porque na ampla vai zoar dez vezes mais." },
    { id: "a9-c19", pergunta: "Como o perfil do cliente muda a regra de correspondência?", resposta: "Um cliente com apetite a risco aguenta dois meses na ampla; outro, que não quer perder um real, não aguenta uma semana. A regra precisa considerar paciência, visão e concorrentes do cliente." },
    { id: "a9-c20", pergunta: "Por que pedir o porquê de cada sugestão durante o treino do otimizador?", resposta: "Porque os porquês são mais importantes do que a própria sugestão: mostram como ele está entendendo a sua instrução e revelam quando uma regra sua está meio errada." },
    { id: "a9-c21", pergunta: "Regras por nicho ou uma regra-base? O que o Adriano respondeu à Camille?", resposta: "Se os nichos são diferentes do zero ao fim, faça separado. Se 70% é igual e 30% é exceção, use uma base única com exceções: cada melhoria feita na base melhora todos os nichos de uma vez." },
    { id: "a9-c22", pergunta: "Como o Jarvis trata a análise de política para áreas reguladas?", resposta: "Como exceção: a análise de política é igual para todos, mas, se detectar área médica ou jurídica, consulta também as regras do CRM e da OAB (o mesmo vale para o CFP e outros conselhos)." },
    { id: "a9-c23", pergunta: "Quais são os três pontos para decidir entre rodar local ou na nuvem?", resposta: "1) Segurança: local é mais seguro, porque é preciso invadir o seu computador. 2) Custo: na nuvem você paga tokens via API; no local usa a sua conta. 3) O local depende 100% do computador ligado." },
    { id: "a9-c24", pergunta: "Como o Adriano divide os seus sistemas entre local e web?", resposta: "Jarvis local (cuida do YouTube e transcreve com Whisper local, sem custo) e Alice (IA pessoal, como analista de investimentos) rodam local. O Jarvis Web, que é a operação da empresa, roda 24/7 na nuvem: comprou, libera acesso; cancelou, bloqueia." },
    { id: "a9-c25", pergunta: "Na dúvida do Valdimir, “analisar” é do auditor ou do otimizador?", resposta: "Interpretar os dados e julgar (“vou negativar isso, vou pausar aquilo”) é do otimizador. São duas cadeiras: o auditor traz os dados tal qual viu; o otimizador decide. No final, tudo vira uma coisa só." },
    { id: "a9-c26", pergunta: "Qual foi a regra automática sugerida à Natália para termos de concorrente?", resposta: "Negativar toda pesquisa por concorrente, com uma ressalva de segurança: não achar, garantir. Pesquisar o termo e confirmar que existe site, rede social ou Google Meu Negócio daquele negócio na cidade." },
    { id: "a9-c27", pergunta: "Quais são as três funções do otimizador?", resposta: "Ler os dados, decidir ou sugerir uma otimização frente às regras e executar essa otimização. A execução pode ser manual (copiar e aplicar), por botão e, no futuro, automática." },
    { id: "a9-c28", pergunta: "Quais são os resultados possíveis de uma otimização de anúncio?", resposta: "Pausar (perdeu a esperança nele), manter (ou manter e melhorar, editando) ou criar um novo para teste. O Adriano tende a evitar a edição, porque ela cria um corte no histórico." },
    { id: "a9-c29", pergunta: "Por que pontuação de otimização não entra no processo do Adriano?", resposta: "Porque a estratégia de lance usa o índice de qualidade, não a pontuação de otimização. Índice de qualidade baixo com pontuação excelente: você não vai aparecer. Para ele, é um recurso que não existe." },
    { id: "a9-c30", pergunta: "O que é preciso preparar antes da aula do fofoqueiro?", resposta: "Um chip ativado com WhatsApp já em conta Business e um meio de pagamento para criar uma VPS na Hostinger, no Brasil, no plano mais barato, só para manter o WhatsApp Web logado." }
  ],

  // Prova teórica (nível difícil, situações práticas). "correta" é o índice da opção certa;
  // a ordem das opções é embaralhada a cada tentativa.
  prova_teorica: [
    { id: "a9-t01", pergunta: "O Valdimir montou o auditor e percebeu que, além de levantar os dados da conta, ele já dizia “isso aqui eu negativaria, aquilo eu pausaria”. Pela divisão do Adriano, o que fazer?",
      opcoes: ["Criar uma terceira cadeira só para analisar, entre o auditor e o otimizador", "Manter assim, porque juntar tudo no auditor economiza tokens", "Tirar o julgamento do auditor: interpretar e decidir é papel do otimizador; o auditor só traz os dados tal qual viu", "Transformar o auditor no otimizador e começar outro auditor do zero"],
      correta: 2, explicacao: "São duas cadeiras. Com a visão fragmentada, fica fácil saber se o problema está no dado que não chega ou na regra de decisão." },
    { id: "a9-t02", pergunta: "Um colega escreveu meia página de regras de negativação e quer ligar o otimizador direto aplicando tudo sozinho na conta. Qual é o risco apontado na aula?",
      opcoes: ["Ele terá uma IA literal agindo de forma literal, sem os contextos de exceção que só aparecem monitorando as regras", "O Google bloqueia contas que recebem alterações por API", "Nenhum, desde que use o modelo mais avançado do Claude", "O auditor deixa de funcionar quando o otimizador aplica mudanças"],
      correta: 0, explicacao: "Por isso existem as fases 1 e 2: definir regras, monitorar exceções e aprovar sugestões antes de conceder liberdade." },
    { id: "a9-t03", pergunta: "Sua regra diz para negativar termos sem relação direta com a palavra-chave. O otimizador encontrou cinco termos; quatro não têm relevância nenhuma, mas os quatro trazem conversão. O que a aula ensina?",
      opcoes: ["Negativar os quatro, porque a regra é absoluta", "Pausar a palavra-chave que gerou os termos", "Apagar a regra e negativar só manualmente", "Deixar os termos: é uma exceção, e é observando exceções assim que você vai fechando a regra"],
      correta: 3, explicacao: "A gente não negativa termo que está trazendo venda. A fase 1 é definir regras e cenários e ir registrando as exceções." },
    { id: "a9-t04", pergunta: "Uma campanha em correspondência de frase mostra cerca de 30% de termos de público sujo. Pela referência do Adriano, como ler esse número?",
      opcoes: ["É um desastre: frase deveria ter 100% de termos qualificados", "Está dentro do esperado: na frase a média é de uns 70% de público qualificado", "É melhor do que a exata, que costuma ter metade sujo", "Indica que a campanha precisa ir para a ampla"],
      correta: 1, explicacao: "Referência da aula: exata de 90 a 100% qualificado, frase em média 70% e ampla em média 50%." },
    { id: "a9-t05", pergunta: "Há semanas você negativa dezenas de termos de uma palavra-chave em ampla e os termos continuam zoados. O que o Adriano faria?",
      opcoes: ["Continuar negativando, porque uma hora a lista acaba", "Mudar a correspondência: aqui a otimização de termos vira otimização de correspondência", "Subir o orçamento para o algoritmo aprender mais rápido", "Duplicar a campanha para ela voltar a performar"],
      correta: 1, explicacao: "Vai para a exata; deu bom, abre para frase; se zoou na frase, fica ou volta para a exata. Às vezes duas ou três semanas negativando equilibram, mas essa é outra regra a definir." },
    { id: "a9-t06", pergunta: "A Camille atende cinco nichos e quer cinco Skills de otimização separadas. Ela admite que 70% da forma de otimizar é igual entre eles. Qual é o melhor caminho?",
      opcoes: ["Cinco Skills, porque cada nicho é um mundo", "Uma Skill por cliente, independentemente do nicho", "Uma Skill genérica, sem exceções, para não complicar", "Uma base única com as exceções de cada nicho, porque cada melhoria na base melhora todos os nichos de uma vez"],
      correta: 3, explicacao: "Separado só se os nichos forem diferentes do zero ao fim. Do contrário, toda melhoria precisaria ser feita cinco vezes." },
    { id: "a9-t07", pergunta: "Você precisa de uma automação que libere o acesso no momento da compra e bloqueie no cancelamento, a qualquer hora. Pelos critérios da aula, onde ela deve rodar?",
      opcoes: ["Na nuvem: precisa rodar 24/7 e não pode ficar à mercê do seu computador, mesmo pagando tokens de API", "Local, porque é sempre mais barato", "Local, desde que o computador seja Windows", "Tanto faz, porque o resultado é o mesmo"],
      correta: 0, explicacao: "Local é mais seguro e usa a sua conta, mas depende 100% do computador ligado. É o caso do Jarvis Web." },
    { id: "a9-t08", pergunta: "A Natália quer transformar a negativação de termos de concorrentes em regra automática. Que ressalva de segurança o Adriano sugeriu?",
      opcoes: ["Só negativar se o termo tiver mais de 10 cliques", "Pedir aprovação do cliente para cada termo", "Não achar, garantir: pesquisar o termo e confirmar que existe site, rede social ou Google Meu Negócio desse negócio na cidade", "Negativar apenas na correspondência exata"],
      correta: 2, explicacao: "Com essa verificação, a negativação de concorrente pode virar uma regra absoluta." },
    { id: "a9-t09", pergunta: "Um anúncio está batendo 50% do CAC, mas a pontuação de otimização está péssima. O otimizador sugere mexer nele para subir a pontuação. Pelo critério do Adriano:",
      opcoes: ["Aceitar, porque pontuação baixa derruba o leilão", "Pausar o anúncio e criar um com pontuação excelente", "Editar o anúncio até a pontuação ficar boa", "Ignorar a pontuação: a estratégia de lance usa o índice de qualidade, e o anúncio está performando"],
      correta: 3, explicacao: "Ele não perde um minuto olhando a pontuação de otimização. Índice de qualidade baixo, esse sim, é problema." },
    { id: "a9-t10", pergunta: "Um anúncio campeão precisa de ajustes de texto. Por que o Adriano tende a criar um novo para teste em vez de editar?",
      opcoes: ["Porque editar é proibido pelas políticas do Google", "Porque a edição cria um corte no histórico, dificulta a análise e pode levar a IA a concluir que o anúncio “desandou” se não souber da mudança", "Porque edição zera todo o histórico do anúncio", "Porque anúncio editado volta para a análise de política por 30 dias"],
      correta: 1, explicacao: "A edição não zera, mas corta. Se você editar, a IA precisa ser treinada para pegar esse histórico." },
    { id: "a9-t11", pergunta: "Você escreveu os três primeiros títulos de um anúncio de pesquisa com 30 caracteres cada. O que tende a acontecer?",
      opcoes: ["Os três aparecem sempre, porque o limite é de 90 caracteres", "O Google corta o terceiro título pela metade", "Tende a aparecer só dois: a rede de pesquisa mostra por volta de 80 caracteres; com 20, 20 e 27 tende a mostrar os três", "O anúncio é reprovado por excesso de caracteres"],
      correta: 2, explicacao: "Um dos “problemas que você não sabia que tinha”: os 90 caracteres cheios não cabem." },
    { id: "a9-t12", pergunta: "Na regra de criação de anúncio novo para teste, onde entra a análise dos anúncios dos concorrentes?",
      opcoes: ["Como um caminho a mais quando os seus próprios insumos não geram um anúncio novo, e numa análise periódica (cerca de uma vez por mês, conforme verba e entrada de concorrentes), não como regra a cada anúncio", "Obrigatoriamente antes de cada anúncio novo", "Nunca, porque copiar concorrente é proibido", "Só quando o cliente pedir"],
      correta: 0, explicacao: "Pôr o concorrente no centro da estratégia limita, e você pode estar modelando um anúncio que está dando ruim. Na primeira vez numa conta, porém, vale a auditoria completa com concorrentes." },
    { id: "a9-t13", pergunta: "No funil de VSL do Adriano, de 35 anúncios, uns dez não rodaram porque o Meta nem entregou. Como o otimizador deve tratar esses anúncios?",
      opcoes: ["Como não testados: dá para inferir, mas não afirmar que são ruins", "Como ruins, para um banco de anúncios negativados", "Como campeões em potencial, e subir verba neles", "Excluir, porque anúncio sem entrega polui a conta"],
      correta: 0, explicacao: "Pode ser que sejam ruins, pode ser que a IA do Meta já tenha decidido não entregar. Eles não foram para teste." },
    { id: "a9-t14", pergunta: "A Andréia tem uma conta de volume baixo e quer saber quando o Google decide qual combinação do anúncio responsivo mostrar mais. O que o Adriano explicou?",
      opcoes: ["Sempre depois de 30 dias, independentemente do volume", "Só depois de 1.000 impressões", "O Google decide por volume (por volta dos 100 cliques) ou, se o volume não chega, por tempo: em cerca de uma semana decide por amostragem", "Ele nunca decide; o rodízio é sempre igual"],
      correta: 2, explicacao: "Volume e tempo são as duas réguas. Com indicadores muito fortes decide antes; às vezes leva 120 ou 150 cliques." },
    { id: "a9-t15", pergunta: "A campanha está em maximizar cliques. Qual tende a ser a régua do Google para eleger o anúncio campeão?",
      opcoes: ["O anúncio com mais conversões", "O que trouxe o clique qualificado mais barato, porque a estratégia é de cliques", "O com a maior pontuação de otimização", "O mais recente"],
      correta: 1, explicacao: "A estratégia de lance influencia a decisão. Em maximizar conversões, a régua muda." },
    { id: "a9-t16", pergunta: "O otimizador sugeriu pausar um anúncio com três dias no ar e 12 cliques sem conversão. Que ajuste de regra a aula indica?",
      opcoes: ["Nenhum: anúncio sem conversão se exclui na hora", "Pedir para o otimizador ignorar anúncios", "Trocar a estratégia de lance para maximizar conversões", "Criar premissas mínimas (cliques, impressões e tempo de análise) e garantir que o auditor traga quantidade e tempo"],
      correta: 3, explicacao: "Performance depende do tempo e do volume. O exemplo de premissa citado foi o de 100 cliques." }
  ],

  pratica: [
    {
      id: "a9-p1",
      titulo: "Rascunhar as regras de negativação de termos de pesquisa",
      descricao: "Escrever como você decide, diante dos termos de pesquisa, o que negativa ou não: olhando primeiro a palavra-chave e a correspondência, os termos de concorrente, os que deveriam aparecer em outra campanha e as exceções (termos que trazem venda). Se quiser, escrever também em que momento você desiste de negativar e prefere mexer na palavra-chave, excluindo ou mudando a correspondência.",
      perguntas: [
        { id: "a9-pq01", pergunta: "Sua regra é “todo termo sem relação direta com a palavra-chave deve ser negativado”. Por que o Adriano diz que ela ainda não serve?",
          opcoes: ["Porque o Claude não entende português", "Porque regra de negativação só funciona por lista de palavras", "Porque “relação direta” é subjetivo: muda de gestor para gestor e precisa ser explicado, por exemplo transcrevendo uma aula sobre intencionalidade de palavra-chave", "Porque toda regra precisa de número mínimo de cliques"],
          correta: 2, explicacao: "O que não tem relação direta para um é diferente para outro. Ensine o conceito e ele faz o trabalho." },
        { id: "a9-pq02", pergunta: "Ao escrever quando trocar a correspondência em vez de continuar negativando, que variável o Adriano mandou incluir?",
          opcoes: ["O apetite a risco do cliente: um aguenta dois meses na ampla, outro não aguenta uma semana", "O horário em que o cliente responde o WhatsApp", "O número de anúncios por grupo", "A cor do site do cliente"],
          correta: 0, explicacao: "No fim sempre pesa o cliente que te contratou: a paciência, a visão e os concorrentes dele." }
      ]
    },
    {
      id: "a9-p2",
      titulo: "Conferir se o auditor entrega o que as regras exigem",
      descricao: "Com as regras escritas, voltar ao auditor construído na aula anterior e verificar se todas as informações e cruzamentos de que o otimizador precisa estão chegando (ex.: termo × palavra-chave × correspondência, quantidade e tempo, índice de qualidade). O que faltar, melhorar no auditor.",
      perguntas: [
        { id: "a9-pq03", pergunta: "Escrevendo as regras de anúncio, você percebe que precisa do índice de qualidade e ele não vem no relatório. O que fazer?",
          opcoes: ["Fazer o otimizador buscar o índice de qualidade sozinho", "Tirar o índice de qualidade das regras", "Pedir o dado ao cliente toda semana", "Voltar ao auditor e pedir que ele traga o índice de qualidade; quanto mais pobre o levantamento de dados, mais pobre a otimização"],
          correta: 3, explicacao: "Nenhuma tarefa do auditor deve ser absorvida pelo otimizador. Separados, fica fácil achar onde está o problema." }
      ]
    },
    {
      id: "a9-p3",
      titulo: "Construir a fase 2: Skill que sugere negativações",
      descricao: "Pedir ao Claude uma Skill que pegue os dados do auditor, aplique as suas regras de negativação aos termos de um grupo de anúncios e traga uma página com o que negativaria ou não, com o porquê de cada sugestão e os botões aprovar, recusar, aprovar todas e recusar todas.",
      perguntas: [
        { id: "a9-pq04", pergunta: "A Skill analisou 30 termos e sugeriu negativar 10. Por que o Adriano insiste em pedir o porquê de cada sugestão e de cada não sugestão?",
          opcoes: ["Porque o Google exige justificativa para negativar", "Porque os porquês mostram como ele está entendendo a sua instrução e revelam regras suas que estão erradas", "Porque assim a Skill gasta menos tokens", "Porque o cliente precisa assinar cada porquê"],
          correta: 1, explicacao: "Sem o porquê, você não sabe qual é a base da decisão. Os porquês são mais importantes que a própria sugestão." },
        { id: "a9-pq05", pergunta: "O Markus aplicou a Skill numa conta conectada e cerca de 50% das sugestões estavam certas. Como interpretar?",
          opcoes: ["Ainda está longe: continue refinando regras e exceções até chegar a 90, 100%, quando “azeitou de vez”", "Já pode liberar a fase 3", "A Skill não serve e deve ser apagada", "É o máximo possível com IA"],
          correta: 0, explicacao: "A fase 2 vem “com cabresto” justamente para medir isso antes de conceder liberdade." }
      ]
    },
    {
      id: "a9-p4",
      titulo: "Ensinar a Skill com o porquê do “não”",
      descricao: "Na Skill de negativação já em uso, registrar o motivo de cada sugestão recusada (pode ser falando, com transcrição de voz) e pedir à Skill que aprenda com esse feedback. Transformar em regra automática o que já é certeza, como a negativação de concorrentes com verificação de que o negócio existe na cidade.",
      perguntas: [
        { id: "a9-pq06", pergunta: "A Natália marca “não concordo” em algumas sugestões e segue em frente, sem dizer por quê. Qual foi a orientação?",
          opcoes: ["Parar de recusar e aprovar tudo", "Criar uma Skill nova a cada recusa", "Deixar como está, porque a Skill aprende sozinha com o clique", "Colocar o porquê de cada não e pedir que a Skill aprenda com o feedback; quanto mais porquês, menos esse cenário volta"],
          correta: 3, explicacao: "Ela já teve o trabalho de analisar e dizer não. Falta só registrar o motivo." }
      ]
    },
    {
      id: "a9-p5",
      titulo: "Usar o histórico das contas para achar padrões",
      descricao: "Para quem tem muitas contas e histórico: pedir ao Claude que analise a MCC (todas as campanhas de pesquisa, palavras-chave, termos e o que foi ou não negativado nos últimos 12 meses), encontre os padrões e os separe por nicho, para acelerar a escrita das regras. Quem não tem histórico escreve as regras manualmente, cliente a cliente.",
      perguntas: [
        { id: "a9-pq07", pergunta: "Numa MCC com dez contas de advogado, dez de imobiliária e dez de desentupidora, qual é a vantagem da análise histórica?",
          opcoes: ["Ela substitui o auditor", "Você não precisa escrever as regras do zero: os padrões de um ano já vêm quase prontos, e você ainda dá o contexto de como agir em cada nicho", "Ela libera a fase 3 imediatamente", "Ela dispensa a aprovação das sugestões"],
          correta: 1, explicacao: "Em um ano de histórico é muito difícil não aparecer quase tudo. Mesmo assim, as exceções continuam surgindo no dia a dia." }
      ]
    },
    {
      id: "a9-p6",
      titulo: "Escrever as regras de otimização de anúncios",
      descricao: "Mapear como você otimiza anúncios no Google Ads: premissas mínimas (cliques, impressões, tempo), como olha a performance conforme o cliente passa ou não as vendas, régua própria ou do cliente, índice de qualidade, alinhamento com palavra-chave e página, extensões e o que decide entre pausar, manter (ou melhorar) e criar novo para teste.",
      perguntas: [
        { id: "a9-pq08", pergunta: "Pelo mapeamento feito em aula, quais são, basicamente, as saídas possíveis da otimização de um anúncio?",
          opcoes: ["Aumentar lance, reduzir lance ou trocar a palavra-chave", "Duplicar, arquivar ou excluir", "Pausar, manter (ou manter e melhorar) ou criar um novo para teste", "Mudar a página, mudar a campanha ou mudar a conta"],
          correta: 2, explicacao: "Depois de toda a análise, sobra decidir entre esses três caminhos." },
        { id: "a9-pq09", pergunta: "A persona tem três dores, mas uma responde por quase tudo. Na regra de anúncio novo para teste, o que fazer?",
          opcoes: ["Escrever com um ângulo diferente da mesma dor principal, usando a fala do cliente", "Testar obrigatoriamente a segunda e a terceira dor", "Repetir o anúncio campeão sem mudanças", "Copiar o anúncio do concorrente mais forte"],
          correta: 0, explicacao: "Se uma dor é 90%, não compensa bater na segunda ou na terceira. E o auditor precisa estar preparado para trazer esse insumo." }
      ]
    },
    {
      id: "a9-p7",
      titulo: "Documentar o processo de otimização para a volta do tema",
      descricao: "Até a aula em que o otimizador volta (depois das aulas do fofoqueiro), escrever o próprio processo de otimização: ler os dados, decidir ou sugerir frente às regras e executar. Pode partir das aulas de otimização do Máquina, mandar analisar o que já foi feito nas contas e ir tratando as exceções.",
      perguntas: [
        { id: "a9-pq10", pergunta: "Na etapa de executar a otimização, o que a aula considera aceitável neste momento?",
          opcoes: ["Só execução automática, senão não é um agente", "Só execução pelo próprio cliente", "Só execução pela interface de recomendações do Google", "Executar manualmente (copiar e aplicar, como a Natália) ou por um botão de aprovar que já aplica; a execução automática vem no futuro"],
          correta: 3, explicacao: "Ler, decidir/sugerir e executar. A forma de executar evolui junto com as fases." }
      ]
    },
    {
      id: "a9-p8",
      titulo: "Preparar a infraestrutura do fofoqueiro",
      descricao: "Antes das próximas aulas: comprar e ativar um chip (o Adriano prefere pós-pago), já com o WhatsApp em conta Business, e deixar pronto o meio de pagamento para criar uma VPS na Hostinger, localizada no Brasil, no plano mais barato. Ela servirá só para manter o WhatsApp Web logado.",
      perguntas: [
        { id: "a9-pq11", pergunta: "Por que a VPS do fofoqueiro precisa estar no Brasil?",
          opcoes: ["Porque é mais barata que qualquer VPS no exterior", "Por segurança do WhatsApp: um número brasileiro logado em servidor no exterior, mandando mensagem no Brasil, chama atenção e pode dar ruim", "Porque a Hostinger só vende VPS no Brasil", "Porque a LGPD proíbe servidores fora do país"],
          correta: 1, explicacao: "Uma VPS que aparece como se estivesse na Finlândia já seria um alerta. Quem fizer diferente assume o risco de perder o número." },
        { id: "a9-pq12", pergunta: "Qual plano de VPS o Adriano recomendou e por quê?",
          opcoes: ["O mais completo, para já rodar outros agentes", "Um plano intermediário, para não travar", "O mais barato de todos: ele só vai simular um WhatsApp Web logado; se precisar aumentar, o próprio Claude avisa", "Nenhum: o fofoqueiro roda no celular"],
          correta: 2, explicacao: "Não vai rodar nada pesado ali. Ele mesmo paga um plano de quarenta e poucos reais." }
      ]
    }
  ]
};
