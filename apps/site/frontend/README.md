# Site público do portfólio

Esta aplicação apresenta Leonardo Passos e os estudos de caso dos projetos. Este guia destina-se a quem vai executar, desenvolver ou preparar o build do site.

Publicado em `https://leonardopassos.com`, o site contém a Home em `/`, o catálogo de projetos em `/projetos/`, o estudo de caso em `/projetos/sistema-os` e encaminha endereços desconhecidos para `/`, substituindo a entrada inválida no histórico. Ele funciona sem autenticação, API, consulta de sessão ou geração DEMO; os acessos ao Sistema OS são links externos.

O catálogo fica em `/projetos/` e pode ser acessado pelo link “Ver todos os projetos” da Home e pelo caminho da página no estudo de caso. A vitrine usa `ProjectCatalogCard.tsx` para apresentar a finalidade, uma captura da interface, as tecnologias e os caminhos para o estudo de caso e a demonstração, quando disponível. Adicione novos projetos à lista de `ProjectsPage.tsx`. O destaque da Home usa `ServiceOrderProjectCard.tsx`.

## Organização por funcionalidade

`src/features/home/` reúne a Home, Contato, processo de trabalho, logo e integração do fundo. `src/features/projects/` contém catálogo, card e estudo de caso. A Home reutiliza o card de Projetos; Projetos não depende da Home.

`src/components/` mantém layout, primitivas e renderizador de fundo reutilizáveis. O layout recebe o fundo por composição e não importa features. `src/shared/lib/` mantém os links externos e o motor de SVG usado pela Home e pelo editor. Tokens e fundamentos globais permanecem em `src/styles/`.

| Alteração | Local principal |
| --- | --- |
| Composição, Hero e Sobre mim | `src/features/home/HomePage.tsx` |
| Altura e alinhamento das seções | `src/features/home/home.css` |
| Contato, cópia de e-mail e aviso | `src/features/home/sections/ContactSection.tsx` e `contact.css` |
| Conteúdo dos quatro modais | `src/features/home/process/ProcessPanels.tsx` |
| Títulos e identificação das etapas | `src/features/home/process/processSteps.ts` |
| Abertura, foco e fechamento dos modais | `src/features/home/process/ProcessDialog.tsx` |
| Cards, diagramas e aparência dos modais | `src/features/home/process/process.css` |
| Raio, tempo e suspensão do ímã | `src/features/home/motion/sectionSnap.ts` |
| Posição e visibilidade do logo | `src/features/home/motion/homeSectionLayout.ts` e `logoScrollState.ts` |
| Cor, intensidade e movimento do fundo | `src/features/home/background/background.css` |
| Execução e descarte do WebGL | `src/components/backgrounds/darkVeilRenderer.ts` |
| Dados e capturas do estudo de caso | `src/features/projects/data/serviceOrderProject.ts` |

Os três componentes em `src/features/home/process/preserved/` mantêm o conteúdo antigo de requisitos fora da navegação. Seu CSS exclusivo não é importado pela entrada pública. Os estilos ativos continuam em `process.css`.

O [plano da reorganização](../../../docs/site-modularization-plan.md) registra etapas, validações e checkpoints locais de reversão.

## Executar localmente

A partir da raiz do repositório:

```bash
cd apps/site/frontend
npm ci
cp .env.example .env.local
npm run dev -- --port 5174 --strictPort
```

`VITE_OS_URL` define a URL base absoluta do frontend Sistema OS. O exemplo aponta para `http://localhost:5175`; ajuste esse endereço para o ambiente de desenvolvimento utilizado. Os CTAs “Testar aplicação” nas páginas de conteúdo apontam para `/login` no Sistema OS. Nessa página, o visitante pode gerar credenciais DEMO e preencher o formulário antes de clicar em Entrar. Credenciais não são transportadas nesses links.

Sem `VITE_OS_URL`, o site usa `https://os.leonardopassos.com`. A variável é pública e incorporada ao build pelo Vite; mudar seu valor exige gerar outro build. `VITE_API_URL` não é necessária e não participa da aplicação.

## Base visual aprovada

A Home e o estudo de caso usam a identidade aprovada no Design Lab. Cores, temas, tipografia, dimensões e movimento estão centralizados em `src/styles/tokens.css`; componentes usam referências semânticas, sem cores literais. `src/styles/site.css` importa os fundamentos globais e os estilos de cada funcionalidade e `src/components/ui/PortfolioUI.tsx` reúne ações, cards e badges reutilizáveis. A paleta padrão do Tailwind fica desativada.

O botão Claro/Escuro altera o tema imediatamente e salva a preferência em `localStorage` (`portfolio-theme`). Sem preferência salva, o site segue o tema inicial do sistema. Foco visível, skip link e acesso ao contato estão disponíveis nos dois temas.

Home, catálogo e estudo de caso usam o mesmo `PublicHeader`, definido em `src/components/layout/PublicLayout.tsx`: marca à esquerda, contato central sem borda ou fundo de botão e tema à direita. No desktop, o contato combina ícone de chat e texto de 14 px; no mobile, mantém apenas o ícone com rótulo acessível. Cada página configura `headerContactHref` no `PublicLayout`: `#contato` na Home e `/#contato` nas páginas de projetos. O Header não mantém variantes de navegação nem menu mobile.

O mesmo arquivo define `PublicFooter`, compartilhado por todas as páginas do site. O rodapé compacto usa fundo escuro, símbolo branco, nome, identificação profissional, copyright e botão para o topo da própria página. No mobile, preserva a disposição compacta com o botão por ícone e copyright em uma segunda linha. Não há variante de rodapé por rota.

A página temporária `/design-lab` e seus arquivos foram removidos após a adoção da base visual. O histórico das decisões permanece em [Base visual e histórico do laboratório](../../../docs/design-lab.md).

A Home usa um único logo em uma camada fixa no fundo, com GSAP/MorphSVG e ScrollTrigger e geometria compartilhada com o editor local. O Hero organiza logo, identificação e texto em uma coluna centralizada, sem botões, no desktop e no mobile. A área do LP fica no topo, acima da identificação, aproveitando o espaço até a altura relativa de início do conteúdo de Projetos. O SVG é centralizado nessa área, com ampliação adicional de 12%, e ao rolar até Projetos encolhe e se desloca até a posição compacta no topo esquerdo. Marcadores nas quatro primeiras seções mantêm a sequência LP → símbolo → `</>` → LP; a faixa superior do Hero tem altura zero, e as seções seguintes preservam suas faixas de encaixe. A partir de Projetos, a posição permanece fixa e a rolagem muda a forma e a opacidade. Movimento reduzido troca poses, posição e tamanho sem interpolação. A animação de fundo antiga continua removida.

A Home usa o [Dark Veil do React Bits](https://reactbits.dev/backgrounds/dark-veil), adaptado em `src/components/backgrounds/`. O renderer utiliza WebGL 2 nativo, sem dependência adicional. Os shaders e o componente preservam a atribuição à fonte; a licença MIT + Commons Clause está em `react-bits.LICENSE`. O fundo ocupa toda a janela, inclusive atrás do Header e nas laterais, enquanto o conteúdo mantém sua largura máxima.

`HomeAmbientBackground.tsx` compartilha a configuração entre os temas e lê as variáveis `--home-veil-*` de `src/features/home/background/background.css`: cor, velocidade, escala, rotação, fluxo, deformação, brilho, reflexo, luz difusa, granulação, qualidade e força do mouse. O tema claro usa o mesmo véu com composição própria para fundo claro e um multiplicador global de intensidade de 1, assim como o escuro. Não existem trajetórias ou shaders separados por tema. Recarregue a página após alterar os parâmetros CSS.

O mouse de ponteiros precisos deforma o véu suavemente. Toques não dirigem o efeito nem bloqueiam a rolagem. O GSAP/ScrollTrigger existente controla um valor de progresso lido pelo shader; `--home-veil-scroll-strength` e `--home-veil-scroll-smoothing` ajustam a reação à rolagem. A animação do logo permanece independente. Movimento reduzido mantém o véu estático e desativa a reação ao mouse e à rolagem; a preferência é acompanhada durante a sessão.

O desenho é limitado a 30 quadros por segundo, densidade de pixels máxima de 1, 1,2 milhão de pixels na composição e 320 mil no campo do véu. A animação pausa quando a aba fica oculta. Esses limites reduzem trabalho, mas WebGL tem custo diferente do fundo anterior de texturas; não há garantia de desempenho em qualquer dispositivo.

As duas texturas transparentes de `src/assets/ambient/` são uma alternativa estática enquanto WebGL inicializa, quando não está disponível ou se seu contexto é perdido. Para regenerar somente essa alternativa após mudar as cores da marca, execute `python3 apps/site/frontend/scripts/generate-ambient-textures.py` na raiz. O script usa Python padrão, lê os tokens e gera os PNGs de 512 × 512 px.

`--home-veil-light-contrast` reforça a composição do tema claro sem alterar o contraste do escuro; o valor inicial é 2,2. `--home-veil-position-x` posiciona o padrão horizontalmente em porcentagem da largura da janela: positivo move à direita e negativo à esquerda. `--home-veil-drift-x` controla a amplitude do movimento lateral automático, inicialmente ±6%. Esses ajustes deslocam as coordenadas do shader, mantendo o canvas preenchendo a janela e preservando a reação ao mouse e à rolagem. Recarregue a página após alterá-los.

## Validar e gerar o build

Para explorar duração e reprodução das posições do logo, consulte o [editor local de movimento](../../../docs/setup.md#editor-local-de-movimento-do-logo). O experimento usa `npm run dev:motion` e não faz parte do build público.

```bash
npm run lint
npm run build
npm run preview -- --port 4174 --strictPort
```

O arquivo `.env.production.example` contém somente valores públicos de referência e não é carregado automaticamente pelo Vite. Preserve `.env.example` para desenvolvimento; injete as variáveis de produção no processo de build ou no painel de Workers Builds.

Para definir explicitamente o destino de produção:

```bash
VITE_OS_URL=https://os.leonardopassos.com npm run build
```

O pacote `portfolio-site-frontend` instala suas dependências e gera seu próprio `dist/`, sem workspace ou imports dos outros frontends. `wrangler.jsonc` mantém a identidade local `portfolio-site` e o fallback de SPA. O Router encaminha rotas desconhecidas para a Home; esse redirecionamento ocorre no navegador, sem configurar status HTTP 404 ou 3xx no serviço de assets.

A marca do cabeçalho compartilhado usa o logo completo de 144 px no desktop e apenas o símbolo de 40 px abaixo de 48 rem, selecionado por `picture`: `src/assets/brand/logo_symbol.svg` no tema claro e `logo_symbol_all_white.svg` no escuro. No desktop usa `logo_name.svg` ou `logo_name_all_white.svg` conforme o tema. As mesmas regras valem para Home, catálogo e estudo de caso, com altura de 72 px no desktop e aproximadamente 50 px no mobile. O rodapé compartilhado usa `logo_symbol_all_white.svg`, com nome e identificação profissional em texto. Os símbolos preservam os cinco paths originais, sem o texto do nome. O favicon fica em `public/favicon.svg` e é referenciado por `/favicon.svg`.

A publicação usa o Worker correspondente `portfolio-site`, com root `apps/site/frontend` e artefato `dist/`. No pacote, o comando de deploy é `npx wrangler deploy --config wrangler.jsonc`, exclusivamente após autorização. A manutenção não depende dos arquivos do frontend OS ou backend.

Consulte [a configuração geral](../../../docs/setup.md), [o mapa frontend](../../../docs/frontend-files.md) e [o catálogo de testes](../../../docs/testing.md).

Diretórios, variáveis, comandos e reversão estão em [Publicação e operação](../../../docs/deploy.md). O Worker antigo `portfolio`, caso continue existindo, depende de remoção manual no Cloudflare. Esta limpeza não altera serviços ou domínios.
