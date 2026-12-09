// readme.mjs — monta o README.md. Cards SVG para a marca e os dados ao vivo; o que um recrutador
// quer ler, buscar ou copiar (resumo, experiência, tecnologias, projetos) é Markdown de verdade.
import * as C from './content.mjs';

const pic = (name, alt, extra = '') =>
  `<picture><source media="(prefers-color-scheme: dark)" srcset="assets/${name}-dark.svg"><img src="assets/${name}-light.svg" alt="${alt}"${extra}></picture>`;
const link = (href, inner) => `<a href="${href}">${inner}</a>`;
const bullets = a => a.map(b => `- ${b}`).join('\n');

export function readme(data) {
  const chips = C.links.map(l => link(l.href, pic(`chip-${l.id === 'curriculo' ? 'curriculo' : l.id}`, l.alt, ' height="38"'))).join(' ');
  const heroAlt = `${C.hero.name}, ${C.hero.role}. ${C.hero.value} ${C.hero.now} ${C.hero.status}.`;
  const skillsMd = C.skills.map(([g, items]) => `- **${g}:** ${items.map(i => i.t).join(', ')}`).join('\n');
  const jobs = C.jobs.map(j => `**${j.title}** · ${j.dates}\n\n${bullets(j.bullets)}`).join('\n\n');
  const others = C.others.map(([n, desc, stack, url]) => `| [${n}](${url}) | ${desc} | ${stack} |`).join('\n');
  const metricsAlt = 'Números do cargo atual: ' + C.metrics.map(([n, t]) => `${n} ${t}`).join('; ') + '.';

  return `<!-- Gerado por scripts/build.mjs. Não edite à mão: mude scripts/content.mjs ou scripts/readme.mjs. -->
<div align="center">

${link(`${C.SITE}/?lang=pt`, pic('hero', heroAlt, ' width="100%"'))}

${chips}

<sub><a href="${C.SITE}/?lang=en">English version</a></sub>

</div>

## Sobre mim

${C.about.join('\n\n')}

${bullets(C.info)}

## Experiência

${link(`${C.SITE}/?lang=pt#experience`, pic('metrics', metricsAlt, ' width="100%"'))}

${jobs}

## Projeto em destaque

${link(`${C.REPO}/zela`, pic('zela', C.zela.alt, ' width="100%"'))}

${C.zela.problem}

${bullets(C.zela.bullets)}

[**App no ar**](${C.ZELA_APP}) · [**Código**](${C.REPO}/zela) · [**Detalhes no portfólio**](${C.SITE}/?lang=pt#work)

## Tecnologias

${pic('tecnologias', 'Tecnologias por grupo: ' + C.skills.map(([g, it]) => `${g}: ${it.map(i => i.t).join(', ')}`).join('. ') + '. Em destaque, as de uso diário: ' + C.skills.flatMap(([, it]) => it.filter(i => i.d).map(i => i.t)).join(', ') + '.', ' width="100%"')}

<details>
<summary>Lista completa</summary>

${skillsMd}

</details>

## Outros projetos

| Projeto | O que é | Stack |
| --- | --- | --- |
${others}

## GitHub ao vivo

${link(C.REPO, pic('github', `Atividade no GitHub atualizada em ${data.updated.split('-').reverse().slice(0, 2).join('/')}: ${data.repos} repositórios públicos, ${data.stars} estrelas, ${data.followers} seguidores, no GitHub desde ${data.since}. Gráfico de contribuições dos últimos 6 meses, linguagens mais usadas e repositórios com atividade recente.`, ' width="100%"'))}

<div align="center">

${pic('footer', '© 2026 Bernardo Patriarca · Pato Branco, BR. Gerado por scripts/build.mjs e atualizado todo dia pelo GitHub Actions.', ' width="100%"')}

</div>
`;
}
