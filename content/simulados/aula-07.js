// Simulado da Aula 07 (Adriano Gianini): questões de treino, diferentes das da prova.
// Os ids não podem mudar depois de publicados.
(function () {
  const aula = ((window.AULAS || {})["adriano-ia-trafego"] || {})[7];
  if (!aula) return;
  aula.simulado = [
    { id: "a7-s01", pergunta: "O Adriano contou que criou uma Skill para um “BO” pessoal: comprar um freezer. O que essa Skill faz por ele?",
      opcoes: ["Compara só o preço do freezer em lojas grandes", "Cancela compras com fornecedores que atrasam", "Acha um freezer com as especificações de altura, largura e profundidade que cabem no espaço e que entregue no CEP dele", "Agenda a instalação com um técnico"],
      correta: 2, explicacao: "A ideia é virar uma assistente pessoal, como a do supermercado que acha os lugares que entregam na casa dele." },
    { id: "a7-s02", pergunta: "O Markus contou que lançou uma oferta de Black Friday para montar a IA de tráfego dos clientes e já estava recebendo leads. Como o Adriano conduziu a conversa?",
      opcoes: ["Deu um passo atrás: queria saber do ponto de vista de construção de IA, o que estava documentado no caderno de desabafo", "Pediu os números das campanhas para analisar ao vivo", "Sugeriu dobrar o preço da oferta", "Pediu que ele parasse de vender até terminar a mentoria"],
      correta: 0, explicacao: "O foco da aula era o que cada um construiu e onde travou, não os resultados comerciais." },
    { id: "a7-s03", pergunta: "Das dez etapas do processo de YouTube do Adriano, por que a definição de pauta é uma das mais complexas?",
      opcoes: ["Porque depende da gravação estar pronta", "Porque é a única feita por um funcionário", "Porque precisa de aprovação do cliente", "Porque há seis formas de gerar pauta, como lançamento, estratégia de canal e aleatória"],
      correta: 3, explicacao: "Por incrível que pareça, a primeira etapa é das mais difíceis; as mais fáceis entre as formas são estratégia de canal e aleatória." },
    { id: "a7-s04", pergunta: "O roteiro que o Jarvis gera aparece em tela cheia para o Adriano gravar. Como ele usa esse roteiro?",
      opcoes: ["Lê palavra por palavra no teleprompter", "Usa só como tópicos: bate o olho e fala do jeito dele, porque não gosta de ler", "Manda a equipe decorar", "Não usa roteiro nenhum"],
      correta: 1, explicacao: "Ele disse que, se fosse um conteúdo de rede social lido palavra por palavra, investiria mais nessa etapa." },
    { id: "a7-s05", pergunta: "O Daniel ia pagar uma API intermediária para rastrear WhatsApp. O que o Claude sugeriu, já que ele tinha um servidor contratado?",
      opcoes: ["Usar só o pixel do Meta", "Instalar o Evolution no próprio servidor (VPS) e usar de graça, o que cortou o custo da API intermediária", "Desistir do rastreamento de WhatsApp", "Trocar o WhatsApp por formulário"],
      correta: 1, explicacao: "Com isso, o rastreamento para o Google já estava rodando de forma automática. O Adriano pediu que ele documentasse e compartilhasse no grupo." },
    { id: "a7-s06", pergunta: "O Adriano separa os vídeos do canal de YouTube dos vídeos de abertura de funil. Qual é a diferença?",
      opcoes: ["Os do canal são curtos e os de abertura são longos", "Os do canal são pagos e os de abertura são orgânicos", "Os do canal são só para clientes antigos", "Os do canal servem para meio e fim de funil; os de boca de funil são conteúdos de grande volume de busca"],
      correta: 3, explicacao: "Cada tipo de vídeo tem um papel diferente na estratégia, e a pauta precisa respeitar isso." },
    { id: "a7-s07", pergunta: "A Camille travou ao devolver eventos do WhatsApp para o Meta, por causa da aprovação da API oficial. O que o Adriano comentou?",
      opcoes: ["Que para coisas de API oficial o retorno tende a ser bem rápido, seja bom ou ruim, e que ele tem certeza da conversão offline no Google, mas não no Meta", "Que a aprovação do Meta leva no mínimo seis meses", "Que API oficial não vale a pena para ninguém", "Que o Meta não aceita conversões vindas do WhatsApp"],
      correta: 0, explicacao: "Ele indicou outro especialista como mais seguro para responder sobre o Meta e lembrou que há intermediadores no mercado." },
    { id: "a7-s08", pergunta: "A Dayvina não entendia nada de criação de conteúdo. Como ela fez a sua social media, a Rose, aprender?",
      opcoes: ["Contratou uma social media para treinar a IA", "Fez um curso antes de construir", "Criou uma Skill que estudou um canal do YouTube: transcrever tudo, achar o padrão e aplicar para ela", "Copiou as legendas de um concorrente"],
      correta: 2, explicacao: "Depois separou a Rose em subagentes por tarefa (edição, copy, carrossel) e ela já agenda as postagens." },
    { id: "a7-s09", pergunta: "A Natália priorizou construir algo para “se vender” aos clientes de negócio local. O que ela construiu?",
      opcoes: ["Um CRM para os clientes", "Uma automação de lances no Google Ads", "Um gerador de anúncios em massa", "Relatórios que mostram o que ela fez e por que importa, e um “passar na cara” que mostra a fragilidade do cliente frente aos concorrentes da cidade"],
      correta: 3, explicacao: "Ela parte da dor de o cliente achar que o tráfego resolve tudo, quando oferta, atendimento e site também precisam ser melhores que os do concorrente." },
    { id: "a7-s10", pergunta: "A Natália admitiu que tudo ficou bagunçado. Por que o Adriano diz que o assunto organização só “pega” agora?",
      opcoes: ["Porque antes o Claude não tinha memória", "Porque organização só se ensina no fim da mentoria", "Porque ele falou de organização desde o começo, mas não doía em ninguém; quando a bagunça chega, fica mais fácil ensinar", "Porque a turma não tinha tokens suficientes"],
      correta: 2, explicacao: "Quem constrói muito chega à bagunça, e aí o conselho de organizar passa a fazer sentido." },
    { id: "a7-s11", pergunta: "Que formato o Adriano propôs para a próxima aula, a ser validado com a turma?",
      opcoes: ["Pegar algo extremamente complexo e fazer com a turma: o desenho, a visualização das etapas, a construção de cada uma e a junção num todo", "Uma aula só de perguntas e respostas", "Uma aula sobre como vender consultoria de IA", "Uma aula de revisão do Essencialismo"],
      correta: 0, explicacao: "Era onde ele percebia que a turma estava mais travada. Uma pesquisa ia confirmar onde cada um está." },
    { id: "a7-s12", pergunta: "Na enquete sobre quem já construiu ou sabe construir, um aluno disse “eu acredito que sei fazer”. Como o Adriano reagiu?",
      opcoes: ["Aceitou, porque acreditar é o que importa", "Quis tirar o “eu acredito”: é importante acreditar, mas ele precisa saber quem está de fato travado para destravar", "Pediu que ele saísse da enquete", "Passou um teste técnico na hora"],
      correta: 1, explicacao: "Quem está longe mas sabe fazer vai no grupo “fiz ou sei fazer”; ele queria achar os que estão longe de verdade." }
  ];
})();
