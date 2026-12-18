# Mapa da Estrutura Frontend

Este documento organiza os arquivos autorais relevantes dos frontends por famílias funcionais e estruturais. `apps/site/frontend/` contém somente o portfólio público; `apps/sistema-os/frontend/` contém somente o Sistema OS e sua DEMO. Cada pacote mantém instalação e configuração próprias.

Dentro de cada família, os arquivos seguem a ordem de criação. Quando surgiram no mesmo commit, a ordem é estrutural, pois o Git não registra uma sequência interna.

Destina-se a pessoas e agentes que precisam localizar responsabilidades no frontend sem depender do histórico da implementação.

As descrições representam a responsabilidade atual de cada arquivo. Este mapa não substitui o histórico do Git.

O mapa contém somente os arquivos atuais em `apps/`, sem imports entre frontends. O código antigo da raiz foi removido após conferir seus correspondentes; seu histórico está no commit `4e1db94`.

## Visão rápida

| Área                    | Responsabilidade                                                                  | Arquivos |
| ----------------------- | --------------------------------------------------------------------------------- | -------: |
| Configuração e entrada  | Metadados, inicialização, rotas, providers, build e publicação do frontend        | 14 |
| Infraestrutura HTTP     | Cliente Axios local ao Sistema OS, ambiente e CSRF em memória                           | 1 |
| Infraestrutura de dados | QueryClient local ao Sistema OS para cache e coordenação de server state                | 1 |
| Estilos e tema | Tokens, fundamentos globais e geração de texturas | 8 |
| Componentes UI | Primitivas visuais independentes das funcionalidades | 8 |
| Componentes de feedback | Comunicação de estados, confirmações e proteção de alterações pendentes           | 8 |
| Layouts | Estruturas compartilhadas de páginas | 4 |
| Home e processo de trabalho | Composição, Contato e modais de Como construo | 15 |
| Projetos públicos | Catálogo, cards, estudo de caso e capturas | 8 |
| Animação e encaixe da Home | Motor do logo, medições, interpolação e ímã | 5 |
| Fundo animado da Home | Integração, configuração e renderização do Dark Veil | 6 |
| Experimentos locais do site | Editor independente para explorar as posições e o movimento do logo          | 3 |
| Ambiente DEMO           | Geração pública de credenciais temporárias e continuação explícita para o login   | 3 |
| Autenticação            | Sessão real, login, primeiro acesso, contrato HTTP, validação e proteção de rotas | 12 |
| Dashboard               | Visões reais administrativa e individual, cache, períodos e métricas              | 7 |
| Ordens de Serviço       | Listagem, detalhe, criação, edição, histórico, validação e integrações reais      | 10 |
| Clientes                | Listagem, cadastro e edição reais, com arquivo legado de mock sem consumidor      | 8 |
| Funcionários            | Listagem real, perfil, formulários validados, situação e gestão de acesso         | 12 |
| Meu perfil              | Autoatendimento de dados pessoais e senha para qualquer usuário autenticado       | 5 |
| Navegação entre aplicações | Links externos configuráveis entre portfólio e Sistema OS | 2 |

Total: **140 arquivos relevantes**, contados uma vez por pacote e família.

## Sumário

- [Configuração e entrada](#configuração-e-entrada)
- [Infraestrutura HTTP](#infraestrutura-http)
- [Infraestrutura de dados](#infraestrutura-de-dados)
- [Estilos e tema](#estilos-e-tema)
- [Componentes UI](#componentes-ui)
- [Componentes de feedback](#componentes-de-feedback)
- [Layouts](#layouts)
- [Home e processo de trabalho](#home-e-processo-de-trabalho)
- [Projetos públicos](#projetos-públicos)
- [Animação e encaixe da Home](#animação-e-encaixe-da-home)
- [Fundo animado da Home](#fundo-animado-da-home)
- [Experimentos locais do site](#experimentos-locais-do-site)
- [Ambiente DEMO](#ambiente-demo)
- [Autenticação](#autenticação)
- [Dashboard](#dashboard)
- [Ordens de Serviço](#ordens-de-serviço)
- [Clientes](#clientes)
- [Funcionários](#funcionários)
- [Meu perfil](#meu-perfil)
- [Navegação entre aplicações](#navegação-entre-aplicações)

---

## Configuração e entrada

Inicializa a aplicação, declara suas rotas e configura o ambiente de desenvolvimento e build.

Diretórios: `apps/site/frontend/`, `apps/site/frontend/src/`, `apps/sistema-os/frontend/`, `apps/sistema-os/frontend/src/`

| Nº | Caminho completo | Responsabilidade |
| ---: | --- | --- |
| 1 | `apps/site/frontend/README.md` | Execução do portfólio público, links configuráveis para o OS e build sem API. |
| 2 | `apps/site/frontend/index.html` | Documento público e metadados; referencia o favicon próprio em /favicon.svg. |
| 3 | `apps/site/frontend/src/main.tsx` | Monta React, BrowserRouter, fonte e CSS, sem providers de sessão, Query ou notificações. |
| 4 | `apps/site/frontend/src/App.tsx` | Home, catálogo em /projetos/ e estudo de caso; rotas desconhecidas retornam a / com replace no histórico. |
| 5 | `apps/site/frontend/vite.config.ts` | Plugins React e Tailwind e build independente do site. |
| 6 | `apps/site/frontend/wrangler.jsonc` | Static Assets locais e fallback SPA com a identidade portfolio-site. |
| 7 | `apps/sistema-os/frontend/README.md` | Execução do Sistema OS, variáveis da API/portfólio e validações locais. |
| 8 | `apps/sistema-os/frontend/index.html` | Documento e metadados do Sistema OS; referencia o favicon próprio em /favicon.svg. |
| 9 | `apps/sistema-os/frontend/src/main.tsx` | Carrega fonte/CSS e monta App com providers de Query, sessão, notificações e Router. |
| 10 | `apps/sistema-os/frontend/src/App.tsx` | Login único com painel DEMO, primeiro acesso e áreas internas; raiz e fallback geral passam pelo login, sem rota /demo. |
| 11 | `apps/sistema-os/frontend/vite.config.ts` | Configura desenvolvimento e build com os plugins de React e Tailwind CSS. |
| 12 | `apps/sistema-os/frontend/wrangler.jsonc` | Publica o dist local como Static Assets do Worker portfolio-sistema-os, com fallback de SPA. |
| 13 | `apps/site/frontend/.env.production.example` | URL pública do OS para o build de produção do site, sem carga automática pelo Vite ou segredo. |
| 14 | `apps/sistema-os/frontend/.env.production.example` | URLs públicas os-api e portfólio para o build de produção do OS, sem alterar ambiente local ou sessão. |

---

## Infraestrutura HTTP

Centraliza o transporte HTTP, a configuração de ambiente da API e a proteção CSRF reutilizável.

Diretórios: `apps/sistema-os/frontend/src/shared/lib/http/`

| Nº | Caminho completo | Responsabilidade |
| ---: | --- | --- |
| 1 | `apps/sistema-os/frontend/src/shared/lib/http/apiClient.ts` | Cria Axios com VITE_API_URL e credenciais; anexa CSRF às mutações, recupera token obsoleto uma vez e trata perda de sessão. |

---

## Infraestrutura de dados

Disponibiliza a instância compartilhada de TanStack Query para o server state real; o `AuthSessionProvider` descarta integralmente esse cache nas fronteiras de identidade.

Diretórios: `apps/sistema-os/frontend/src/shared/lib/query/`

| Nº | Caminho completo | Responsabilidade |
| ---: | --- | --- |
| 1 | `apps/sistema-os/frontend/src/shared/lib/query/queryClient.ts` | Cria o `QueryClient` único da SPA com os defaults do TanStack Query; é fornecido na raiz por `QueryClientProvider` e é consumido pelas features com dados remotos. |

---

## Estilos e tema

Centraliza tokens, fundamentos globais e o gerador da alternativa estática. Os estilos específicos aparecem nas famílias funcionais abaixo.

Diretórios: `apps/site/frontend/src/styles/`, `apps/site/frontend/src/`, `apps/site/frontend/scripts/` e `apps/sistema-os/frontend/src/`

| Nº | Caminho completo | Responsabilidade |
| ---: | --- | --- |
| 1 | `apps/site/frontend/src/index.css` | Importa a fundação visual e os estilos públicos; mapeia utilitários semânticos e desativa a paleta padrão do Tailwind. |
| 2 | `apps/sistema-os/frontend/src/index.css` | Importa o Tailwind CSS, define tokens de tipografia, raio e cores e mantém as animações discretas de entrada, saída e progresso das notificações, com redução de movimento para as transições. |
| 3 | `apps/site/frontend/src/styles/tokens.css` | Fonte única dos tokens aprovados do site: cores por tema, tipografia, dimensões, espaçamento, raios, sombras e movimento. |
| 4 | `apps/site/frontend/src/styles/site.css` | Entrada ordenada de CSS global e funcional, seguida da regra global de movimento reduzido. Não concentra implementações das seções. |
| 5 | `apps/site/frontend/scripts/generate-ambient-textures.py` | Gera as duas texturas PNG transparentes usadas como alternativa estática ao Dark Veil. Usa cores dos tokens, gaussianas irregulares, suavização de faixas no alfa e Python padrão com sementes fixas. |
| 6 | `apps/site/frontend/src/styles/base.css` | Tipografia, contêineres, links, foco e scrollbars públicos. |
| 7 | `apps/site/frontend/src/styles/ui.css` | Primitivas de UI e acabamento de vidro compartilhado pelos componentes públicos. |
| 8 | `apps/site/frontend/src/styles/layout.css` | Header, Footer, marca, skip link e controles compartilhados, incluindo variações responsivas. |

---

## Componentes UI

Reúne primitivas visuais reutilizáveis, independentes das funcionalidades de cada aplicação.

Diretórios: `apps/site/frontend/src/components/ui/` e `apps/sistema-os/frontend/src/components/ui/`

| Nº | Caminho completo | Responsabilidade |
| ---: | --- | --- |
| 1 | `apps/sistema-os/frontend/src/components/ui/Button.tsx` | Botão tipado com propriedades nativas. Padroniza ação primária, foco, estado desabilitado e extensão por `className`. |
| 2 | `apps/sistema-os/frontend/src/components/ui/Input.tsx` | Campo tipado com propriedades nativas. Padroniza dimensões, foco e estado inválido acionado por `aria-invalid`. |
| 3 | `apps/sistema-os/frontend/src/components/ui/Label.tsx` | Rótulo baseado em `<label>`, com tipografia padronizada e associação acessível por `htmlFor`. |
| 4 | `apps/sistema-os/frontend/src/components/ui/Select.tsx` | Seletor tipado com propriedades nativas. Padroniza dimensões, foco e estado inválido acionado por `aria-invalid`. |
| 5 | `apps/sistema-os/frontend/src/components/ui/StatusBadge.tsx` | Indicador textual compacto cujas variantes aplicam os tokens semânticos de warning, info, success, neutral e error. |
| 6 | `apps/sistema-os/frontend/src/components/ui/Textarea.tsx` | Campo de texto longo tipado com propriedades nativas. Padroniza dimensões, foco e estado inválido para descrições e observações. |
| 7 | `apps/sistema-os/frontend/src/components/ui/SearchableSelect.tsx` | Combobox reutilizável sem dependências externas, com busca textual, seleção explícita e lista acessível. |
| 8 | `apps/site/frontend/src/components/ui/PortfolioUI.tsx` | Ações por link/botão com variantes e tamanhos, loading nativo, cards, badges e seta compartilhados pelas páginas públicas. |

---

## Componentes de feedback

Comunica estados e respostas da interface sem depender de uma feature específica.

Diretórios: `apps/sistema-os/frontend/src/components/feedback/`

| Nº | Caminho completo | Responsabilidade |
| ---: | --- | --- |
| 1 | `apps/sistema-os/frontend/src/components/feedback/EmptyState.tsx` | Apresenta uma mensagem acessível para ausência de conteúdo, com título e descrição opcional. |
| 2 | `apps/sistema-os/frontend/src/components/feedback/ConfirmationDialog.tsx` | Apresenta confirmação reutilizável para ações críticas em um modal acessível. |
| 3 | `apps/sistema-os/frontend/src/components/feedback/useUnsavedChangesGuard.tsx` | Expõe proteção reutilizável contra abandono de formulários alterados a partir de `isDirty`. |
| 4 | `apps/sistema-os/frontend/src/components/feedback/notificationConfig.ts` | Centraliza a duração compartilhada, o limite máximo visível e o breve tempo de saída das notificações. |
| 5 | `apps/sistema-os/frontend/src/components/feedback/NotificationContext.ts` | Declara os tipos semânticos, os dados renderizados e o contrato do Context global de notificações. |
| 6 | `apps/sistema-os/frontend/src/components/feedback/Notification.tsx` | Renderiza cada notificação com identificação visual e textual, fechamento acessível, anel de progresso e temporizador próprio. Pausa e retoma o tempo restante por hover, foco ou aba oculta, sem intervalos frequentes. |
| 7 | `apps/sistema-os/frontend/src/components/feedback/NotificationProvider.tsx` | Mantém a pilha global no topo da viewport, com a notificação mais recente primeiro e limite de quatro itens. Expõe operações de sucesso, erro, alerta e informação e preserva apenas as quatro notificações mais recentes. |
| 8 | `apps/sistema-os/frontend/src/components/feedback/useNotifications.ts` | Expõe o consumo seguro da API global de notificações e impede uso fora do `NotificationProvider`. |

---

## Layouts

Estruturas compartilhadas de páginas. O layout público recebe a camada de fundo por composição, sem importar funcionalidades da Home.

Diretórios: `apps/site/frontend/src/components/layout/` e `apps/sistema-os/frontend/src/components/layout/`

| Nº | Caminho completo | Responsabilidade |
| ---: | --- | --- |
| 1 | `apps/site/frontend/src/components/layout/PublicLayout.tsx` | Layout público com `PublicHeader` e `PublicFooter` únicos para Home, catálogo e estudo de caso. Header de 72 px com marca de 144 px, contato com chat e texto de 14 px e controle de tema; abaixo de 48 rem usa símbolo de 40 px, contato por ícone, altura aproximada de 50 px e margens laterais de 16 px. Cada página configura apenas `headerContactHref`. Rodapé compacto com símbolo branco, nome, identificação profissional, copyright e botão para o topo da própria página. Inclui `HomeAmbientBackground` somente na Home. Preserva tema persistente e skip link, sem variantes por rota para Header ou rodapé. |
| 2 | `apps/sistema-os/frontend/src/features/auth/components/AuthLayout.tsx` | Centraliza autenticação e bootstrap. O login usa símbolo de 48 px e largura ampliada no desktop para acomodar o painel DEMO. A marca aponta ao portfólio. |
| 3 | `apps/sistema-os/frontend/src/components/layout/AppLayout.tsx` | Estrutura as telas internas com header, sidebar recolhível persistida e navegação filtrada pelo perfil da sessão. A identidade autenticada abre o mesmo menu de usuário no desktop e no mobile, com `Meu perfil`, separador e `Sair`, suporte a foco, teclado, Escape e clique externo. |
| 4 | `apps/sistema-os/frontend/src/components/layout/AppBrand.tsx` | Marca Sistema OS com símbolo vetorial compartilhado com o favicon, nome tipográfico, tamanho configurável com padrão de 32 px e links internos ou externos. |

---

## Home e processo de trabalho

Agrupa composição, Contato e Como construo. O diretório `process/preserved/` mantém conteúdo antigo sem import na navegação atual; seu CSS não é carregado pela entrada pública.

Diretórios: `apps/site/frontend/src/features/home/`

| Nº | Caminho completo | Responsabilidade |
| ---: | --- | --- |
| 1 | `apps/site/frontend/src/features/home/HomePage.tsx` | Compõe as seções da Home, fornece sua camada de fundo ao layout e mantém a navegação inicial por hash. Exibe um projeto em destaque por vez com setas, indicador da posição e link para o catálogo. |
| 2 | `apps/site/frontend/src/features/home/process/preserved/RequirementsDiscoveryDetails.tsx` | Conteúdo detalhado de Levantamento preservado fora da Home: pedido simulado, cinco perguntas expansíveis e sete necessidades em checklist. Recebe callback para continuar à Análise. |
| 3 | `apps/site/frontend/src/features/home/process/preserved/RequirementsAnalysisDetails.tsx` | Conteúdo detalhado de Análise preservado fora da Home: exemplo guiado de controle de acesso, outras seis necessidades, regras, limites e referências oficiais; recebe callback para continuar à Especificação. |
| 4 | `apps/site/frontend/src/features/home/process/preserved/RequirementsSpecificationDetails.tsx` | Conteúdo detalhado de Especificação preservado fora da Home: exemplo de controle de acesso, requisitos RF/RNF, critérios de aceitação e condições de qualidade/integridade; recebe callback para continuar à Validação. |
| 5 | `apps/site/frontend/src/features/home/process/RequirementsIcon.tsx` | Ícones SVG decorativos usados nos quatro resumos de “Como construo” e nos conteúdos detalhados preservados: conversa, pergunta, prancheta, proteção, documento e marcação; seguem o traço fino e arredondado do Levantamento. |
| 6 | `apps/site/frontend/src/features/home/process/ProcessDiagram.tsx` | Diagramas sem navegação para os quatro modais: pedido até escopo, responsabilidades técnicas, implementação com revisão humana e ciclo de validação. Usa listas ordenadas, legendas textuais e ícones/conexões SVG decorativos, com tokens e composição responsiva nos dois temas. |
| 7 | `apps/site/frontend/src/features/home/sections/ContactSection.tsx` | Canais diretos, perfis profissionais, ícones e cópia do e-mail com aviso acessível. |
| 8 | `apps/site/frontend/src/features/home/process/processSteps.ts` | Metadados tipados de número, título, chamada e descrição acessível das quatro etapas. |
| 9 | `apps/site/frontend/src/features/home/process/ProcessPanels.tsx` | Conteúdo aprovado dos quatro painéis e elementos comuns de atividades, exemplos, resultado e ações. |
| 10 | `apps/site/frontend/src/features/home/process/WorkingPrinciplesSection.tsx` | Apresenta os quatro cards de processo e seleciona a etapa exibida no diálogo. |
| 11 | `apps/site/frontend/src/features/home/process/ProcessDialog.tsx` | Diálogo nativo com fechamento, foco, bloqueio da página e navegação sequencial. |
| 12 | `apps/site/frontend/src/features/home/home.css` | Hero, dimensões e alinhamento das seções e posicionamento da camada do logo. |
| 13 | `apps/site/frontend/src/features/home/process/process.css` | Cards, diálogo, painéis, diagramas e navegação responsiva de Como construo. |
| 14 | `apps/site/frontend/src/features/home/sections/contact.css` | Canais, perfis e balão de confirmação ou erro da cópia de e-mail. |
| 15 | `apps/site/frontend/src/features/home/process/preserved/requirements.css` | Estilos exclusivos do conteúdo antigo de requisitos; preservados sem import na entrada pública. |

---

## Projetos públicos

Catálogo, cards de apresentação, estudo de caso e dados das capturas. O conteúdo aprovado permanece separado de sua apresentação.

Diretórios: `apps/site/frontend/src/features/projects/`

| Nº | Caminho completo | Responsabilidade |
| ---: | --- | --- |
| 1 | `apps/site/frontend/src/features/projects/pages/ServiceOrderProjectPage.tsx` | Estudo de caso com abertura do Sistema OS, contexto simulado, fluxo de atendimento, quatro decisões com evidências, resultado e acesso à demonstração. |
| 2 | `apps/site/frontend/src/features/projects/components/ServiceOrderProjectCard.tsx` | Destaque do Sistema OS na Home com captura, descrição, tecnologias e links. |
| 3 | `apps/site/frontend/src/features/projects/pages/ProjectsPage.tsx` | Catálogo público em /projetos/ com título próprio, introdução breve, projetos disponíveis e cartões estáticos para próximos projetos. |
| 4 | `apps/site/frontend/src/features/projects/data/serviceOrderProject.ts` | Metadados das capturas e conteúdo dos desafios, incluindo evidências e referências técnicas. |
| 5 | `apps/site/frontend/src/features/projects/components/ProjectScreenshot.tsx` | Apresenta as capturas e abre um diálogo na página com zoom, acesso ao original e retorno de foco. |
| 6 | `apps/site/frontend/src/features/projects/projects.css` | Abertura, iluminação e grade do catálogo nos dois temas. Inclui a composição das prévias do catálogo e do destaque da Home. |
| 7 | `apps/site/frontend/src/features/projects/components/ProjectCatalogCard.tsx` | Apresenta o projeto na vitrine com prévia da interface, finalidade, tecnologias e ações para o estudo de caso e a demonstração. |
| 8 | `apps/site/frontend/src/features/projects/service-order-case.css` | Estilos do estudo de caso, do fluxo de atendimento, dos detalhes técnicos e do diálogo de imagens. |

---

## Animação e encaixe da Home

O controlador mantém uma única coordenação de rolagem. O motor de SVG compartilhado também é usado pelo editor local.

Diretórios: `apps/site/frontend/src/features/home/motion/` e `apps/site/frontend/src/shared/lib/`

| Nº | Caminho completo | Responsabilidade |
| ---: | --- | --- |
| 1 | `apps/site/frontend/src/features/home/motion/HomeScrollLogo.tsx` | Coordena um único SVG e ScrollTrigger com módulos de medição, interpolação e encaixe. Mantém poses, preferência de movimento e descarte; exporta os marcadores vazios das seções. |
| 2 | `apps/site/frontend/src/shared/lib/logoMotion.ts` | Motor compartilhado entre Home e editor: carrega os três SVGs locais, centraliza as áreas de desenho, isola IDs de gradientes e acrescenta transições das cinco peças e de suas cores à timeline. |
| 3 | `apps/site/frontend/src/features/home/motion/homeSectionLayout.ts` | Mede destinos e alinhamento das seções e posicionamento do logo no Hero. |
| 4 | `apps/site/frontend/src/features/home/motion/logoScrollState.ts` | Calcula fase, transformação e opacidade sem acessar o DOM. |
| 5 | `apps/site/frontend/src/features/home/motion/sectionSnap.ts` | Define raio e tempos do ímã e suspende o encaixe quando há diálogo aberto, sem criar outro controlador. |

---

## Fundo animado da Home

Separa configuração e progresso específicos da Home do adaptador React, renderizador WebGL e shaders. A licença permanece no diretório de backgrounds.

Diretórios: `apps/site/frontend/src/features/home/background/` e `apps/site/frontend/src/components/backgrounds/`

| Nº | Caminho completo | Responsabilidade |
| ---: | --- | --- |
| 1 | `apps/site/frontend/src/features/home/background/HomeAmbientBackground.tsx` | Integra o Dark Veil à Home, lê parâmetros CSS compartilhados pelos temas e fornece progresso de rolagem via GSAP. É composto pela Home, sem dependência do layout global em features. |
| 2 | `apps/site/frontend/src/components/backgrounds/DarkVeil.tsx` | Adaptador React: normaliza propriedades, monta o renderizador e encaminha atualizações e descarte, preservando o contrato visual do Dark Veil. |
| 3 | `apps/site/frontend/src/components/backgrounds/darkVeilShaders.ts` | Shaders do campo e da composição do Dark Veil, incluindo a deformação pelo ponteiro e o deslocamento controlado pela rolagem. |
| 4 | `apps/site/frontend/src/components/backgrounds/DarkVeil.css` | Dimensiona o contêiner e o canvas do Dark Veil sem interferir na composição do conteúdo. |
| 5 | `apps/site/frontend/src/features/home/background/background.css` | Parâmetros compartilhados do Dark Veil, camada fixa e alternativa estática. |
| 6 | `apps/site/frontend/src/components/backgrounds/darkVeilRenderer.ts` | Gerencia recursos WebGL, frames, eventos, resize, preferências de movimento e descarte do fundo, com interface update/dispose. |

---

## Experimentos locais do site

Interface de desenvolvimento servida pelo Vite, sem rota ou importação de sua interface no portfólio publicado. Compartilha o motor e os SVGs com a Home; os assets não entram na contagem de arquivos autorais relevantes.

Diretório: `apps/site/frontend/experiments/logo-motion/`

| Nº | Caminho completo | Responsabilidade |
| ---: | --- | --- |
| 1 | `apps/site/frontend/experiments/logo-motion/index.html` | Interface local com prévia SVG, transporte, linha do tempo, ajustes e seleção das três posições. |
| 2 | `apps/site/frontend/experiments/logo-motion/editor.ts` | Controla a timeline GSAP/MorphSVG, reprodução nos dois sentidos, scrub, ajustes persistidos, exportação JSON e limpeza dos recursos do editor. |
| 3 | `apps/site/frontend/experiments/logo-motion/editor.css` | Composição responsiva da ferramenta isolada, usando os tokens do portfólio; inclui superfícies de prévia clara/escura e foco por teclado. |

---

## Ambiente DEMO

Oferece geração de credenciais temporárias dentro do `/login`, com EXEMPLO/VAZIO, prazos, cópia e preenchimento explícito do formulário, sem login automático. Não há página ou rota frontend `/demo`; o endpoint backend `/demo/access` permanece.

Diretórios: `apps/sistema-os/frontend/src/features/demo/api/`, `apps/sistema-os/frontend/src/features/demo/lib/`, `apps/sistema-os/frontend/src/features/demo/components/`

| Nº | Caminho completo | Responsabilidade |
| ---: | --- | --- |
| 1 | `apps/sistema-os/frontend/src/features/demo/api/demoApi.ts` | Define `DemoDataMode` e a resposta de credenciais e prazos. Envia `POST /demo/access` pela instância `apiClient`, sempre com `tutorialEnabled: false`, reutilizando os interceptors de CSRF existentes. |
| 2 | `apps/sistema-os/frontend/src/features/demo/lib/demoAccessError.ts` | Traduz os códigos reais de limite de pendências, ambientes ativos por origem, capacidade global e frequência de geração para mensagens públicas. Usa `details.retryAfterSeconds` ou o header `Retry-After` para informar uma espera aproximada, sem exibir mensagens internas do servidor. |
| 3 | `apps/sistema-os/frontend/src/features/demo/components/DemoAccessPanel.tsx` | Gerador integrado ao login, com estado somente em memória, modos, credenciais/prazos, cópia, loading, proteção de duplicidade, erros e callback Preencher login. |

---

## Autenticação

Reúne o modelo de sessão próprio do frontend, autenticação global real, telas de login e primeiro acesso, contratos HTTP, schemas de validação e guards de navegação.

Diretórios: `apps/sistema-os/frontend/src/features/auth/pages/`, `apps/sistema-os/frontend/src/features/auth/schemas/`, `apps/sistema-os/frontend/src/features/auth/context/`, `apps/sistema-os/frontend/src/features/auth/hooks/`, `apps/sistema-os/frontend/src/features/auth/components/`, `apps/sistema-os/frontend/src/features/auth/api/`, `apps/sistema-os/frontend/src/features/auth/types/`

| Nº | Caminho completo | Responsabilidade |
| ---: | --- | --- |
| 1 | `apps/sistema-os/frontend/src/features/auth/pages/LoginPage.tsx` | Compõe login e painel DEMO; preserva autenticação, erros e redirecionamentos. Preenche campos por React Hook Form, valida, limpa erro e foca e-mail sem enviar login ou persistir credenciais. |
| 2 | `apps/sistema-os/frontend/src/features/auth/schemas/loginSchema.ts` | Define com Zod as regras de Login, normaliza o e-mail de login e exporta `LoginFormData`, inferido e usado por `LoginPage` com React Hook Form. |
| 3 | `apps/sistema-os/frontend/src/features/auth/pages/FirstAccessPage.tsx` | Implementa no `AuthLayout` a definição e confirmação obrigatória da nova senha com React Hook Form e Zod. |
| 4 | `apps/sistema-os/frontend/src/features/auth/schemas/firstAccessSchema.ts` | Define com Zod a política de nova senha e confirmação do primeiro acesso sem transformar os valores informados, exportando `FirstAccessFormData` para a tela correspondente. |
| 5 | `apps/sistema-os/frontend/src/features/auth/context/AuthSessionContext.ts` | Declara o Context tipado da autenticação real, com sessão, bootstrap, ações, sincronização semântica da identidade autenticada e sinalização de invalidação centralizada. |
| 6 | `apps/sistema-os/frontend/src/features/auth/context/AuthSessionProvider.tsx` | Restaura a sessão por `/auth/session` e mantém a fonte global de autenticação e a fronteira entre identidade e server state. |
| 7 | `apps/sistema-os/frontend/src/features/auth/hooks/useAuthSession.ts` | Expõe o hook de consumo seguro apenas da sessão atual para telas e componentes autenticados, preservando consumidores que não precisam das ações de autenticação. |
| 8 | `apps/sistema-os/frontend/src/features/auth/components/ProtectedRoute.tsx` | Centraliza o guard reutilizável das rotas internas e aguarda o bootstrap de sessão. |
| 9 | `apps/sistema-os/frontend/src/features/auth/api/authApi.ts` | Expõe as funções HTTP reais de login, restauração de sessão, primeiro acesso e logout. |
| 10 | `apps/sistema-os/frontend/src/features/auth/types/authenticatedSession.ts` | Define o modelo de sessão da aplicação e os dados aceitos para sincronizar sua identidade, separados do contrato bruto da API, e concentra a tradução de perfil, identificador e nome do funcionário para os nomes usados pelo React. |
| 11 | `apps/sistema-os/frontend/src/features/auth/hooks/useAuth.ts` | Expõe o estado e as ações completas da autenticação para os fluxos que precisam alterar ou verificar a sessão. |
| 12 | `apps/sistema-os/frontend/src/features/auth/components/AuthSessionBootstrap.tsx` | Apresenta o estado mínimo de verificação inicial da sessão e a falha técnica recuperável, sem renderizar uma área protegida antes da confirmação de acesso. |

---

## Dashboard

Apresenta métricas de situação atual e desempenho para Administrador e Funcionário, consumindo a API real com TanStack Query.

Diretórios: `apps/sistema-os/frontend/src/features/dashboard/pages/`, `apps/sistema-os/frontend/src/features/dashboard/components/`, `apps/sistema-os/frontend/src/features/dashboard/api/`, `apps/sistema-os/frontend/src/features/dashboard/lib/`

| Nº | Caminho completo | Responsabilidade |
| ---: | --- | --- |
| 1 | `apps/sistema-os/frontend/src/features/dashboard/pages/DashboardPage.tsx` | Compõe o Dashboard administrativo ou individual conforme o perfil da sessão autenticada, com queries independentes para situação e desempenho. |
| 2 | `apps/sistema-os/frontend/src/features/dashboard/components/MetricCard.tsx` | Renderiza métricas numéricas ou monetárias e seu skeleton correspondente, usando link acessível somente quando existe um destino compatível. |
| 3 | `apps/sistema-os/frontend/src/features/dashboard/components/EmployeePerformancePanel.tsx` | Consulta a situação e o desempenho reais do `employeeId`, com cache isolado, período local, skeleton, erro/retry e atalhos de OS restritos ao responsável. |
| 4 | `apps/sistema-os/frontend/src/features/dashboard/api/dashboardApi.ts` | Modela os contratos discriminados de situação e desempenho e concentra as requisições Axios tipadas para os escopos administrativo e de Funcionário. |
| 5 | `apps/sistema-os/frontend/src/features/dashboard/api/dashboardQueryKeys.ts` | Define keys de TanStack Query que distinguem Administrador, Funcionário, situação, desempenho e intervalo efetivamente enviado. |
| 6 | `apps/sistema-os/frontend/src/features/dashboard/lib/dashboardPeriod.ts` | Define as opções reais do seletor e converte período civil local em limites RFC3339 `[from, before)`, ou em intervalo ausente para todo o período. |
| 7 | `apps/sistema-os/frontend/src/features/dashboard/lib/dashboardFormatters.ts` | Centraliza a apresentação de valores monetários decimais recebidos como string e percentuais derivados de contagens inteiras. |

---

## Ordens de Serviço

Reúne listagem, detalhes, criação, edição, histórico, tipos e integrações HTTP do fluxo de ordens de serviço.

Diretórios: `apps/sistema-os/frontend/src/features/orders/pages/`, `apps/sistema-os/frontend/src/features/orders/types/`, `apps/sistema-os/frontend/src/features/orders/components/`, `apps/sistema-os/frontend/src/features/orders/schemas/`, `apps/sistema-os/frontend/src/features/orders/lib/`, `apps/sistema-os/frontend/src/features/orders/api/`

| Nº | Caminho completo | Responsabilidade |
| ---: | --- | --- |
| 1 | `apps/sistema-os/frontend/src/features/orders/pages/OrdersPage.tsx` | Lista OS em tabela desktop ou lista mobile com TanStack Query, preservando filtros de status, busca, responsável e período pela URL, paginação visual local, criação e acesso aos detalhes. |
| 2 | `apps/sistema-os/frontend/src/features/orders/types/order.ts` | Define os tipos legados ainda usados por fluxos mockados externos, status, visibilidade, opções de responsável e os modelos reais de leitura `OrderDetail` e `OrderHistoryItem`. |
| 3 | `apps/sistema-os/frontend/src/features/orders/pages/OrderDetailsPage.tsx` | Consulta detalhe e histórico reais com queries TanStack independentes, usando `GET /orders/:id` e `GET /orders/:id/history`. |
| 4 | `apps/sistema-os/frontend/src/features/orders/pages/OrderEditPage.tsx` | Obtém o `OrderDetail` real por query, mostra loading, erro contextual e não revelação de OS sem acesso antes de compor o formulário compartilhado. |
| 5 | `apps/sistema-os/frontend/src/features/orders/pages/OrderCreatePage.tsx` | Consulta Clientes ativos e, somente para Administrador, Funcionários ativos; apresenta loading, erro com retry e estados vazios contextuais antes de compor o formulário. |
| 6 | `apps/sistema-os/frontend/src/features/orders/components/OrderForm.tsx` | Reúne a estrutura visual reutilizável e validada de criação e edição de OS. |
| 7 | `apps/sistema-os/frontend/src/features/orders/schemas/orderSchema.ts` | Define schemas de criação e edição reais, com descrição, observações e decimal textual compatíveis com o contrato do backend sem converter valor em número. |
| 8 | `apps/sistema-os/frontend/src/features/orders/lib/orderVisibility.ts` | Centraliza a UX tipada de edição, transição de status e reabertura sobre `OrderDetail`; a autorização efetiva permanece no NestJS. |
| 9 | `apps/sistema-os/frontend/src/features/orders/api/ordersApi.ts` | Concentra as consultas tipadas de `GET /orders`, `GET /orders/responsibles`, `GET /orders/:id`, `GET /orders/:id/history`, criação via `POST /orders` e atualização via `PUT /orders/:id` na instância Axios compartilhada. |
| 10 | `apps/sistema-os/frontend/src/features/orders/api/orderQueryKeys.ts` | Centraliza as query keys de listagem, responsáveis, detalhe e histórico de OS. |

---

## Clientes

Concentra a consulta e as estruturas de cadastro e edição de clientes.

Diretórios: `apps/sistema-os/frontend/src/features/clients/types/`, `apps/sistema-os/frontend/src/features/clients/mocks/`, `apps/sistema-os/frontend/src/features/clients/pages/`, `apps/sistema-os/frontend/src/features/clients/schemas/`, `apps/sistema-os/frontend/src/features/clients/api/`

| Nº | Caminho completo | Responsabilidade |
| ---: | --- | --- |
| 1 | `apps/sistema-os/frontend/src/features/clients/types/client.ts` | Define o modelo de detalhe `Client`, o item compacto `ClientListItem`, a situação e os endereços usados pelo React, mantendo-os independentes dos nomes do contrato HTTP do backend. |
| 2 | `apps/sistema-os/frontend/src/features/clients/mocks/clients.ts` | Mantém dados representativos legados sem consumidores no runtime atual; Clientes e Ordens de Serviço usam APIs reais. |
| 3 | `apps/sistema-os/frontend/src/features/clients/pages/ClientsPage.tsx` | Exibe em `AppLayout` a listagem real e responsiva de Clientes com TanStack Query. |
| 4 | `apps/sistema-os/frontend/src/features/clients/pages/ClientCreatePage.tsx` | Implementa no `AppLayout` o cadastro real de Cliente com mutation TanStack Query. |
| 5 | `apps/sistema-os/frontend/src/features/clients/pages/ClientEditPage.tsx` | Carrega o Cliente pela rota e monta o formulário somente após confirmar o detalhe. |
| 6 | `apps/sistema-os/frontend/src/features/clients/schemas/clientSchema.ts` | Define com Zod as validações e normalizações reutilizadas nos formulários de criação e edição de Clientes, incluindo os dígitos verificadores de CPF/CNPJ. |
| 7 | `apps/sistema-os/frontend/src/features/clients/api/clientsApi.ts` | Concentra os endpoints tipados de Clientes na instância Axios compartilhada. |
| 8 | `apps/sistema-os/frontend/src/features/clients/api/clientQueryKeys.ts` | Centraliza as query keys de listagens e detalhes de Clientes, reutilizadas pelas queries e pelas invalidações de cache após mutations. |

---

## Funcionários

Concentra a consulta, os formulários e a estrutura integrada de gestão de acesso dos funcionários.

Diretórios: `apps/sistema-os/frontend/src/features/employees/pages/`, `apps/sistema-os/frontend/src/features/employees/mocks/`, `apps/sistema-os/frontend/src/features/employees/types/`, `apps/sistema-os/frontend/src/features/employees/schemas/`, `apps/sistema-os/frontend/src/features/employees/lib/`, `apps/sistema-os/frontend/src/features/employees/api/`

| Nº | Caminho completo | Responsabilidade |
| ---: | --- | --- |
| 1 | `apps/sistema-os/frontend/src/features/employees/pages/EmployeesPage.tsx` | Exibe em `AppLayout` a listagem real e responsiva de Funcionários com TanStack Query. |
| 2 | `apps/sistema-os/frontend/src/features/employees/pages/EmployeeCreatePage.tsx` | Implementa no `AppLayout` o cadastro responsivo de Funcionário com React Hook Form, Zod e mutation TanStack Query para `POST /employees`. |
| 3 | `apps/sistema-os/frontend/src/features/employees/pages/EmployeeEditPage.tsx` | Carrega o Funcionário real da rota com TanStack Query, incluindo skeleton, erro com retry e estado específico para `EMPLOYEE_NOT_FOUND`. |
| 4 | `apps/sistema-os/frontend/src/features/employees/pages/EmployeeProfilePage.tsx` | Consulta o perfil administrativo real do Funcionário com TanStack Query, incluindo a conta de acesso opcional, loading, erro com retry e estado de não encontrado. |
| 5 | `apps/sistema-os/frontend/src/features/employees/mocks/employees.ts` | Mantém dados representativos legados sem consumidores no runtime atual; os fluxos de Funcionários e Ordens de Serviço usam APIs reais. |
| 6 | `apps/sistema-os/frontend/src/features/employees/types/employee.ts` | Define o formato de detalhe, o item específico de listagem, as situações e os dados de login da conta de acesso usados pelos fluxos de funcionários. |
| 7 | `apps/sistema-os/frontend/src/features/employees/schemas/employeeSchema.ts` | Define com Zod as validações e normalizações reutilizadas nos dados cadastrais dos formulários de Funcionários, sem abranger os campos da conta de acesso. |
| 8 | `apps/sistema-os/frontend/src/features/employees/schemas/employeeAccessSchema.ts` | Define com Zod as validações reutilizadas da edição administrativa conjunta, criação de conta, alteração do e-mail de login e redefinição administrativa de senha. A política de senha preserva o valor exato, inclusive espaços, entre 8 e 128 caracteres. |
| 9 | `apps/sistema-os/frontend/src/features/employees/lib/employeeStatus.ts` | Centraliza a disponibilidade mockada de alteração da situação do Funcionário a partir das OS sob sua responsabilidade. |
| 10 | `apps/sistema-os/frontend/src/features/employees/lib/employeeAccessStatus.ts` | Centraliza a relação visual entre as situações do cadastro e da conta de acesso. |
| 11 | `apps/sistema-os/frontend/src/features/employees/api/employeesApi.ts` | Concentra as consultas, a criação, a edição cadastral legada, a edição administrativa conjunta, a criação de conta e as operações próprias de acesso na instância Axios compartilhada. |
| 12 | `apps/sistema-os/frontend/src/features/employees/api/employeeQueryKeys.ts` | Centraliza as query keys de listagem e detalhe de Funcionários, com os parâmetros de filtro e busca usados pela query real. |

---

## Meu perfil

Oferece autoatendimento pessoal para Administrador e Funcionário na rota autenticada `/profile`, separado da árvore administrativa `/employees`.

Diretórios: `apps/sistema-os/frontend/src/features/profile/types/`, `apps/sistema-os/frontend/src/features/profile/schemas/`, `apps/sistema-os/frontend/src/features/profile/api/`, `apps/sistema-os/frontend/src/features/profile/pages/`

| Nº | Caminho completo | Responsabilidade |
| ---: | --- | --- |
| 1 | `apps/sistema-os/frontend/src/features/profile/types/profile.ts` | Define o modelo seguro exibido pela tela: nome, telefone, e-mail de contato, perfil e situações do Funcionário e da conta. |
| 2 | `apps/sistema-os/frontend/src/features/profile/schemas/profileSchema.ts` | Reutiliza as regras de nome e telefone de Funcionários e valida separadamente senha atual, nova senha e confirmação para os dois formulários independentes. |
| 3 | `apps/sistema-os/frontend/src/features/profile/api/profileApi.ts` | Concentra leitura, atualização pessoal e troca voluntária de senha nos endpoints `/profile`, traduzindo o contrato HTTP e invalidando o CSRF após a revogação das sessões. |
| 4 | `apps/sistema-os/frontend/src/features/profile/api/profileQueryKeys.ts` | Centraliza a query key do perfil autenticado para leitura e atualização coerentes do cache. |
| 5 | `apps/sistema-os/frontend/src/features/profile/pages/ProfilePage.tsx` | Exibe os dados pessoais e estados somente leitura, salva nome e telefone apenas por ação explícita, sincroniza imediatamente o nome do header com a resposta persistida e comunica o sucesso pela pilha global. Mantém a seção de Segurança independente, protege alterações pendentes e, após trocar a senha, limpa a sessão local, notifica o usuário e redireciona ao Login. |

---

## Navegação entre aplicações

Configura os destinos externos entre site e Sistema OS sem transportar credenciais ou consultar a API.

Diretórios: `apps/site/frontend/src/shared/lib/`, `apps/sistema-os/frontend/src/shared/lib/`

| Nº | Caminho completo | Responsabilidade |
| ---: | --- | --- |
| 1 | `apps/site/frontend/src/shared/lib/osLinks.ts` | Define o link único /login usando VITE_OS_URL, com fallback para https://os.leonardopassos.com e remoção de barras finais; consumido pelo layout, Home e estudo de caso. |
| 2 | `apps/sistema-os/frontend/src/shared/lib/siteLinks.ts` | Define o destino externo do portfólio usando VITE_SITE_URL, fallback para https://leonardopassos.com e remoção de barras finais; consumido pelo layout de autenticação. |
