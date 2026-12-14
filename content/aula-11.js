// Mentoria Adriano Gianini (Agentes de IA para Tráfego Pago): conteúdo da Aula 11,
// extraído da transcrição completa da aula.
// Os ids (a11-...) não podem mudar depois que a equipe começar a estudar,
// porque o progresso de cada card fica salvo pelo id.
window.AULAS = window.AULAS || {};
window.AULAS["adriano-ia-trafego"] = window.AULAS["adriano-ia-trafego"] || {};
window.AULAS["adriano-ia-trafego"][11] = {
  numero: 11,
  titulo: "Regras e hierarquia de otimização",
  resumo: "O encerramento da cadeira do otimizador: os quatro cenários do otimizador de anúncios, as regras de gatilho que decidem quando otimizar, a gravação de tela para documentar o processo, a hierarquia de otimização da rede de pesquisa do Google Ads (da palavra-chave à estratégia de lance) e a otimização de criativo, orçamento, estrutura e contas no Meta Ads com o Andrômeda.",

  flashcards: [
    { id: "a11-c01", pergunta: "Qual ficou sendo o grande gargalo da turma para construir o otimizador?", resposta: "Documentar o próprio processo. Enquanto você não conseguir documentar como otimiza, não tem como construir um agente que otimize por você." },
    { id: "a11-c02", pergunta: "O que é o “peão otimizador” (ou auxiliar de otimizador)?", resposta: "Um agente que faz o trabalho pesado: puxa o relatório, condensa o que está bom, o que está ruim, o que ele faria e o que não faria. Quem toma a decisão é você. Ele vira otimizador depois." },
    { id: "a11-c03", pergunta: "Por que o Adriano encerrou a cadeira do otimizador só com termos de pesquisa e palavra-chave?", resposta: "Porque a lógica de termos de pesquisa e palavra-chave é a mesma para o resto. O jeito dele otimizar é um; cada um vai colocar o próprio processo." },
    { id: "a11-c04", pergunta: "Em que ordem o otimizador de anúncios deve evoluir?", resposta: "Começa analisando texto (Google Ads). Depois entra a análise de imagem e, por último, a de vídeo." },
    { id: "a11-c05", pergunta: "Quais são os quatro cenários (a escada de baixo para cima) do otimizador de anúncios?", resposta: "1) Anúncio sem impressão; 2) com impressão/clique, mas sem conversão; 3) com conversão, mas sem saber se gera venda; 4) sabendo de fato quanto vende, o “suprassumo” da otimização. Em nenhum deles dá para ignorar." },
    { id: "a11-c06", pergunta: "Como o Adriano reescreveu a regra do Marcos sobre anúncio que não roda?", resposta: "“Se após 24 horas as impressões forem menores ou iguais a 50, faça tal coisa.” Você define o número (10, 20, 50); o importante é virar regra." },
    { id: "a11-c07", pergunta: "Qual é o exemplo de regra de gatilho com “o que acontecer primeiro”?", resposta: "Otimizar sempre que tiver mil impressões, ou cem cliques, ou sete dias, o que acontecer primeiro. No pior cenário, a decisão sai em sete dias." },
    { id: "a11-c08", pergunta: "Dá para ter um processo de otimização seguido 100% das vezes?", resposta: "Muito difícil: há variáveis de economia, fim de ano, momento do cliente, promoção, notícias. Mas o que é pragmático (fez dez vezes, deu o resultado nas dez) é o primeiro a processualizar." },
    { id: "a11-c09", pergunta: "O que é, para o Adriano, uma regra de otimização?", resposta: "Um gatilho para decidir se otimiza ou não. Sem ela, você vira escravo da ansiedade e mexe nas campanhas todo dia, às vezes três vezes ao dia." },
    { id: "a11-c10", pergunta: "Toda otimização precisa de um porquê. Quais exemplos ele deu?", resposta: "Encontrei uma oportunidade de melhoria; o CAC está acima do teto; não está convertendo. Campanha com CAC abaixo do teto e sem oportunidade de melhoria não se otimiza." },
    { id: "a11-c11", pergunta: "Teste é otimização?", resposta: "Não. “Otimização é otimização, teste é teste.” E a regra mais universal: nunca coloque uma campanha de performance em risco por conta de um teste." },
    { id: "a11-c12", pergunta: "Qual é a forma mais simples de regra de decisão, para quem não quer criar gatilhos complexos?", resposta: "Analisar todo santo dia (não necessariamente otimizar), com gatilhos de alerta como estouro de CAC e verba que não gasta. Quem quiser ser mais agressivo cruza com verba potencial e CPC para prever os cliques do dia." },
    { id: "a11-c13", pergunta: "Qual é o caminho mais rápido para documentar o processo de otimização?", resposta: "Gravar a tela sempre que for otimizar, narrando a lógica (se não cair o braço), por um período como duas semanas. Depois mandar a IA transcrever e achar o padrão. Mesmo sem explicação nenhuma, o Claude “faz milagre”." },
    { id: "a11-c14", pergunta: "Qual é a alternativa à gravação de tela para gerar valor rápido?", resposta: "Olhar o que você faz todo santo dia, aquilo que faz oitenta mil vezes, e construir algo que resolva essa rotina. Depois, com o tempo que sobrar, você decide onde aprofundar." },
    { id: "a11-c15", pergunta: "O que o Adriano disse sobre otimizar sem saber o resultado gerado?", resposta: "“Não existe otimização profissional sem saber o resultado que eu estou gerando.” O mínimo é UTM. Ainda assim, quem não tem o dado deve setar uma regra (ex.: custo por conversão de 15 reais que o cliente diz estar bom)." },
    { id: "a11-c16", pergunta: "Por que o Meta é “dez vezes mais fácil” de otimizar que o Google?", resposta: "Porque, basicamente, é criativo, orçamento e estrutura de campanha. E o objetivo de campanha é pragmático: se é lead, é lead; se é venda, é venda." },
    { id: "a11-c17", pergunta: "O que é a hierarquia de otimização?", resposta: "A ordem em que se analisa cada elemento, porque o resultado de um muda o julgamento do outro. Ex.: não adianta otimizar a página se a correspondência ampla está trazendo termo nada a ver." },
    { id: "a11-c18", pergunta: "Qual é a ordem preferida do Adriano na rede de pesquisa do Google Ads?", resposta: "Primeiro a campanha (CAC em relação ao teto), depois palavra-chave, termos de pesquisa e anúncios; em seguida locais e dados demográficos; depois página; orçamento; e por último estratégia de lance." },
    { id: "a11-c19", pergunta: "Por que separar campanhas que venderam das que não venderam?", resposta: "Porque campanha que não vendeu está em validação, é outro processo. Otimizar é melhorar, e o que é melhor que não vender é vender. A venda é o validador mais universal de uma campanha." },
    { id: "a11-c20", pergunta: "O que fazer com uma campanha que vendeu, conforme o CAC?", resposta: "Estourou muito o CAC: decidir se ainda vale salvar. No limite: otimizar sem pressão, para ver se baixa. Abaixo ou muito abaixo: “pau na máquina”. Com cliente com muito medo, ir devagar mesmo com margem." },
    { id: "a11-c21", pergunta: "Por que a palavra-chave destrava o anúncio e os termos de pesquisa?", resposta: "Porque é por ela que se vê se os termos ruins vêm dela, e porque o anúncio só é profissional se foi feito para a palavra-chave. Invertendo a ordem, você pode culpar um anúncio quando a culpa era da palavra." },
    { id: "a11-c22", pergunta: "Por que locais e dados demográficos são as otimizações que pedem mais alerta?", resposta: "Porque reduzem, às vezes muito, o tamanho do público. Numa campanha já no limite de volume, é como botar um “celtinha” para puxar uma caçamba. Só mexe com volume de sobra ou quando está muito ruim." },
    { id: "a11-c23", pergunta: "Qual é o guia do Adriano para mexer em dados demográficos?", resposta: "O tamanho do público “desconhecido”. Quanto maior, menos ele confia que o Google tem informação daquele nicho. Se a maioria das conversões vem do desconhecido, ele nem mexe." },
    { id: "a11-c24", pergunta: "Quando é permitido avaliar uma página (Google ou Meta)?", resposta: "Só quando há certeza, ainda que em nível de tese, de que o público certo chegou a ela. Se de 100 cliques, 80 vieram de termo nada a ver, sobram 20: amostra pequena demais." },
    { id: "a11-c25", pergunta: "Qual é a regra de orçamento pelo CAC, com teto de 100?", resposta: "Em 120 (no limite ou um pouco acima): otimiza e não aumenta, talvez até reduza. Em 70 ou 80 (alguma margem): aumenta um pouco, 10 a 20%. Em 50 (muita margem): “só se vive uma vez”, sempre limitado pela coragem do cliente." },
    { id: "a11-c26", pergunta: "O que a estratégia de lance inteligente faz de verdade?", resposta: "Não segmenta público: filtra comportamentos e sinais contextuais a partir do histórico da conta e da campanha. É o “berço da IA do Google Ads” e acessa tudo o que o Google sabe, não só o que o anunciante vê." },
    { id: "a11-c27", pergunta: "Qual é o “criativo de escala” que o Adriano busca no Meta?", resposta: "Um criativo que bate 50% do CAC (ou menos) no arranque. Historicamente aparecem um ou dois a cada 30 criativos; se escala por seis meses, ele está feliz. O de 90% ou 100% do CAC sustenta a folha, mas não dá volume." },
    { id: "a11-c28", pergunta: "O que fazer com criativos que não rodaram (sem impressão)?", resposta: "Não dá para dizer se são bons ou ruins: não rodaram. Deixe a campanha de performance quieta, isole esses criativos em outra campanha e coloque para rodar." },
    { id: "a11-c29", pergunta: "Como o Adriano aumenta o orçamento lendo os sinais?", resposta: "Aumenta uns 20% e observa por uma janela de um ou dois dias. CAC caiu: aumenta 50%. Manteve: aumenta 100%. Subiu pouco: pode ir a 200%. O que der errado, segura. O sinal pós-aumento importa mais que a porcentagem." },
    { id: "a11-c30", pergunta: "Qual é a tarefa final da aula para construir o otimizador?", resposta: "Jogar a transcrição da aula no Claude, separar Google e Meta e pedir um roteiro de otimização. Antes de construir, pedir que ele aponte o que você faz e não foi dito. Para ir além, gravar a tela." }
  ],

  // Prova teórica (nível difícil, situações práticas). "correta" é o índice da opção certa;
  // a ordem das opções é embaralhada a cada tentativa.
  prova_teorica: [
    { id: "a11-t01", pergunta: "Um gestor abre o gerenciador três vezes ao dia e mexe nas campanhas sempre que algo “parece estranho”. Pela aula, o que falta a ele?",
      opcoes: ["Um painel com mais métricas", "Regras de otimização: gatilhos que decidem se ele otimiza ou não, para não virar escravo da ansiedade", "Mais campanhas para diluir o risco", "Um cliente que libere mais verba"],
      correta: 1, explicacao: "Regra de otimização é gatilho. Sem ela, você é refém da ansiedade, ainda que o Adriano prefira isso a não otimizar quando precisa." },
    { id: "a11-t02", pergunta: "Uma campanha está com CAC bem abaixo do teto e você não vê nenhuma oportunidade de melhoria, mas quer trocar a estratégia de lance “para ver o que acontece”. O que a aula diz?",
      opcoes: ["Deve trocar, porque toda campanha precisa ser otimizada toda semana", "Deve trocar só se o cliente aprovar", "Deve duplicar a campanha e trocar na cópia dentro da mesma conta", "Isso é teste, não otimização, e nunca se coloca uma campanha de performance em risco por conta de um teste"],
      correta: 3, explicacao: "Sem oportunidade de melhoria, não há o que otimizar. E a regra mais universal é não arriscar a performance por um teste." },
    { id: "a11-t03", pergunta: "A taxa de conversão de uma landing page está ruim e o gestor já quer refazer a página. Nos termos de pesquisa, a correspondência ampla está trazendo buscas sem relação com o serviço. O que fazer primeiro?",
      opcoes: ["Arrumar a base: só se avalia uma página quando há certeza de que o público certo está chegando a ela", "Refazer a página, porque página é o que mais pesa", "Aumentar o orçamento para ter mais amostra", "Trocar a estratégia de lance para maximizar cliques"],
      correta: 0, explicacao: "É o exemplo que abre a hierarquia: otimizar a página sem saber se o público é qualificado pode ser tempo perdido." },
    { id: "a11-t04", pergunta: "Você pula direto para os anúncios e pausa o que está com métrica ruim. Depois descobre que ele estava ruim porque a palavra-chave do grupo não aparecia no texto. Que erro de hierarquia foi cometido?",
      opcoes: ["Olhar anúncios antes do orçamento", "Olhar anúncios antes dos dados demográficos", "Julgar o anúncio antes da palavra-chave: o anúncio só é profissional se foi feito para ela, e a culpa podia ser da palavra", "Não ter olhado a estratégia de lance antes"],
      correta: 2, explicacao: "A palavra-chave destrava anúncio e termos de pesquisa. Invertendo a ordem, você culpa o anúncio pelo erro da palavra." },
    { id: "a11-t05", pergunta: "Um grupo tem uma “salada de fruta” de palavras-chave de interesses diferentes e um anúncio genérico para todas. Que sintoma você espera ver?",
      opcoes: ["Ótimas métricas em uma palavra e péssimas no resto", "Tudo com métrica ruim, em todas as palavras", "Métricas boas, mas sem conversão", "Nenhuma impressão no grupo"],
      correta: 1, explicacao: "Com anúncio genérico, fica tudo ruim. Se o anúncio tivesse focado em uma ou duas palavras, ficaria bom para elas e ruim para o resto." },
    { id: "a11-t06", pergunta: "No relatório de idade e sexo de uma campanha, 70% das conversões vêm do público “desconhecido”. Um colega sugere pausar o desconhecido para “limpar” a segmentação. O que a aula diz?",
      opcoes: ["Correto, porque público desconhecido é sempre ruim", "Pausar só nos fins de semana", "Manter só homens e mulheres conhecidos para ter controle", "Não mexer: o Google tem pouca informação desse nicho, e pausar o desconhecido corta 70% do que converte"],
      correta: 3, explicacao: "O desconhecido é o guia: quanto maior, menos o Adriano confia nos dados demográficos daquele nicho, e ele nem mexe." },
    { id: "a11-t07", pergunta: "Um negócio local tem verba curta e a campanha já está no limite de volume de palavras-chave. O gestor quer excluir duas faixas de idade e três cidades com desempenho mediano. Pela aula:",
      opcoes: ["Cuidado: locais e demográficos reduzem o público, e numa campanha sem volume isso pode travá-la; só se mexe com volume de sobra ou quando o resultado está muito ruim", "Deve excluir tudo o que é mediano para concentrar a verba", "Deve excluir e, no mesmo dia, trocar a estratégia de lance", "Deve excluir só as cidades, porque idade não importa no Google"],
      correta: 0, explicacao: "É o “celtinha puxando uma caçamba”. Excluir cidades faz sentido quando, por exemplo, três de cinco estão muito ruins e ainda sobra volume." },
    { id: "a11-t08", pergunta: "O teto de CAC de um cliente é 100 reais. A campanha está em 120. Qual é a regra de orçamento do Adriano?",
      opcoes: ["Aumentar 20% para ganhar volume", "Pausar a campanha imediatamente", "Otimizar e não aumentar o orçamento; talvez a otimização seja até reduzi-lo", "Dobrar a verba para sair da fase de aprendizado"],
      correta: 2, explicacao: "No limite do CAC (ou um pouco acima), otimiza e não aumenta. No Meta, baixar de 100 para 80 ou 50 por dia muitas vezes faz o CAC voltar." },
    { id: "a11-t09", pergunta: "De 80% a 90% do faturamento de um cliente vem de uma única campanha, que já converte a 25%. Um analista quer trocar a estratégia de lance “para chegar a 70%”. O que o Adriano faria?",
      opcoes: ["Trocaria, porque estratégia de lance é a primeira otimização", "Trocaria, mas só no fim de semana", "Trocaria e aumentaria o orçamento junto", "Não mexeria: a troca coloca o faturamento em risco (uma semana de aprendizado e outra de ajuste do Google) e os números mostram que nem vale o teste"],
      correta: 3, explicacao: "Ele só mexe na estratégia de lance quando não coloca em risco ou quando realmente depende dela para o que quer." },
    { id: "a11-t10", pergunta: "Um sex shop só consegue anunciar praticamente a palavra “sex shop”, mas o perfil de compra muda com sexo, idade, computador do trabalho ou de casa e horário. Como filtrar quem compra?",
      opcoes: ["Criando um grupo para cada perfil com segmentação manual", "Com a estratégia de lance inteligente, que filtra comportamentos e sinais contextuais pelo histórico da conta e da campanha", "Com mais palavras-chave negativas", "Não tem como: todo mundo que pesquisa a palavra recebe o anúncio igual"],
      correta: 1, explicacao: "Esses sinais não estão acessíveis para segmentar. Como o banco que aprende o padrão do seu cartão, o lance aprende o padrão histórico de conversões." },
    { id: "a11-t11", pergunta: "Você subiu 30 criativos no Meta. Três performaram muito, três rodaram pouco e 24 praticamente não tiveram impressão. Um colega diz que o Meta “já analisou” e que os 24 são ruins. Pela aula:",
      opcoes: ["Está certo: o algoritmo descartou os ruins", "Os 24 devem ser apagados para não poluir a conta", "Se não rodaram, não dá para saber se são bons; deixe a campanha de performance quieta e isole os 24 em outra campanha para rodar", "Deve aumentar a verba da mesma campanha até os 24 rodarem"],
      correta: 2, explicacao: "As mídias decidem por tempo ou por volume. Sem impressão, não há julgamento possível. Por isso o Adriano raramente passa de cinco criativos." },
    { id: "a11-t12", pergunta: "Você quer testar uma estrutura 1-3-5 (uma campanha, três conjuntos, cinco criativos em cada) e precisa garantir que cada conjunto receba verba rápido. Qual é a escolha do Adriano?",
      opcoes: ["ABO, porque o CBO demora demais para distribuir quando há muitos conjuntos e assim ele controla a verba de cada um", "CBO, porque é sempre mais eficiente", "Advantage+ com um conjunto só", "Três contas de anúncio diferentes"],
      correta: 0, explicacao: "Para testar muitos conjuntos, ele obrigatoriamente vai para ABO. O Google, em comparação, é “CBO de nascença”." },
    { id: "a11-t13", pergunta: "No Meta, você aumentou o orçamento em 20%. Depois de um ou dois dias, o CAC caiu. Pela escada de sinais do Adriano, o próximo passo é:",
      opcoes: ["Voltar ao orçamento anterior por segurança", "Manter e esperar duas semanas", "Reduzir 20% para confirmar o efeito", "Aumentar uns 50%: CAC caindo depois do aumento é o sinal mais raro e melhor"],
      correta: 3, explicacao: "Caiu: 50%. Manteve: 100%. Subiu pouco: pode ir a 200%. O que der errado, segura. O sinal importa mais que a porcentagem." },
    { id: "a11-t14", pergunta: "Teto de CAC de 100. Opção A: 100 conversões a 100 reais. Opção B: 50 conversões a 50 reais. Na lógica do Adriano para a maioria dos clientes:",
      opcoes: ["B, porque o CAC menor sempre vence", "Tanto faz, o lucro é igual", "A: é esperado que o CAC suba quando a verba aumenta, e se ganha no volume", "B, porque o cliente nunca aceita CAC no teto"],
      correta: 2, explicacao: "Ter margem é justamente o que permite aumentar. A exceção são clientes que jogam com caixa futuro, como imobiliária." },
    { id: "a11-t15", pergunta: "Uma campanha antiga do Google Ads começou a cair. Um gestor vindo do Meta sugere duplicá-la para “renovar” a performance. O que a aula diz?",
      opcoes: ["Funciona igual ao Meta: a cópia sempre performa melhor", "No Google, duplicar não leva o histórico: toda campanha nova começa sem histórico da campanha (só a conta tem inteligência) e perde para uma campanha já tracionada", "No Google, a cópia herda o histórico e o lance", "Duplicar é proibido no Google Ads"],
      correta: 1, explicacao: "O Google tem duas regras: histórico da campanha e histórico da conta. No Meta, bizarramente, a duplicada muitas vezes performa melhor." },
    { id: "a11-t16", pergunta: "Uma campanha rende muito bem a 500 reais por dia na conta de performance, mas não aguentou quando subiu para mil. O que o Adriano costuma fazer?",
      opcoes: ["Levar o que performa para a outra conta (a de teste) a 500 por dia: muitas vezes ela aguenta lá e ganha tração mais rápido", "Insistir nos mil até o algoritmo estabilizar", "Pausar a campanha e começar outra do zero", "Concentrar tudo numa campanha só para não dividir o aprendizado"],
      correta: 0, explicacao: "Escalar em várias contas, assim como em várias campanhas, traz uma tração que uma só não dá. E ele não gosta de ter toda a performance numa campanha: é “roleta-russa”." }
  ],

  pratica: [
    {
      id: "a11-p1",
      titulo: "Escrever as regras de gatilho de otimização",
      descricao: "Listar quando você otimiza e por quê. Transformar cada critério em regra objetiva, no formato “se após X, métrica tal for menor ou igual a Y, faça Z”, e definir gatilhos como “mil impressões, cem cliques ou sete dias, o que acontecer primeiro”. Incluir os alertas (estouro de CAC, verba que não gasta) e as exceções (“e se...”).",
      perguntas: [
        { id: "a11-pq01", pergunta: "Você definiu: “otimizar sempre que tiver mil impressões, ou cem cliques, ou sete dias, o que acontecer primeiro”. Uma campanha pequena não bateu nem mil impressões nem cem cliques. O que acontece?",
          opcoes: ["Nada: o agente espera até bater uma das métricas", "O agente pausa a campanha automaticamente", "No pior cenário, a decisão sai em sete dias: um dos três gatilhos sempre acontece em no máximo uma semana", "A regra deixa de valer e você volta a olhar todo dia"],
          correta: 2, explicacao: "É por isso que o tempo entra na regra: do ponto de vista agêntico, um dos três vai acontecer no máximo em sete dias." },
        { id: "a11-pq02", pergunta: "Você trava porque quer prever todas as situações antes de escrever as regras. Qual conselho da aula alivia isso?",
          opcoes: ["Construir primeiro o auxiliar de otimizador, que traz a sugestão e deixa a decisão com você; ele vira otimizador depois", "Esperar ter um ano de dados antes de escrever qualquer regra", "Copiar as regras de outro gestor sem adaptar", "Deixar o Claude decidir sozinho desde o primeiro dia"],
          correta: 0, explicacao: "Você não está construindo o otimizador, está construindo o auxiliar dele. Dá para relaxar." }
      ]
    },
    {
      id: "a11-p2",
      titulo: "Mapear os quatro cenários do otimizador de anúncios",
      descricao: "Para o otimizador de anúncios do Google Ads (começando pelo texto), escrever o caminho de otimização de cada degrau da escada: anúncio sem impressão; com impressão e clique, mas sem conversão; com conversão, mas sem saber se vende; e com a venda conhecida (no site ou pelo cruzamento com o cliente).",
      perguntas: [
        { id: "a11-pq03", pergunta: "Um cliente não informa se as conversões viram venda. Como o otimizador deve tratar os anúncios dele?",
          opcoes: ["Ignorar a conta até o cliente mandar os dados", "Seguir um caminho de otimização por conversão e custo mesmo assim, sabendo que é o “mundo fechado” do Google Ads", "Otimizar só por CTR", "Pausar os anúncios com mais conversões, porque podem ser falsas"],
          correta: 1, explicacao: "Nenhum dos quatro cenários pode ser ignorado. Saber a venda é o suprassumo, mas sem ela ainda é preciso tomar um caminho." }
      ]
    },
    {
      id: "a11-p3",
      titulo: "Gravar a tela enquanto otimiza e extrair o processo",
      descricao: "Durante cerca de duas semanas, gravar a tela toda vez que for otimizar (Google ou Meta), narrando a lógica se possível. Usar o gravador nativo do Windows ou do Mac, o OBS ou o Zoom. Depois mandar a IA transcrever e encontrar o seu padrão de otimização.",
      perguntas: [
        { id: "a11-pq04", pergunta: "Você não quer gravar a tela porque, no meio da otimização, faz outras coisas que não têm nada a ver. O que o Adriano respondeu?",
          opcoes: ["Que então é melhor escrever o processo à mão", "Que é preciso comprar um gravador profissional", "Que a gravação só serve se for narrada do começo ao fim", "Que é só pausar quando terminar ou dizer à IA para considerar só os trechos dentro do gerenciador de anúncios"],
          correta: 3, explicacao: "A IA consegue decupar só o momento em que você está otimizando. E o botão de pausar resolve o resto." },
        { id: "a11-pq05", pergunta: "A gravação pelo Zoom com conta gratuita parou no meio. Qual foi a observação do Adriano?",
          opcoes: ["Que a conta gratuita tem limite de tempo e você precisa reiniciar; no fim do dia, o gravador nativo resolve", "Que o Zoom não grava a tela compartilhada", "Que só o OBS pago funciona", "Que a gravação precisa ser feita pelo celular"],
          correta: 0, explicacao: "Windows e Mac têm gravador nativo e o OBS é gratuito. Não há segredo para não gravar." }
      ]
    },
    {
      id: "a11-p4",
      titulo: "Separar campanhas que venderam das que não venderam",
      descricao: "Classificar as campanhas de cada cliente em dois processos: as que não venderam (em validação) e as que venderam. Dentro das que venderam, marcar se estão muito acima do teto de CAC, no limite ou abaixo, e escrever a ação padrão de cada faixa.",
      perguntas: [
        { id: "a11-pq06", pergunta: "Uma campanha gastou o mês todo e não gerou nenhuma venda. Por que o Adriano a tira do processo de otimização?",
          opcoes: ["Porque campanha sem venda sempre deve ser apagada", "Porque o Google não deixa otimizar campanha sem conversão", "Porque otimizar é melhorar, e o que é melhor que não vender é vender: ela está em validação, que é outro processo", "Porque ela ainda está na fase de aprendizado"],
          correta: 2, explicacao: "Sem a venda, o validador mais universal, você perde a base para saber o que está certo." },
        { id: "a11-pq07", pergunta: "Uma campanha vendeu, mas está muito acima do teto de CAC. Qual é a decisão dessa faixa?",
          opcoes: ["Pau na máquina", "Aumentar 10% a 20%", "Otimizar sem pressão e esperar baixar", "Decidir se ainda vale salvá-la ou não"],
          correta: 3, explicacao: "No limite, otimiza para ver se baixa; abaixo do teto, acelera; estourado demais, a pergunta é se vale salvar." }
      ]
    },
    {
      id: "a11-p5",
      titulo: "Seguir a hierarquia de otimização na rede de pesquisa",
      descricao: "Num caso simples (uma campanha, um grupo), percorrer a ordem: campanha em relação ao teto de CAC, palavra-chave, termos de pesquisa, anúncios, locais e dados demográficos, página, orçamento e estratégia de lance. Com mais grupos, repetir a análise grupo a grupo. Anotar o que cada etapa destravou na seguinte.",
      perguntas: [
        { id: "a11-pq08", pergunta: "Uma palavra-chave mostra taxa de conversão de cerca de 30%, logo depois de um lançamento que aqueceu o público por um mês. Como o Adriano leu esse número?",
          opcoes: ["Como prova de que a palavra merece todo o orçamento", "Como real, mas não rotineiramente real: em duas semanas deve voltar para a média de 4% ou 5%", "Como erro de rastreamento que deve ser corrigido", "Como sinal para trocar a estratégia de lance"],
          correta: 1, explicacao: "Quem pesquisa depois de um lançamento já está muito aquecido. O número é verdadeiro, mas não é a rotina da campanha." }
      ]
    },
    {
      id: "a11-p6",
      titulo: "Otimizar criativo e orçamento no Meta",
      descricao: "Em cada campanha que vendeu, otimizar primeiro os criativos e depois o orçamento, pela mesma régua de CAC (ou custo por lead, ou por conversão). Procurar o criativo de escala (50% do CAC ou menos), pausar os estourados, reduzir de 20% a 50% quando estourar ou estiver perto e aumentar com cuidado, lendo os sinais a cada dois ou três dias.",
      perguntas: [
        { id: "a11-pq09", pergunta: "Numa campanha com cinco criativos, dois performaram muito e três não entregaram nada. A campanha virou de performance. O que fazer?",
          opcoes: ["Deixá-la com os dois e não colocá-la em risco; só quando perder performance, trazer um criativo para tentar salvá-la", "Colocar logo cinco criativos novos nela para testar", "Duplicá-la e apagar a original", "Trocar para ABO e dividir em três conjuntos"],
          correta: 0, explicacao: "Você lutou para achar os criativos de performance. Testes novos ficam em stand-by ou em outra campanha." },
        { id: "a11-pq10", pergunta: "Um criativo converte a 90% do teto de CAC de forma estável. Como o Adriano o enxerga?",
          opcoes: ["Como o criativo de escala ideal", "Como um criativo para pausar imediatamente", "Como um criativo que sustenta a operação, mas não dá volume; o de escala bate 50% do CAC ou menos", "Como um criativo para levar à conta de teste"],
          correta: 2, explicacao: "O de 90% ou 100% do CAC paga a folha de pagamento, mas o volume vem de quem nasce na metade do teto." }
      ]
    },
    {
      id: "a11-p7",
      titulo: "Separar conta de teste e conta de performance",
      descricao: "Para clientes que investem a partir de uns 10 mil por mês, ter ao menos duas contas de anúncio no Meta (além da contingência): uma de teste e uma de performance. O que for bom ou muito bom no teste vai para a performance; e o que performa muito pode ser levado para a outra conta para ganhar tração.",
      perguntas: [
        { id: "a11-pq11", pergunta: "Por que ter mais de uma conta de anúncio é mais simples no Meta do que no Google Ads?",
          opcoes: ["Porque o Meta cobra menos por conta", "Porque no Meta não há limite de campanhas", "Porque o Google proíbe contas de teste", "Porque no Meta, se cai uma conta ou BM, você cria outra; no Google, a conta está ligada ao CPF ou CNPJ"],
          correta: 3, explicacao: "Uma conta que investe um milhão por mês pede umas três a cinco contas; a partir de uns 10 mil, duas já valem." }
      ]
    },
    {
      id: "a11-p8",
      titulo: "Transformar a aula no roteiro do seu otimizador",
      descricao: "Colocar a transcrição desta aula no Claude, separar Google Ads e Meta Ads e pedir um roteiro de otimização. Antes de construir, pedir que ele aponte tudo o que você faz e não foi dito, para deixar o roteiro mais robusto. Para ser ainda mais criterioso, complementar com as gravações de tela.",
      perguntas: [
        { id: "a11-pq12", pergunta: "Você seguiu o caminho 1 (roteiro da aula mais o que você faz) e não cobriu tudo. Como o Adriano avalia o resultado?",
          opcoes: ["Como trabalho perdido, porque não chegou a 100%", "Como um ganho: se não chegou no 80/20, chegou no 60/40, e 60% do trabalho manual ficou semiautomático", "Como motivo para esperar a próxima aula", "Como sinal de que é melhor contratar uma ferramenta pronta"],
          correta: 1, explicacao: "Depois disso, com a gravação de tela, não há mais segredo para ter um agente de otimização, semiautônomo ou autônomo." }
      ]
    }
  ]
};
