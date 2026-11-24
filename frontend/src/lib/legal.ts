// Termos de Uso e Política de Privacidade do Fintrack — fonte única do texto exibido em /termos e na
// tela de aceite. Usado no servidor e no navegador.
//
// AO ALTERAR QUALQUER TEXTO DESTE ARQUIVO QUE MUDE DIREITOS OU OBRIGAÇÕES:
//   1. atualize TERMS_VERSION e TERMS_UPDATED_AT;
//   2. atualize TermsOfUse.CURRENT_VERSION no backend para o MESMO valor.
// Todos os usuários verão a tela de aceite novamente e a API ficará bloqueada até aceitarem.
// Correções de digitação que não mudam o sentido não exigem nova versão.

export const TERMS_VERSION = '2026-11-24';
export const TERMS_UPDATED_AT = '24 de novembro de 2026';

/** Quem é o controlador dos dados (LGPD, art. 5º, VI). Preencha com nome/razão social e CPF/CNPJ. */
export const CONTROLLER_NAME = 'Fintrack';

/** Prazo, em dias, para atender pedidos do titular (LGPD, art. 19, II). */
export const DATA_REQUEST_DEADLINE_DAYS = 15;

export type LegalBlock = string | { list: string[] };

export type LegalSection = {
  id: string;
  title: string;
  blocks: LegalBlock[];
};

export type DataCategory = {
  category: string;
  data: string;
  source: string;
  purpose: string;
  legalBasis: string;
};

/** Resumo exibido na tela de aceite, antes do texto completo. */
export const ACCEPTANCE_HIGHLIGHTS: string[] = [
  'Coletamos seu nome, e-mail e foto da conta Google, e os gastos, cartões e despesas que você mesmo cadastra.',
  'Usamos esses dados apenas para fazer o Fintrack funcionar para você. Não vendemos dados, não exibimos anúncios e não usamos rastreadores de terceiros.',
  'Nunca pedimos senhas, dados bancários ou o número real dos seus cartões.',
  'Se você ativar o compartilhamento, as pessoas que entrarem pelo seu link verão seus gastos e o seu nome, e-mail e foto, conforme a permissão que você escolher.',
  'Registramos a data, a versão dos termos, o endereço IP e o navegador no momento deste aceite, como prova do seu consentimento.',
  'Os valores e gráficos são informativos: o Fintrack não é banco, instituição financeira nem consultoria.',
  'Você pode pedir acesso, correção, exportação ou exclusão dos seus dados a qualquer momento.',
];

export const DATA_COLLECTED: DataCategory[] = [
  {
    category: 'Dados da conta',
    data: 'Nome, endereço de e-mail e foto de perfil.',
    source: 'Sua conta Google, no momento do login.',
    purpose: 'Identificar e autenticar você, exibir seu perfil e identificar você para quem participa de um compartilhamento.',
    legalBasis: 'Execução do contrato (art. 7º, V).',
  },
  {
    category: 'Gastos variáveis',
    data: 'Nome, descrição/observação, valor, data, forma de pagamento (Pix, dinheiro ou cartão), cartão usado e número de parcelas.',
    source: 'Informados por você ou por quem você autorizou no compartilhamento.',
    purpose: 'Registrar seus gastos e calcular totais, parcelas, gráficos e histórico mensal.',
    legalBasis: 'Execução do contrato (art. 7º, V).',
  },
  {
    category: 'Cartões de crédito',
    data: 'Apelido do cartão, limite, dia de fechamento, dia de vencimento e cor. Não coletamos número, validade, código de segurança nem banco emissor.',
    source: 'Informados por você.',
    purpose: 'Organizar os gastos por cartão.',
    legalBasis: 'Execução do contrato (art. 7º, V).',
  },
  {
    category: 'Despesas fixas',
    data: 'Nome, descrição e valor de contas recorrentes.',
    source: 'Informados por você.',
    purpose: 'Somar as despesas recorrentes em cada mês.',
    legalBasis: 'Execução do contrato (art. 7º, V).',
  },
  {
    category: 'Compartilhamento',
    data: 'Se o compartilhamento está ativo, o nível de permissão, o link de convite e quem entrou nele (e quando).',
    source: 'Gerados quando você ativa o compartilhamento ou aceita um convite.',
    purpose: 'Permitir que outras pessoas acessem seus gastos e controlar o que cada uma pode fazer.',
    legalBasis: 'Execução do contrato (art. 7º, V) e consentimento, ao ativar o recurso (art. 7º, I).',
  },
  {
    category: 'Registro do aceite dos termos',
    data: 'Versão dos termos aceita, data e hora, endereço IP e identificação do navegador (user-agent).',
    source: 'Coletados automaticamente quando você aceita estes termos.',
    purpose: 'Provar que você aceitou os termos e qual versão aceitou.',
    legalBasis: 'Cumprimento de obrigação legal e exercício regular de direitos (art. 7º, II e VI; art. 8º, § 2º).',
  },
  {
    category: 'Dados técnicos',
    data: 'Cookie de sessão de login, preferência de tema (claro/escuro) guardada no seu navegador e registros técnicos de acesso da hospedagem (IP, data, hora e rota).',
    source: 'Gerados automaticamente pelo uso da aplicação.',
    purpose: 'Manter você conectado, lembrar sua preferência visual, garantir a segurança e diagnosticar falhas.',
    legalBasis: 'Execução do contrato e legítimo interesse (art. 7º, V e IX).',
  },
];

export const NOT_COLLECTED: string[] = [
  'Senhas: o login é feito pelo Google e o Fintrack não cria nem armazena senhas.',
  'Dados bancários, de agência ou conta, e acesso ao seu banco.',
  'Número, validade ou código de segurança de cartões.',
  'CPF, endereço, telefone, localização ou lista de contatos.',
  'Dados para publicidade: não usamos cookies de anúncio, pixels de rastreamento nem ferramentas de análise de terceiros.',
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'aceitacao',
    title: '1. Aceitação',
    blocks: [
      `Estes Termos de Uso regulam o uso do Fintrack, gerenciador financeiro pessoal oferecido por ${CONTROLLER_NAME}. Ao criar sua conta e marcar a opção de aceite, você declara que leu, entendeu e concorda com estes Termos e com a Política de Privacidade abaixo.`,
      'Se você não concordar, não use o serviço. Sem o aceite não é possível acessar o painel, cadastrar dados nem usar o compartilhamento.',
    ],
  },
  {
    id: 'servico',
    title: '2. O que é o Fintrack',
    blocks: [
      'O Fintrack é uma ferramenta gratuita para você registrar e acompanhar manualmente seus gastos variáveis, compras parceladas, cartões de crédito e despesas fixas, com totais, gráficos e histórico mensal.',
      {
        list: [
          'O Fintrack não se conecta a bancos e não movimenta dinheiro.',
          'O Fintrack não é banco, instituição de pagamento nem instituição financeira.',
          'O Fintrack não oferece consultoria financeira, contábil, fiscal ou de investimentos. Os cálculos são informativos e dependem dos dados que você informar.',
        ],
      },
    ],
  },
  {
    id: 'conta',
    title: '3. Conta e acesso',
    blocks: [
      'O acesso é feito exclusivamente com uma conta Google. Sua conta no Fintrack é criada automaticamente no primeiro login, com o nome, e-mail e foto informados pelo Google.',
      {
        list: [
          'Você é responsável por manter sua conta Google segura e por toda atividade feita a partir dela.',
          'Avise-nos pelo contato indicado ao final se suspeitar de uso indevido da sua conta.',
          'O serviço é destinado a maiores de 18 anos. Menores de idade só podem usá-lo com autorização e acompanhamento dos pais ou responsáveis legais.',
        ],
      },
    ],
  },
  {
    id: 'uso-permitido',
    title: '4. Regras de uso',
    blocks: [
      'Você se compromete a usar o Fintrack apenas para organizar finanças pessoais ou familiares, de forma lícita. É proibido:',
      {
        list: [
          'tentar acessar dados de outras pessoas sem autorização ou contornar os controles de acesso;',
          'explorar falhas, sobrecarregar, automatizar requisições em massa ou interferir no funcionamento do serviço;',
          'inserir conteúdo ilícito, ofensivo, que viole direitos de terceiros ou que contenha código malicioso;',
          'cadastrar dados pessoais de terceiros sem ter base legal para isso;',
          'usar o serviço para lavagem de dinheiro, fraude ou qualquer atividade ilegal.',
        ],
      },
      'Se você encontrar uma falha de segurança, informe-nos pelo contato abaixo antes de divulgá-la.',
    ],
  },
  {
    id: 'compartilhamento',
    title: '5. Compartilhamento de gastos',
    blocks: [
      'Você pode, se quiser, gerar um link para que outras pessoas acessem seus gastos. Ao fazer isso:',
      {
        list: [
          'quem entrar pelo link verá seus gastos, cartões e despesas fixas, além do seu nome, e-mail e foto;',
          'o que essa pessoa pode fazer depende da permissão escolhida por você: apenas visualizar, adicionar gastos ou editar tudo;',
          'você também verá o nome, e-mail e foto de quem entrou no seu compartilhamento;',
          'qualquer pessoa com o link e uma conta Google pode entrar enquanto o compartilhamento estiver ativo — envie-o só a quem você confia;',
          'você pode remover participantes, gerar um novo link ou desativar o compartilhamento a qualquer momento, e quem participa pode sair quando quiser.',
        ],
      },
      'Alterações feitas por participantes com permissão de edição são de responsabilidade de quem as fez e de quem concedeu a permissão.',
    ],
  },
  {
    id: 'conteudo',
    title: '6. Seus dados e conteúdo',
    blocks: [
      'Os dados que você cadastra são seus. Você nos autoriza a armazená-los e processá-los apenas na medida necessária para prestar o serviço a você e às pessoas com quem você decidir compartilhá-los.',
      'Você é responsável pela exatidão do que cadastra. Recomendamos manter suas próprias cópias de informações importantes.',
    ],
  },
  {
    id: 'disponibilidade',
    title: '7. Disponibilidade e mudanças no serviço',
    blocks: [
      'O Fintrack é oferecido gratuitamente e "no estado em que se encontra". Buscamos mantê-lo disponível e seguro, mas não garantimos funcionamento ininterrupto ou livre de erros. Podemos fazer manutenções, alterar, incluir ou remover funcionalidades.',
      'Se decidirmos encerrar o serviço, avisaremos com antecedência razoável sempre que possível, para que você possa solicitar uma cópia dos seus dados.',
    ],
  },
  {
    id: 'responsabilidade',
    title: '8. Limitação de responsabilidade',
    blocks: [
      'Na extensão permitida pela lei, o Fintrack não se responsabiliza por decisões financeiras tomadas com base nas informações exibidas, por dados cadastrados incorretamente, por indisponibilidades temporárias ou por danos causados pelo uso indevido da sua conta Google por terceiros.',
      'Nada nestes Termos limita direitos que você tenha como consumidor nos termos do Código de Defesa do Consumidor (Lei nº 8.078/1990).',
    ],
  },
  {
    id: 'encerramento',
    title: '9. Suspensão e encerramento',
    blocks: [
      'Você pode deixar de usar o Fintrack a qualquer momento e pedir a exclusão da sua conta e dos seus dados pelo contato abaixo.',
      'Podemos suspender ou encerrar contas que violem estes Termos ou a lei, ou para proteger o serviço e outros usuários, informando o motivo quando isso não for proibido por lei ou comprometer uma investigação.',
    ],
  },
  {
    id: 'alteracoes',
    title: '10. Alterações destes termos',
    blocks: [
      'Podemos atualizar estes Termos e a Política de Privacidade. Toda versão tem uma data de identificação, mostrada no topo desta página. Quando houver mudança relevante, você verá esta tela de aceite novamente e só poderá continuar usando o serviço depois de aceitar a nova versão.',
    ],
  },
  {
    id: 'lei',
    title: '11. Lei aplicável e foro',
    blocks: [
      'Estes Termos são regidos pelas leis da República Federativa do Brasil, em especial o Marco Civil da Internet (Lei nº 12.965/2014), a Lei Geral de Proteção de Dados (Lei nº 13.709/2018) e o Código de Defesa do Consumidor. Fica eleito o foro do domicílio do usuário para resolver eventuais conflitos.',
    ],
  },
];

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'finalidades',
    title: 'Como usamos seus dados',
    blocks: [
      'Tratamos seus dados somente para:',
      {
        list: [
          'criar sua conta, autenticar seu acesso e manter você conectado;',
          'armazenar e exibir seus gastos, cartões e despesas fixas e calcular totais, parcelas, gráficos e histórico;',
          'operar o compartilhamento de gastos quando você o ativar ou aceitar um convite;',
          'registrar e comprovar o aceite destes termos;',
          'garantir a segurança do serviço, prevenir fraudes e abusos e corrigir falhas;',
          'cumprir obrigações legais e atender ordens de autoridades competentes.',
        ],
      },
      'Não vendemos, alugamos nem cedemos seus dados para fins de marketing. Não fazemos perfilamento para publicidade nem tomamos decisões automatizadas que afetem seus interesses.',
    ],
  },
  {
    id: 'compartilhamento-dados',
    title: 'Com quem os dados são compartilhados',
    blocks: [
      {
        list: [
          'Google: usado para autenticação. O Google nos envia seu nome, e-mail e foto; o tratamento feito pelo Google segue a política de privacidade dele.',
          'Provedores de infraestrutura (hospedagem da aplicação e banco de dados), que armazenam e processam os dados em nosso nome, sob obrigação de confidencialidade e segurança.',
          'Pessoas que você autorizar pelo compartilhamento de gastos, conforme a seção 5 dos Termos.',
          'Autoridades públicas, quando houver obrigação legal ou ordem judicial.',
        ],
      },
      'Alguns desses provedores, como o Google, podem armazenar dados fora do Brasil. Nesses casos, a transferência ocorre conforme o art. 33 da LGPD, com fornecedores que adotam padrões de proteção compatíveis.',
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies e armazenamento local',
    blocks: [
      {
        list: [
          'Cookies de sessão (NextAuth): essenciais para manter você conectado com segurança. Sem eles o login não funciona.',
          'Armazenamento local do navegador (localStorage): guarda apenas sua preferência de tema claro ou escuro.',
        ],
      },
      'Não usamos cookies de publicidade, de análise ou de rastreamento de terceiros.',
    ],
  },
  {
    id: 'retencao',
    title: 'Por quanto tempo guardamos os dados',
    blocks: [
      {
        list: [
          'Dados da conta e dados financeiros: enquanto sua conta estiver ativa. Itens que você exclui são removidos do banco de dados no ato da exclusão.',
          'Após um pedido de exclusão da conta, apagamos ou anonimizamos seus dados em até 30 dias, exceto o que a lei nos obrigar ou permitir manter.',
          'Registros de aceite dos termos: mantidos enquanto a conta existir e pelo prazo necessário ao exercício regular de direitos, mesmo após a exclusão da conta.',
          'Registros técnicos de acesso: pelo tempo exigido em lei (Marco Civil da Internet, art. 15) ou necessário para a segurança do serviço.',
        ],
      },
    ],
  },
  {
    id: 'seguranca',
    title: 'Segurança',
    blocks: [
      'Adotamos medidas técnicas e administrativas para proteger seus dados, entre elas:',
      {
        list: [
          'comunicação criptografada (HTTPS) entre seu navegador e o servidor;',
          'login delegado ao Google, sem senhas armazenadas pelo Fintrack;',
          'tokens de acesso assinados e de curta duração entre o site e a API;',
          'isolamento por conta: toda leitura e escrita é verificada no servidor, e só você e quem você autorizou acessam seus dados.',
        ],
      },
      'Nenhum sistema é totalmente invulnerável. Se ocorrer um incidente de segurança que possa trazer risco ou dano relevante a você, comunicaremos você e a Autoridade Nacional de Proteção de Dados (ANPD), conforme o art. 48 da LGPD.',
    ],
  },
  {
    id: 'direitos',
    title: 'Seus direitos como titular (LGPD, art. 18)',
    blocks: [
      'Você pode, a qualquer momento e gratuitamente, solicitar:',
      {
        list: [
          'confirmação de que tratamos seus dados e acesso a eles;',
          'correção de dados incompletos, inexatos ou desatualizados;',
          'anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a lei;',
          'portabilidade dos seus dados em formato estruturado;',
          'eliminação dos dados tratados com base no consentimento e exclusão da conta;',
          'informação sobre com quem compartilhamos seus dados;',
          'informação sobre a possibilidade de não consentir e suas consequências, e revogação do consentimento;',
          'revisão de decisões automatizadas e oposição a tratamentos irregulares.',
        ],
      },
      `Muitos dados podem ser corrigidos ou excluídos por você mesmo, dentro do aplicativo. Para os demais pedidos, use o contato abaixo; responderemos em até ${DATA_REQUEST_DEADLINE_DAYS} dias. Você também pode apresentar reclamação à ANPD (gov.br/anpd).`,
      'Revogar o consentimento ou recusar estes termos impede o uso do serviço, já que os dados são indispensáveis ao seu funcionamento.',
    ],
  },
];
