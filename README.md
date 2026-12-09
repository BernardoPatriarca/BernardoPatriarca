<!-- Gerado por scripts/build.mjs. Não edite à mão: mude scripts/content.mjs ou scripts/readme.mjs. -->
<div align="center">

<a href="https://bernardopatriarca.netlify.app/?lang=pt"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.svg"><img src="assets/hero-light.svg" alt="Bernardo Patriarca, Engenheiro Full-Stack · Java & Angular. Construo sistemas em Java e Angular de ponta a ponta: microsserviços em Quarkus e Spring Boot com Hibernate, Kafka e RabbitMQ, dados em PostgreSQL e telas em Angular com PrimeNG. Hoje na IDS Software (Volaris Group · Constellation Software), em uma suíte de saúde pública usada por municípios brasileiros. Aberto a vagas remotas · Brasil, UTC−3." width="100%"></picture></a>

<a href="https://bernardopatriarca.netlify.app/?lang=pt"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/chip-portfolio-dark.svg"><img src="assets/chip-portfolio-light.svg" alt="Portfólio de Bernardo Patriarca" height="38"></picture></a> <a href="https://www.linkedin.com/in/bernardopatriarca"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/chip-linkedin-dark.svg"><img src="assets/chip-linkedin-light.svg" alt="LinkedIn de Bernardo Patriarca" height="38"></picture></a> <a href="mailto:bernardopatriarca2026@gmail.com"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/chip-email-dark.svg"><img src="assets/chip-email-light.svg" alt="Enviar e-mail para Bernardo Patriarca" height="38"></picture></a> <a href="https://bernardopatriarca.netlify.app/curriculo.pdf"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/chip-curriculo-dark.svg"><img src="assets/chip-curriculo-light.svg" alt="Baixar o currículo em PDF" height="38"></picture></a>

<sub><a href="https://bernardopatriarca.netlify.app/?lang=en">English version</a></sub>

</div>

## Sobre mim

Sou engenheiro full-stack com 3 anos construindo sistemas de gestão em Java e Angular. Hoje trabalho na **IDS Software** (Volaris Group · Constellation Software), no módulo de Saúde de uma suíte de gestão pública usada por municípios brasileiros.

Escrevo meu código à mão e gosto de entender o sistema por inteiro: o SQL, a JVM, as mensagens entre serviços, o contrato da API e a tela que o usuário vê. Procuro uma vaga **Pleno**, remota ou híbrida, em um time que entregue software em produção e leve a sério code review e testes.

- Pato Branco, PR · Brasil (UTC−3)
- Bacharelado em Sistemas de Informação, UNIMATER (2024 a 2028)
- Técnico em Análise e Desenvolvimento de Sistemas, SENAI (2022 a 2023)
- Português nativo · inglês avançado (C1)

## Experiência

<a href="https://bernardopatriarca.netlify.app/?lang=pt#experience"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/metrics-dark.svg"><img src="assets/metrics-light.svg" alt="Números do cargo atual: 40 min em média para resolver um chamado de cliente (prazo máximo de 2h30); 30 min para corrigir uma falha interna, com 90% dos chamados no prazo; 5% da sprint gasto com defeitos, contra um limite de 25% da empresa; 90% das tarefas de sprint entregues dentro da estimativa." width="100%"></picture></a>

**Desenvolvedor Full-Stack · IDS Software e Assessoria (Volaris Group)** · mai/2026 – atual

- Microsserviços em Java e Quarkus sobre o framework interno da empresa (F17), com Hibernate/JPA, auditoria com Hibernate Envers e comunicação assíncrona via Kafka e RabbitMQ.
- Atuo em todos os projetos do módulo de Saúde, incluindo integrações com a RNDS (Rede Nacional de Dados em Saúde), o CADSUS e o sistema municipal de Posturas, e APIs REST para os apps móveis da empresa.
- Chamados de clientes resolvidos em 40 minutos em média (prazo máximo de 2h30), cerca de 5% da sprint com defeitos (limite de 25%) e 90% das tarefas dentro da estimativa.

**Desenvolvedor de Sistemas · Supera Sistemas** · mai/2024 – mai/2026

- Conduzi sozinho a migração do sistema para versões mais recentes do Java e do Angular.
- Desenvolvi um aplicativo de CRM que funciona offline, com Firestore como banco local e sincronização posterior com a API.
- Integrei APIs do Google (Agenda, Maps) e do WhatsApp, com PostgreSQL, SQL Server e MongoDB, e fui responsável pelos deploys e pelo versionamento do time.

## Projeto em destaque

<a href="https://github.com/BernardoPatriarca/zela"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/zela-dark.svg"><img src="assets/zela-light.svg" alt="Zela, projeto de conclusão de curso: controle financeiro e prestação de contas à Justiça. Captura do painel com a taxa de conciliação automática e os prazos. Stack: Java 21, Quarkus, Hibernate, PostgreSQL, Angular 21, PrimeNG, AWS Lambda e Supabase." width="100%"></picture></a>

Curadores e tutores nomeados pela Justiça precisam prestar contas, período após período, de cada despesa da pessoa sob seus cuidados. Na prática, isso significa planilhas, comprovantes em papel e extratos bancários soltos, montados à mão em um relatório que cada comarca formata do seu jeito.

- **Importação de extratos:** parser de OFX escrito do zero só com a JDK, com `BigDecimal` para valores e conciliação automática com os lançamentos; o que não bate fica para o curador revisar.
- **Trilha de auditoria:** Hibernate Envers versiona cada registro financeiro, e um `RevisionListener` próprio marca cada revisão com o usuário extraído do JWT.
- **Relatório determinístico:** template Qute renderizado em PDF, com hash SHA-256 registrado para que qualquer pessoa confira que o arquivo não foi alterado.
- **Serverless:** API Quarkus no AWS Lambda atrás do API Gateway, com Supabase Auth emitindo o JWT e a API validando com SmallRye JWT.

[**App no ar**](https://zela-tcc.netlify.app/) · [**Código**](https://github.com/BernardoPatriarca/zela) · [**Detalhes no portfólio**](https://bernardopatriarca.netlify.app/?lang=pt#work)

## Tecnologias

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/tecnologias-dark.svg"><img src="assets/tecnologias-light.svg" alt="Tecnologias por grupo: Linguagens: Java (8 a 21), TypeScript, SQL, JavaScript, HTML & CSS, YAML, Dart. Back-end: Quarkus, Hibernate / JPA, APIs REST, Spring Boot, Jakarta EE, Panache, Hibernate Envers, Bean Validation, OpenAPI / Swagger, JWT, Microsserviços, Maven, JSF / PrimeFaces, Node.js. Front-end e mobile: Angular, PrimeNG, RxJS e signals, PrimeFlex, Tailwind CSS, Flutter, NativeScript (Angular), Design responsivo. Mensageria: Apache Kafka, RabbitMQ, Microsserviços orientados a eventos. Dados: PostgreSQL, SQL Server, MongoDB, Redis, Firebase (Firestore, FCM), Flyway, Supabase. DevOps e cloud: Docker, Git, Portainer (stacks), Jenkins (CI/CD), Docker Registry, Nexus, MinIO, GitLab, GitHub, Bitbucket, AWS Lambda, API Gateway, S3, CloudFront. Observabilidade: Prometheus, Grafana, Elasticsearch, Kibana, Análise de thread dumps (jstack). Integrações: RNDS (rede nacional de saúde), CADSUS (cadastro de pacientes), APIs para apps móveis, APIs do Google (Agenda, Maps), API do WhatsApp, Stimulsoft Reports. Qualidade e processo: JUnit, Postman, Code review, Documentação técnica (BookStack), Jira, Scrum, Kanban, SDD. Em destaque, as de uso diário: Java (8 a 21), TypeScript, SQL, Quarkus, Hibernate / JPA, APIs REST, Angular, PrimeNG, PostgreSQL, Docker, Git." width="100%"></picture>

<details>
<summary>Lista completa</summary>

- **Linguagens:** Java (8 a 21), TypeScript, SQL, JavaScript, HTML & CSS, YAML, Dart
- **Back-end:** Quarkus, Hibernate / JPA, APIs REST, Spring Boot, Jakarta EE, Panache, Hibernate Envers, Bean Validation, OpenAPI / Swagger, JWT, Microsserviços, Maven, JSF / PrimeFaces, Node.js
- **Front-end e mobile:** Angular, PrimeNG, RxJS e signals, PrimeFlex, Tailwind CSS, Flutter, NativeScript (Angular), Design responsivo
- **Mensageria:** Apache Kafka, RabbitMQ, Microsserviços orientados a eventos
- **Dados:** PostgreSQL, SQL Server, MongoDB, Redis, Firebase (Firestore, FCM), Flyway, Supabase
- **DevOps e cloud:** Docker, Git, Portainer (stacks), Jenkins (CI/CD), Docker Registry, Nexus, MinIO, GitLab, GitHub, Bitbucket, AWS Lambda, API Gateway, S3, CloudFront
- **Observabilidade:** Prometheus, Grafana, Elasticsearch, Kibana, Análise de thread dumps (jstack)
- **Integrações:** RNDS (rede nacional de saúde), CADSUS (cadastro de pacientes), APIs para apps móveis, APIs do Google (Agenda, Maps), API do WhatsApp, Stimulsoft Reports
- **Qualidade e processo:** JUnit, Postman, Code review, Documentação técnica (BookStack), Jira, Scrum, Kanban, SDD

</details>

## Outros projetos

| Projeto | O que é | Stack |
| --- | --- | --- |
| [Catálogo de Filmes e Séries](https://github.com/BernardoPatriarca/catalogo-filmes-series) | Títulos, gêneros e elenco, avaliações com comentários, painel de estatísticas e busca avançada. | Java, Quarkus, Angular, PrimeNG, PostgreSQL, Flyway |
| [Multi Plataform](https://github.com/BernardoPatriarca/multi-plataform) | Login e gestão de usuários para web e mobile com uma única base de código, com autenticação JWT em uma API Spring Boot. | Java, Spring Boot, Angular, Ionic, PostgreSQL, Flyway |
| [Prime CRM](https://github.com/BernardoPatriarca/prime-crm) | CRM configurável com autenticação, painel e funil de vendas. | Java, Spring Boot, Angular, PrimeNG, PostgreSQL |
| [meu-portfolio](https://github.com/BernardoPatriarca/meu-portfolio) | Este portfólio, bilíngue (PT/EN), feito sem framework: HTML, CSS e JS puro. | HTML, CSS, JavaScript |

## GitHub ao vivo

<a href="https://github.com/BernardoPatriarca"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/github-dark.svg"><img src="assets/github-light.svg" alt="Atividade no GitHub atualizada em 08/12: 32 repositórios públicos, 6 estrelas, 10 seguidores, no GitHub desde 2023. Gráfico de contribuições dos últimos 6 meses, linguagens mais usadas e repositórios com atividade recente." width="100%"></picture></a>

<div align="center">

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/footer-dark.svg"><img src="assets/footer-light.svg" alt="© 2026 Bernardo Patriarca · Pato Branco, BR. Gerado por scripts/build.mjs e atualizado todo dia pelo GitHub Actions." width="100%"></picture>

</div>
