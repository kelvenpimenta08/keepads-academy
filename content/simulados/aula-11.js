// Simulado da Aula 11 (Adriano Gianini): questões de treino, diferentes das da prova.
// Os ids não podem mudar depois de publicados.
(function () {
  const aula = ((window.AULAS || {})["adriano-ia-trafego"] || {})[11];
  if (!aula) return;
  aula.simulado = [
    { id: "a11-s01", pergunta: "O otimizador construído na mentoria cobriu só termos de pesquisa e palavra-chave. Por que o Adriano considerou a cadeira do otimizador encerrada mesmo assim?",
      opcoes: ["Porque o resto da otimização é feito automaticamente pelo Google", "Porque anúncio, página e orçamento não precisam de agente", "Porque a lógica de termos de pesquisa e palavra-chave é a mesma para o resto; cada um encaixa o próprio processo", "Porque o tempo da mentoria acabou"],
      correta: 2, explicacao: "Ele pode mostrar como otimiza, mas quem constrói vai colocar o próprio processo dentro da mesma lógica." },
    { id: "a11-s02", pergunta: "Um aluno desiste de documentar o processo porque “cada cliente é um caso”. O que o Adriano disse sobre ter um processo seguido sempre?",
      opcoes: ["Que é muito difícil seguir 100%, por variáveis como economia, fim de ano e notícias, mas o que é pragmático e dá o mesmo resultado nas dez vezes deve ser processualizado primeiro", "Que todo processo bem feito funciona 100% das vezes", "Que processo só vale para contas grandes", "Que é melhor não ter processo e confiar na intuição"],
      correta: 0, explicacao: "Ele mesmo não acredita num processo seguido 100% sempre. Isso traz alívio: começa-se pelo que é repetível." },
    { id: "a11-s03", pergunta: "O Valdimir nota que o custo por lead do gerenciador é duas a três vezes maior que o real, porque chegam muito mais contatos no WhatsApp do cliente. Qual foi a resposta de fundo do Adriano?",
      opcoes: ["Que é só ignorar o WhatsApp e confiar no gerenciador", "Que custo por lead nunca deve ser usado como régua", "Que o certo é dobrar a verba até os números baterem", "Que não existe otimização profissional sem saber o resultado gerado; e que ele, de algum jeito, já decide, então precisa transformar isso em regra"],
      correta: 3, explicacao: "Ele nunca negociou com empresário que não queria mostrar o resultado. Mas quem otimiza sem o dado já tem um critério na cabeça e deve escrevê-lo." },
    { id: "a11-s04", pergunta: "O Adriano contou que, nas aulas de Excel que dava no Senac, a turma errava “8 + 5 × 3”. O que essa história explica sobre esta aula?",
      opcoes: ["Que a IA ainda erra contas simples", "Que, quando falta a base, vale dar um passo atrás e revisar o fundamento (aqui, a otimização) antes de seguir com o agente", "Que planilha é melhor que agente para otimizar", "Que a turma deveria fazer um curso de matemática"],
      correta: 1, explicacao: "A turma lá pediu mais quatro horas de matemática básica. Aqui, ele decidiu emendar uma aula de otimização, mesmo a ATP não sendo uma mentoria de tráfego." },
    { id: "a11-s05", pergunta: "No Google Ads, qual atalho de teclado o Adriano ensinou para ir direto à listagem de campanhas?",
      opcoes: ["Ctrl + C", "Apertar G e depois C", "Shift + Tab", "Apertar C duas vezes"],
      correta: 1, explicacao: "Ele é “o cara dessa visão”: a lista de campanhas é o ponto de partida da análise." },
    { id: "a11-s06", pergunta: "A Camille tem 90% dos clientes no Meta e quer adaptar tudo o que foi dito sobre Google. Pela aula, o que basicamente se otimiza no Meta?",
      opcoes: ["Palavra-chave, termos de pesquisa e lance", "Somente públicos de interesse", "Somente a página de destino", "Criativo, orçamento e estrutura de campanha; o Meta é dez vezes mais fácil de otimizar que o Google"],
      correta: 3, explicacao: "O Google é “a visão do inferno”, com muito mais elementos. No Meta, com o Andrômeda, público praticamente virou criativo." },
    { id: "a11-s07", pergunta: "Com o Andrômeda 2.0, o Meta passou a indicar a jornada de compra (topo, meio e fundo) em conjuntos diferentes, e não mais tudo num conjunto só. O que o Adriano fez de imediato?",
      opcoes: ["Não mudou de cara: “não se mexe em time que está ganhando”; na escala, com criativo validado, ele segue no 1-1", "Reestruturou todas as campanhas no mesmo dia", "Passou a usar uma campanha por criativo", "Abandonou o Andrômeda"],
      correta: 0, explicacao: "É uma mudança, e ele não a faz de cara em quem está performando. Jornada de compra continua existindo; o que muda é onde ela fica." },
    { id: "a11-s08", pergunta: "A análise de hierarquia foi mostrada numa campanha com um grupo só. E se a campanha tiver seis grupos de anúncios?",
      opcoes: ["Analisa-se só o grupo com mais gasto", "Analisa-se a campanha inteira como um bloco", "Repete-se a mesma análise grupo a grupo: a campanha pode estar ruim com três grupos ruins e dois muito bons", "Junta-se tudo num grupo para simplificar"],
      correta: 2, explicacao: "Por isso ele simplificou o exemplo. Com vários grupos, a análise fica mais complexa, mas a lógica é a mesma." },
    { id: "a11-s09", pergunta: "No Meta, com três públicos manuais num mesmo conjunto, como saber de qual deles veio a conversão, segundo a experiência do Adriano?",
      opcoes: ["O gerenciador mostra a conversão por interesse", "Pelo relatório de termos de pesquisa", "Pela taxa de cliques de cada interesse", "Não há como no mesmo conjunto: é preciso separar no mínimo em conjuntos; ferramentas como o AdEspresso faziam isso automaticamente"],
      correta: 3, explicacao: "Ele perguntou a vários especialistas, até recentemente, e a resposta é a mesma. No Google, os termos de pesquisa dão essa certeza." },
    { id: "a11-s10", pergunta: "Pela régua imaginária de escala do Adriano, por que às vezes é melhor ter dez campanhas de mil reais por dia do que uma de dez mil?",
      opcoes: ["Porque o Meta cobra menos de campanhas pequenas", "Porque o cliente prefere relatórios separados", "Porque escalar fica mais difícil a cada faixa (100 a 500, 500 a mil, mil a 10 mil) e a escala horizontal muitas vezes traciona mais", "Porque campanhas grandes são bloqueadas"],
      correta: 2, explicacao: "Se a campanha está respondendo à verba, não precisa espalhar. Mas, quando trava, horizontalizar costuma funcionar." },
    { id: "a11-s11", pergunta: "Sobre mexer em orçamento no Meta, o que o Adriano disse sobre risco e ritmo?",
      opcoes: ["Que aumentar e reduzir têm o mesmo risco e se faz uma vez por semana", "Que reduzir é menos perigoso que aumentar, e que no Meta se otimiza a cada dois ou três dias, raramente esperando uma ou duas semanas", "Que reduzir verba sempre derruba a campanha", "Que só se mexe em orçamento uma vez por mês"],
      correta: 1, explicacao: "Às vezes a única otimização é pausar os criativos estourados e baixar o orçamento. E essa otimização é muito mais comum no Meta que no Google." },
    { id: "a11-s12", pergunta: "Um cliente quer leads, mas o gestor sobe uma campanha com objetivo de tráfego “porque o clique é mais barato”. O que a aula diz sobre objetivo de campanha no Meta?",
      opcoes: ["O Meta é pragmático: se é lead, é lead; se é venda, é venda; usar outro objetivo deixa muito difícil performar", "Tráfego é sempre o melhor objetivo para começar", "O objetivo não faz diferença com o Andrômeda", "O certo é sempre usar o objetivo de engajamento"],
      correta: 0, explicacao: "Para mensagens, há quem prefira um objetivo ou outro; o Adriano sempre preferiu engajamento. Mas, no geral, o objetivo é o que você quer receber." }
  ];
})();
