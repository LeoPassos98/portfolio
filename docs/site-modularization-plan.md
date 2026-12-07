# Plano de organização e modularização do site

Este plano orienta a execução sequencial pelo GPT-6.1-Sol High Codex e permite acompanhar, validar e reverter a organização interna do portfólio público. O resultado deve preservar aparência, textos, rotas e comportamento.

## Sumário

- [Escopo e execução](#escopo-e-execução)
- [Organização pretendida](#organização-pretendida)
- [Etapas](#etapas)
- [Validação e participação humana](#validação-e-participação-humana)
- [Reversão local](#reversão-local)
- [Registro da execução](#registro-da-execução)

## Escopo e execução

- Alterar somente `apps/site/frontend/` e a documentação pertinente em `docs/`.
- Preservar as alterações locais anteriores, inclusive os cinco arquivos de configuração e implementação do fundo que estavam modificados no início.
- Manter conteúdos aprovados, links, temas, acessibilidade e contratos de classes, IDs e variáveis CSS.
- Não modificar Sistema OS, infraestrutura de publicação, dependências, lockfiles ou páginas do Notion.
- Não criar commit, realizar push ou deploy durante a implementação inicial de 04/12/2026. A autorização posterior de publicação está registrada ao final.
- Executar etapas completas, sem solicitar revisão humana intermediária. Corrigir ou reverter regressões antes de avançar.
- Atualizar `docs/frontend-files.md` quando caminhos ou responsabilidades mudarem; registrar verificações relevantes em `docs/testing.md`.

Cada etapa possui um checkpoint local de arquivos, caminhos e hashes, fora da árvore versionada. A reversão restaura o conteúdo imediatamente anterior, inclusive a documentação, e remove somente arquivos criados pela etapa cuja integridade tenha sido conferida. Com etapas posteriores aplicadas, reverter na ordem inversa. Não usar `git reset --hard` ou descartar alterações anteriores do usuário.

## Organização pretendida

```text
src/
├── features/
│   ├── home/
│   │   ├── sections/
│   │   ├── process/
│   │   ├── motion/
│   │   └── background/
│   └── projects/
│       ├── pages/
│       ├── components/
│       └── data/
├── components/
│   ├── layout/
│   ├── ui/
│   └── backgrounds/
├── shared/
│   └── lib/
└── styles/
```

Criar somente diretórios com conteúdo concreto. Estilos específicos ficam junto da funcionalidade; tokens e estilos globais permanecem em `styles/`. Não adotar novos frameworks de arquitetura, estado ou testes.

## Etapas

### 1. Organizar componentes por funcionalidade

**Trabalho:** capturar a referência inicial; extrair de `HomePage.tsx` o processo de trabalho e o Contato; separar diálogo, painéis e metadados da navegação; agrupar catálogo, card e estudo de caso em Projetos, extraindo dados e apresentação das capturas. Posicionar integração do fundo e logo na Home; mover o motor do logo para `shared/lib`, preservando o editor. Manter os três componentes antigos de requisitos identificados como conteúdo preservado fora da navegação atual.

**Validação pelo agente:** lint, build, três rotas, quatro modais, avanço/retorno, fechamento, teclado, cópia de e-mail, links, assets e carregamento do editor. Comparar textos e composição com a referência inicial.

**Aceitação:** imports íntegros e `HomePage.tsx` predominantemente responsável pela composição, sem mudança funcional ou visual.

**Reversão:** restaurar os arquivos do checkpoint inicial, desfazer os movimentos e remover apenas os novos arquivos registrados.

### 2. Modularizar CSS conforme as funcionalidades

**Trabalho:** dividir estilos globais, layout, UI, Home, processo, Contato, fundo e Projetos. Manter tokens centralizados. Preservar especificidade e ordem efetiva da cascata, regras responsivas e de tema; ajustar URLs relativas de assets. Separar CSS exclusivo dos componentes preservados, retirando-o da entrada pública somente quando comprovada a ausência de consumidores ativos.

**Validação pelo agente:** lint, build e comparação antes/depois das três páginas e quatro modais em desktop/mobile e claro/escuro. Conferir dimensões, espaçamentos, vidro, bordas, foco e overflow.

**Aceitação:** estilos localizáveis por responsabilidade e apresentação equivalente à referência.

**Reversão:** restaurar CSS, imports e documentação do checkpoint anterior à etapa.

### 3. Separar posicionamento, animação e ímã

**Trabalho:** separar medição do layout, transformação do SVG, visibilidade e regras do ímã, mantendo um único controlador coordenado. Preservar parâmetros, sequência de poses, observadores e descarte dos recursos.

**Validação pelo agente:** lint, build, encaixes de todas as seções, redimensionamento, troca de páginas, movimento reduzido, suspensão do ímã com modal aberto e editor local.

**Aceitação:** comportamento equivalente, sem controladores, observadores ou animações duplicados.

**Reversão:** restaurar controlador e documentação anteriores; remover os módulos extraídos nesta etapa.

### 4. Isolar o renderizador do Dark Veil

**Trabalho:** manter React responsável pela montagem e atualização das propriedades; extrair recursos gráficos, renderização, eventos e descarte para um módulo próprio. Preservar shaders, licença, cálculos, limites de resolução/quadros e parâmetros CSS. Não redesenhar o fundo.

**Validação pelo agente:** lint, build, movimento, mouse, rolagem, temas, redimensionamento, movimento reduzido, alternativa sem WebGL e descarte ao sair/retornar à Home.

**Aceitação:** aparência e comportamento preservados, com uma instância ativa e ciclo de vida explícito.

**Reversão:** restaurar o componente e documentação anteriores, removendo o renderizador extraído.

### 5. Validar integração e consolidar documentação

**Trabalho:** revisar dependências, referências antigas, arquivos preservados e instruções de manutenção. Conferir ausência de dependências com o Sistema OS e atualizar o mapa e o catálogo de validações.

**Validação pelo agente:** lint, build, diff, três rotas e quatro modais em desktop/mobile e claro/escuro; teclado, foco, fechamento, Contato, clipboard, Header, Footer, logo, ímã, fundo, movimento reduzido, overflow, console e assets.

**Aceitação:** entregar capturas e comparativos, resultados por etapa, estrutura final e localização dos parâmetros de manutenção. Declarar limitações reais, sem considerar capturas aprovação visual do usuário.

**Reversão:** correções finais possuem checkpoint próprio; desfazer etapas anteriores na ordem inversa quando necessário.

## Validação e participação humana

Usar Chrome e scripts locais, sem adicionar dependências ao projeto. As verificações intermediárias cobrem a superfície modificada; a matriz integrada fica para a etapa final. Estabilizar viewport, tema, rolagem e estado das animações nas comparações visuais, conferindo o movimento separadamente.

Não estão previstos testes humanos obrigatórios durante a implementação. Se restar alguma verificação realmente dependente de dispositivo físico ou percepção humana, reunir um único pedido ao final, explicando a limitação e o que o agente já verificou. A revisão visual final do usuário permanece disponível antes de qualquer publicação.

## Reversão local

O diretório de evidências contém `01-before`/`01-after` até `05-before`/`05-after`, com cópias e manifests SHA-256. O utilitário `checkpoints.py` verifica se os arquivos ainda correspondem ao fim da etapa antes de restaurá-los; se houver alterações posteriores, cancela a operação para não sobrescrevê-las.

Para desfazer a última etapa, mediante decisão explícita de reversão:

```bash
python3 /home/leonardo/.local/state/portfolio-modularization-krernsnd/checkpoints.py restore 05-before 05-after
```

Para desfazer outras etapas, continuar em ordem inversa: `04-before 04-after`, depois `03-before 03-after`, `02-before 02-after` e `01-before 01-after`. A última restaura a referência inicial com as alterações anteriores do usuário e o plano salvo. As reversões foram exercitadas em cópias isoladas; o repositório de trabalho não foi restaurado durante essa verificação.

## Registro da execução

| Etapa | Estado | Evidências |
| --- | --- | --- |
| 1 — Componentes | Concluída | Lint/build aprovados; 56/56 verificações da matriz e 48/48 interações; conteúdo, links, medidas e estilos idênticos à referência. |
| 2 — CSS | Concluída | Lint/build e 56/56 verificações; conteúdos, links, medidas e estilos idênticos à referência. |
| 3 — Logo e rolagem | Concluída | Lint/build e 55/55 verificações de cálculos, poses, ímã, preferência de movimento e redimensionamento. |
| 4 — Renderizador | Concluída | Lint/build e 70/70 verificações; shaders, licença e tokens preservados. |
| 5 — Integração | Concluída localmente | Lint/build, 229/229 verificações de navegador e cálculos, 87/87 verificações estruturais e conferência dos checkpoints. Conteúdos, links, medidas e estilos conferidos idênticos à referência. |

Execução iniciada em 04/12/2026. Checkpoints e artefatos locais: `/home/leonardo/.local/state/portfolio-modularization-krernsnd/`. Esses artefatos não integram a publicação e devem ser mantidos até a aprovação da reorganização.

As cinco etapas foram implementadas e validadas localmente em 04/12/2026. O layout global recebe o fundo por composição, sem dependência em funcionalidades da Home. Nessa implementação não houve alteração de dependências, infraestrutura, Sistema OS ou documentação no Notion, nem commit, push ou deploy. Não ficou teste humano obrigatório pendente.

### Preparação dos commits — 07/12/2026

O responsável autorizou commit e push após a revisão da organização. As alterações foram separadas em duas unidades: ajustes de contraste e movimento do Dark Veil anteriores à reorganização, seguidos da organização por funcionalidades e modularização com sua documentação.

Lint e build foram repetidos no site e em uma cópia isolada do primeiro commit, sem arquivos privados de ambiente. A configuração de publicação, as dependências e os pacotes do Sistema OS permanecem inalterados.

A auditoria remota encontrou um status de falha do job `northflank/leopassosdevs-team/portfolio-os/portfolio-bootstrap-admin` no [commit remoto c519a10](https://github.com/LeoPassos98/portfolio/commit/c519a10). O status não comprova se houve acionamento automático ou manual, nem execução do bootstrap; refere-se a um [build do job](https://app.northflank.com/t/leopassosdevs-team/project/portfolio-os/jobs/portfolio-bootstrap-admin/builds/useful-hydrant-4481). O CLI Northflank retornou HTTP 401 e o Wrangler informou ausência de autenticação, impedindo conferir ou proteger os gatilhos nos painéis. Os diretórios e comandos exigidos continuam registrados em `docs/deploy.md`.

Essa pendência resultou da interpretação ampla de mudanças estruturais. Em 07/12/2026, o responsável autorizou delimitar a regra em `AGENTS.md` e prosseguir com o push. Esta reorganização mantém pacotes, comandos e configurações de publicação, dependências e migrations inalterados; portanto, as validações locais aprovadas permitem o envio sem nova conferência dos painéis. Os gatilhos continuam sujeitos a auditoria quando seus contratos forem afetados ou houver evidência concreta de impacto novo em outro serviço. Não alterar infraestrutura ou executar bootstrap, migrations ou deploy como parte desta tarefa.
