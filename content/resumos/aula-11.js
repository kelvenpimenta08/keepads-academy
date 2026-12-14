// Resumo por hora e mapa mental da Aula 11 (Adriano Gianini), feitos a partir da transcrição completa.
(function () {
  const aula = ((window.AULAS || {})["adriano-ia-trafego"] || {})[11];
  if (!aula) return;
  aula.fases = [
    {
      hora: 1,
      tempo: "0:00 a 1:00",
      titulo: "Regras de gatilho e o começo da hierarquia",
      ideia: "Para fechar a cadeira do otimizador, o Adriano começa pelo otimizador de anúncios e descobre que o gargalo da turma é documentar o próprio processo. Ele dá um passo atrás: mostra o que são regras de gatilho, como gravar a tela para achar o seu padrão e por que separar campanha que vendeu de campanha que não vendeu.",
      aprender: [
        "O gargalo agora é documentar o processo. Se for doloroso, comece por um peão otimizador: um auxiliar que puxa o relatório, condensa o que está bom e o que está ruim e sugere o que faria. Você decide, e ele vira otimizador depois.",
        "O otimizador de anúncios começa pelo texto do Google Ads e tem uma escada de quatro cenários: sem impressão, com clique e sem conversão, com conversão sem saber se vende e com a venda conhecida. Nenhum deles pode ser ignorado.",
        "Regra boa é objetiva: se após 24 horas as impressões forem menores ou iguais a 50, faça tal coisa. Ou otimizar a cada mil impressões, cem cliques ou sete dias, o que acontecer primeiro. Você define os números e pode acrescentar quantas exceções quiser.",
        "Regra de otimização é gatilho para decidir se otimiza ou não; sem ela, você vira escravo da ansiedade. Toda otimização tem um porquê, como CAC acima do teto. Teste não é otimização, e nunca se coloca uma campanha de performance em risco por um teste.",
        "Para documentar sem sofrer, grave a tela sempre que for otimizar, por umas duas semanas, narrando a lógica se der. Depois a IA transcreve e acha o padrão. Mesmo sem explicação, o Claude faz milagre.",
        "Não existe otimização profissional sem saber o resultado gerado; o mínimo é UTM. Mesmo assim, quem não tem o dado deve setar uma regra, como um custo por conversão que o cliente diz estar bom.",
        "A hierarquia importa: não se otimiza a página se a correspondência ampla traz termo nada a ver. Campanha que não vendeu está em validação e é outro processo. Na que vendeu, o CAC define a ação: muito acima, decidir se salva; no limite, otimizar sem pressão; abaixo, pau na máquina."
      ],
      executar: [
        "Escrever as suas regras de gatilho no formato se após X, métrica menor ou igual a Y, faça Z.",
        "Mapear o caminho de otimização dos quatro cenários do otimizador de anúncios.",
        "Gravar a tela toda vez que for otimizar, por cerca de duas semanas, e pedir à IA o seu padrão.",
        "Separar as campanhas de cada cliente entre as que venderam e as que estão em validação."
      ],
      frase: "Regra de otimização é gatilho para decidir se otimiza ou não otimiza, senão você vira escravo."
    },
    {
      hora: 2,
      tempo: "1:00 ao fim",
      titulo: "Da palavra-chave ao lance, e o jogo do Meta",
      ideia: "O Adriano completa a hierarquia da rede de pesquisa do Google Ads, da palavra-chave à estratégia de lance, explicando o que cada etapa destrava. Depois mostra como otimiza criativo, orçamento, estrutura e contas no Meta com o Andrômeda, e fecha a cadeira do otimizador com a tarefa de montar o roteiro.",
      aprender: [
        "A palavra-chave vem primeiro porque destrava termos e anúncios: o anúncio só é profissional se foi feito para ela. Com salada de fruta de palavras, o anúncio genérico fica ruim em tudo. Invertendo a ordem, você culpa o anúncio pelo erro da palavra.",
        "Locais e dados demográficos reduzem o público, por isso pedem mais alerta e só se mexe com volume de sobra. O guia dos demográficos é o público desconhecido: se a maioria das conversões vem dele, não se mexe.",
        "Só se avalia uma página quando há certeza de que o público certo chegou a ela. A rede de pesquisa dá essa calma pelos termos de pesquisa; no Meta, para saber qual público manual converteu, era preciso separar em conjuntos.",
        "No orçamento, com teto de CAC de 100: em 120, otimiza e não aumenta; com alguma margem, aumenta de 10 a 20%; com muita margem, só se vive uma vez, sempre dentro da coragem do cliente. A estratégia de lance vem por último e só se mexe quando não coloca a campanha em risco.",
        "A estratégia de lance inteligente não segmenta: filtra comportamentos e sinais contextuais pelo histórico da conta e da campanha. É o que salva quem só pode anunciar uma palavra, como um sex shop, em que cada perfil compra de um jeito.",
        "No Meta, a maior rotina é criativo e orçamento, nessa ordem. O criativo de escala bate 50% do CAC ou menos e aparece um ou dois a cada 30. Criativo que não rodou não foi julgado: isole em outra campanha. Para testar muitos conjuntos, ABO.",
        "Ao aumentar verba, o esperado é o CAC subir, e o que manda é o sinal pós-aumento. Duplicar campanha no Meta muitas vezes funciona; no Google, a cópia não leva o histórico. Escalar em várias campanhas ou contas, com uma de teste e uma de performance, traz tração."
      ],
      executar: [
        "Percorrer uma campanha de pesquisa na ordem da hierarquia e anotar o que cada etapa destravou.",
        "Conferir o tamanho do público desconhecido antes de mexer em idade, sexo e renda.",
        "Montar a escada de orçamento do Meta por sinais e revisar a cada dois ou três dias.",
        "Colocar a transcrição da aula no Claude, separar Google e Meta e pedir o roteiro do otimizador."
      ],
      frase: "Não coloque uma campanha de performance em risco."
    }
  ];
  aula.mapa = {
    centro: "Regras e hierarquia de otimização",
    ramos: [
      { titulo: "Documentar o processo", itens: ["Peão otimizador primeiro", "Gravar a tela por duas semanas", "IA acha o padrão", "Resolver a rotina diária"] },
      { titulo: "Regras de gatilho", itens: ["24 horas e 50 impressões", "Mil impressões, cem cliques ou sete dias", "Toda otimização tem um porquê", "Teste não é otimização"] },
      { titulo: "Otimizador de anúncios", itens: ["Texto, depois imagem e vídeo", "Sem impressão", "Clique sem conversão", "Conversão sem venda conhecida", "Venda conhecida"] },
      { titulo: "Hierarquia no Google Ads", itens: ["Campanha e teto de CAC", "Palavra-chave antes de termos e anúncios", "Locais e demográficos com cautela", "Página só com público certo", "Orçamento e, por último, lance"] },
      { titulo: "Orçamento e lance", itens: ["No limite do CAC, não aumenta", "Alguma margem, 10 a 20%", "Lance filtra sinais pelo histórico", "Lance só sem risco"] },
      { titulo: "Meta com Andrômeda", itens: ["Criativo antes do orçamento", "Criativo de escala a 50% do CAC", "Isolar o que não rodou", "ABO para muitos conjuntos", "Sinais pós-aumento"] },
      { titulo: "Escala e contas", itens: ["Duplicar funciona no Meta, não no Google", "Escala horizontal", "Conta de teste e de performance", "Nada de roleta-russa"] }
    ]
  };
})();
