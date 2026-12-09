// content.mjs — todo o texto do README (PT-BR), vindo do portfólio (assets/js/i18n/pt.js) e do curriculo.pdf.
// Os cards SVG e o Markdown leem daqui, então os dois nunca divergem.
export const SITE = 'https://bernardopatriarca.netlify.app';
export const ZELA_APP = 'https://zela-tcc.netlify.app/';
export const REPO = 'https://github.com/BernardoPatriarca';
export const EMAIL = 'bernardopatriarca2026@gmail.com';

export const hero = {
  name: 'Bernardo Patriarca',
  role: 'Engenheiro Full-Stack · Java & Angular',
  value: 'Construo sistemas em Java e Angular de ponta a ponta: microsserviços em Quarkus e Spring Boot com Hibernate, Kafka e RabbitMQ, dados em PostgreSQL e telas em Angular com PrimeNG.',
  now: 'Hoje na IDS Software (Volaris Group · Constellation Software), em uma suíte de saúde pública usada por municípios brasileiros.',
  status: 'Aberto a vagas remotas · Brasil, UTC−3',   // TODO(bernardo): o currículo diz "remoto ou híbrido"
};

export const links = [
  { id: 'portfolio', label: 'Portfólio', href: `${SITE}/?lang=pt`, alt: 'Portfólio de Bernardo Patriarca' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/bernardopatriarca', alt: 'LinkedIn de Bernardo Patriarca' },
  { id: 'email', label: 'E-mail', href: `mailto:${EMAIL}`, alt: 'Enviar e-mail para Bernardo Patriarca' },
  { id: 'curriculo', label: 'Currículo (PDF)', href: `${SITE}/curriculo.pdf`, alt: 'Baixar o currículo em PDF' },
];

export const about = [
  'Sou engenheiro full-stack com 3 anos construindo sistemas de gestão em Java e Angular. Hoje trabalho na **IDS Software** (Volaris Group · Constellation Software), no módulo de Saúde de uma suíte de gestão pública usada por municípios brasileiros.',
  'Escrevo meu código à mão e gosto de entender o sistema por inteiro: o SQL, a JVM, as mensagens entre serviços, o contrato da API e a tela que o usuário vê. Procuro uma vaga **Pleno**, remota ou híbrida, em um time que entregue software em produção e leve a sério code review e testes.',
];
export const info = [
  'Pato Branco, PR · Brasil (UTC−3)',
  'Bacharelado em Sistemas de Informação, UNIMATER (2024 a 2028)',
  'Técnico em Análise e Desenvolvimento de Sistemas, SENAI (2022 a 2023)',
  'Português nativo · inglês avançado (C1)',
];

export const metrics = [
  ['40 min', 'em média para resolver um chamado de cliente (prazo máximo de 2h30)'],
  ['30 min', 'para corrigir uma falha interna, com 90% dos chamados no prazo'],
  ['5%', 'da sprint gasto com defeitos, contra um limite de 25% da empresa'],
  ['90%', 'das tarefas de sprint entregues dentro da estimativa'],
];

export const jobs = [
  {
    title: 'Desenvolvedor Full-Stack · IDS Software e Assessoria (Volaris Group)', dates: 'mai/2026 – atual',
    bullets: [
      'Microsserviços em Java e Quarkus sobre o framework interno da empresa (F17), com Hibernate/JPA, auditoria com Hibernate Envers e comunicação assíncrona via Kafka e RabbitMQ.',
      'Atuo em todos os projetos do módulo de Saúde, incluindo integrações com a RNDS (Rede Nacional de Dados em Saúde), o CADSUS e o sistema municipal de Posturas, e APIs REST para os apps móveis da empresa.',
      'Chamados de clientes resolvidos em 40 minutos em média (prazo máximo de 2h30), cerca de 5% da sprint com defeitos (limite de 25%) e 90% das tarefas dentro da estimativa.',
    ],
  },
  {
    title: 'Desenvolvedor de Sistemas · Supera Sistemas', dates: 'mai/2024 – mai/2026',
    bullets: [
      'Conduzi sozinho a migração do sistema para versões mais recentes do Java e do Angular.',
      'Desenvolvi um aplicativo de CRM que funciona offline, com Firestore como banco local e sincronização posterior com a API.',
      'Integrei APIs do Google (Agenda, Maps) e do WhatsApp, com PostgreSQL, SQL Server e MongoDB, e fui responsável pelos deploys e pelo versionamento do time.',
    ],
  },
];

export const zela = {
  name: 'Zela',
  status: 'TCC · escrito à mão · no ar',
  lead: 'Controle financeiro e prestação de contas à Justiça para curadores e tutores.',
  stack: ['Java 21', 'Quarkus', 'Hibernate Panache', 'Envers', 'PostgreSQL', 'SmallRye JWT', 'Qute', 'Angular 21', 'PrimeNG', 'AWS Lambda', 'Supabase'],
  problem: 'Curadores e tutores nomeados pela Justiça precisam prestar contas, período após período, de cada despesa da pessoa sob seus cuidados. Na prática, isso significa planilhas, comprovantes em papel e extratos bancários soltos, montados à mão em um relatório que cada comarca formata do seu jeito.',
  bullets: [
    '**Importação de extratos:** parser de OFX escrito do zero só com a JDK, com `BigDecimal` para valores e conciliação automática com os lançamentos; o que não bate fica para o curador revisar.',
    '**Trilha de auditoria:** Hibernate Envers versiona cada registro financeiro, e um `RevisionListener` próprio marca cada revisão com o usuário extraído do JWT.',
    '**Relatório determinístico:** template Qute renderizado em PDF, com hash SHA-256 registrado para que qualquer pessoa confira que o arquivo não foi alterado.',
    '**Serverless:** API Quarkus no AWS Lambda atrás do API Gateway, com Supabase Auth emitindo o JWT e a API validando com SmallRye JWT.',
  ],
  alt: 'Zela, projeto de conclusão de curso: controle financeiro e prestação de contas à Justiça. Captura do painel com a taxa de conciliação automática e os prazos. Stack: Java 21, Quarkus, Hibernate, PostgreSQL, Angular 21, PrimeNG, AWS Lambda e Supabase.',
};

// grupos da seção Tecnologias do portfólio; d = uso diário (destaque)
const d = s => ({ t: s, d: true });
export const skills = [
  ['Linguagens', [d('Java (8 a 21)'), d('TypeScript'), d('SQL'), 'JavaScript', 'HTML & CSS', 'YAML', 'Dart']],
  ['Back-end', [d('Quarkus'), d('Hibernate / JPA'), d('APIs REST'), 'Spring Boot', 'Jakarta EE', 'Panache', 'Hibernate Envers', 'Bean Validation', 'OpenAPI / Swagger', 'JWT', 'Microsserviços', 'Maven', 'JSF / PrimeFaces', 'Node.js']],
  ['Front-end e mobile', [d('Angular'), d('PrimeNG'), 'RxJS e signals', 'PrimeFlex', 'Tailwind CSS', 'Flutter', 'NativeScript (Angular)', 'Design responsivo']],
  ['Mensageria', ['Apache Kafka', 'RabbitMQ', 'Microsserviços orientados a eventos']],
  ['Dados', [d('PostgreSQL'), 'SQL Server', 'MongoDB', 'Redis', 'Firebase (Firestore, FCM)', 'Flyway', 'Supabase']],
  ['DevOps e cloud', [d('Docker'), d('Git'), 'Portainer (stacks)', 'Jenkins (CI/CD)', 'Docker Registry', 'Nexus', 'MinIO', 'GitLab', 'GitHub', 'Bitbucket', 'AWS Lambda', 'API Gateway', 'S3', 'CloudFront']],
  ['Observabilidade', ['Prometheus', 'Grafana', 'Elasticsearch', 'Kibana', 'Análise de thread dumps (jstack)']],
  ['Integrações', ['RNDS (rede nacional de saúde)', 'CADSUS (cadastro de pacientes)', 'APIs para apps móveis', 'APIs do Google (Agenda, Maps)', 'API do WhatsApp', 'Stimulsoft Reports']],
  ['Qualidade e processo', ['JUnit', 'Postman', 'Code review', 'Documentação técnica (BookStack)', 'Jira', 'Scrum', 'Kanban', 'SDD']],
].map(([name, items]) => [name, items.map(i => typeof i === 'string' ? { t: i } : i)]);

export const others = [
  ['Catálogo de Filmes e Séries', 'Títulos, gêneros e elenco, avaliações com comentários, painel de estatísticas e busca avançada.', 'Java, Quarkus, Angular, PrimeNG, PostgreSQL, Flyway', `${REPO}/catalogo-filmes-series`],
  ['Multi Plataform', 'Login e gestão de usuários para web e mobile com uma única base de código, com autenticação JWT em uma API Spring Boot.', 'Java, Spring Boot, Angular, Ionic, PostgreSQL, Flyway', `${REPO}/multi-plataform`],
  ['Prime CRM', 'CRM configurável com autenticação, painel e funil de vendas.', 'Java, Spring Boot, Angular, PrimeNG, PostgreSQL', `${REPO}/prime-crm`],
  ['meu-portfolio', 'Este portfólio, bilíngue (PT/EN), feito sem framework: HTML, CSS e JS puro.', 'HTML, CSS, JavaScript', `${REPO}/meu-portfolio`],
];
