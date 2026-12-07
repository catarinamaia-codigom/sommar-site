// Perguntas frequentes do site, escritas como os clientes perguntam no WhatsApp.
// Cada página usa o seu conjunto. A página /perguntas-frequentes/ junta todas.
// Para editar: mude o texto entre aspas. Para nova pergunta, copie uma linha { p: '...', r: '...' }.

export type Pergunta = { p: string; r: string };
export type Grupo = { tema: string; itens: Pergunta[] };

export const FAQ_GERAL: Grupo[] = [
  {
    tema: 'O que é o Nanolux',
    itens: [
      { p: 'Nanolux é uma película?', r: 'Não. É uma resina transparente de bloqueio solar, aplicada em forma líquida direto sobre o vidro. Não tem cola nem filme plástico, por isso não forma bolhas, não descasca e não fica roxo com o tempo.' },
      { p: 'Vai deixar meu vidro escuro ou espelhado?', r: 'Não. O vidro com Nanolux mantém até 84% da luz visível (laudo NFRC). A vista, a claridade e a fachada continuam praticamente iguais.' },
      { p: 'Se é transparente, como bloqueia o calor?', r: 'A nanotecnologia filtra o infravermelho, que é a parte do sol que esquenta, e o ultravioleta, que desbota. A luz visível continua passando. No laudo NFRC, a rejeição de infravermelho foi de 90% e a de UV, de 99,9%.' },
      { p: 'Em quais vidros dá para aplicar?', r: 'Vidros comuns, temperados, laminados, espelhados e Low-E, sempre com avaliação técnica antes.' },
    ],
  },
  {
    tema: 'Resultados',
    itens: [
      { p: 'Quanto a temperatura cai de verdade?', r: 'Até 8°C a menos. No Tribunal de Justiça de Pernambuco, com 1.300 m² de vidro e 388 mil leituras de temperatura, a redução máxima passou de 9°C. O resultado de cada ambiente depende da orientação do sol, do vidro e da ventilação.' },
      { p: 'Vou gastar menos com ar-condicionado?', r: 'Sim. Com menos calor entrando, o aparelho trabalha menos. A redução pode chegar a 40% no custo com climatização, conforme o ambiente.' },
      { p: 'Protege móveis e produtos do desbotamento?', r: 'Sim. O UV é a principal causa de desbotamento, e o Nanolux bloqueia até 99% dele. Sofás, pisos de madeira, tapetes, obras de arte e produtos expostos duram mais.' },
      { p: 'Como sei que funcionou no meu vidro?', r: 'A equipe mede com sensores de UV e de energia solar e mostra a diferença no próprio vidro. Para quem precisa de relatório completo, a SOMMAR faz análise térmica com gráficos, orçada à parte.' },
    ],
  },
  {
    tema: 'Nanolux e película',
    itens: [
      { p: 'Já tenho película. Posso trocar por Nanolux?', r: 'Sim. A película é retirada e o vidro é limpo e preparado antes da aplicação da resina. A equipe avalia o estado do vidro na visita.' },
      { p: 'Qual dura mais?', r: 'Uma película costuma durar de 4 a 5 anos. O Nanolux tem 10 anos de garantia de eficiência, e a superfície tem dureza 4H, o dobro de uma película comum.' },
      { p: 'Fica com reflexo à noite, como a película espelhada?', r: 'Não. Como não espelha, de noite você continua enxergando lá fora, sem aquele efeito de espelho por dentro.' },
    ],
  },
  {
    tema: 'Aplicação, preço e garantia',
    itens: [
      { p: 'Precisa de obra ou tirar o vidro?', r: 'Não. A equipe limpa o vidro, protege as esquadrias e aplica a resina no lugar, com rolo. Os vidros continuam abrindo normalmente.' },
      { p: 'Quem faz a aplicação?', r: 'Equipe própria da SOMMAR, treinada para o Nanolux. Não terceirizamos a aplicação.' },
      { p: 'Qual é a garantia?', r: '10 anos de eficiência, com contrato padrão Nanolux.' },
      { p: 'Quanto custa?', r: 'Depende da metragem, do tipo de vidro e do acesso. Mande fotos e medidas aproximadas pelo WhatsApp e receba a proposta. A avaliação é gratuita.' },
    ],
  },
];

export const FAQ_RESIDENCIAS: Grupo[] = [
  {
    tema: 'Na sua casa',
    itens: [
      { p: 'Minha varanda pega sol a tarde inteira. Resolve?', r: 'É o caso mais comum que atendemos. O Nanolux bloqueia até 90% do infravermelho global e reduz em até 8°C a temperatura perto do vidro. Na avaliação, olhamos a posição do sol para dizer o que esperar no seu caso.' },
      { p: 'Funciona na cortina de vidro da varanda?', r: 'Sim. A aplicação é feita painel por painel, sem emendas, e a cortina continua abrindo e recolhendo normalmente.' },
      { p: 'Meu sofá e meu piso de madeira estão desbotando. Ajuda?', r: 'Sim. O UV responde por cerca de 40% das causas do desbotamento. Com o Nanolux, essa participação cai para 0,4%, e os móveis podem durar o dobro.' },
      { p: 'Minhas plantas vão sentir falta de luz?', r: 'O vidro continua deixando passar até 84% da luz visível, então o ambiente segue claro.' },
      { p: 'Vou continuar vendo o mar à noite?', r: 'Sim. O Nanolux não espelha, então de noite não aparece aquele reflexo por dentro que a película espelhada cria.' },
    ],
  },
  {
    tema: 'Condomínio e aplicação',
    itens: [
      { p: 'O condomínio precisa aprovar?', r: 'O Nanolux não escurece nem espelha o vidro, então a fachada continua igual. Mesmo assim, recomendamos avisar a administração. Enviamos a ficha técnica para facilitar.' },
      { p: 'Vai sujar ou bagunçar a casa?', r: 'A equipe protege esquadrias, piso e móveis próximos antes de aplicar, e não há cola nem retirada de vidro.' },
      { p: 'Quanto tempo leva?', r: 'Depende da metragem e do acesso aos vidros. O prazo vem na proposta, e a equipe é própria da SOMMAR.' },
      { p: 'Tenho película velha e roxa. Vocês tiram?', r: 'Sim. A película é retirada e o vidro é preparado antes da resina.' },
    ],
  },
  {
    tema: 'Investimento',
    itens: [
      { p: 'Vale mais a pena que cortina ou persiana?', r: 'Cortina e persiana bloqueiam a vista junto com o sol. O Nanolux bloqueia o calor e o UV e deixa a vista livre. Dá para usar os dois: a cortina vira escolha, não obrigação.' },
      { p: 'Qual é a garantia?', r: '10 anos de eficiência, conforme o contrato padrão Nanolux.' },
      { p: 'Como peço o orçamento?', r: 'Mande pelo WhatsApp fotos dos vidros, medidas aproximadas e para que lado eles estão virados. A avaliação é gratuita.' },
    ],
  },
];

export const FAQ_EMPRESAS: Grupo[] = [
  {
    tema: 'Operação',
    itens: [
      { p: 'Preciso fechar a loja ou o escritório?', r: 'Não necessariamente. A aplicação é planejada por áreas e pode ser feita em turno noturno, combinado na proposta.' },
      { p: 'Muda a identidade visual da fachada?', r: 'Não. O vidro continua transparente, e a comunicação visual da loja continua visível da rua.' },
      { p: 'Os produtos da vitrine param de desbotar?', r: 'Sim. O Nanolux bloqueia até 99% do UV, a principal causa de desbotamento de embalagens, roupas e mobiliário expostos.' },
      { p: 'Funciona em fachada de restaurante com sol da tarde?', r: 'Sim. É um dos usos mais comuns, como no McDonald\'s. O salão fica mais confortável e o ar-condicionado trabalha menos.' },
    ],
  },
  {
    tema: 'Retorno e comprovação',
    itens: [
      { p: 'Quanto economizo de energia?', r: 'A redução pode chegar a 40% no custo com climatização, conforme o ambiente. Para um número do seu prédio, fazemos análise térmica.' },
      { p: 'Dá para medir a economia e apresentar à diretoria?', r: 'Sim. A análise térmica registra a temperatura antes e depois da aplicação e gera relatório com gráficos e conclusões. O serviço é orçado à parte.' },
      { p: 'Tem laudo técnico?', r: 'Sim. Laudo internacional NFRC com o vidro de 3 mm testado com e sem Nanolux: ganho de calor solar de 0,87 para 0,32, rejeição de infravermelho de 90% e de UV de 99,9%.' },
    ],
  },
  {
    tema: 'Redes e instituições',
    itens: [
      { p: 'Atendem redes com unidades em várias cidades?', r: 'Sim. A SOMMAR atende em todo o Brasil e mantém o mesmo padrão em todas as unidades. McDonald\'s e Unimed já usam o Nanolux.' },
      { p: 'Atendem órgãos públicos e instituições?', r: 'Sim. Já atendemos o TJPE e o Sinduscon/PE, com documentação técnica e laudos.' },
      { p: 'Qual é a garantia para empresas?', r: '10 anos de eficiência, com contrato.' },
      { p: 'Como peço a proposta?', r: 'Mande fotos da fachada e a metragem aproximada de vidro pelo WhatsApp. Um consultor responde com a proposta e, se quiser, com a análise térmica.' },
    ],
  },
];

export const achatar = (g: Grupo[]) => g.flatMap((x) => x.itens);
