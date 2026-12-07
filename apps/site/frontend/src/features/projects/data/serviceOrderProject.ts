import loginScreenshot from "../../../assets/projects/sistema-os/login-demo-desktop.webp";
import dashboardScreenshot from "../../../assets/projects/sistema-os/dashboard-desktop.webp";
import ordersScreenshot from "../../../assets/projects/sistema-os/ordens-servico-desktop.webp";
import orderHistoryScreenshot from "../../../assets/projects/sistema-os/ordem-historico-desktop.webp";
import clientsScreenshot from "../../../assets/projects/sistema-os/clientes-desktop.webp";
import mobileClientsScreenshot from "../../../assets/projects/sistema-os/clientes-mobile.webp";

export type ProjectScreen = {
  image: string;
  title: string;
  alt: string;
  description: string;
  width: number;
  height: number;
};

export const projectScreens = {
  mobile: {
    image: mobileClientsScreenshot,
    title: "Clientes no celular",
    alt: "Consulta de clientes em um celular, com busca, filtro de status e cartões de clientes fictícios.",
    description: "A consulta de clientes se adapta a cartões em telas menores.",
    width: 390,
    height: 844,
  },
  login: {
    image: loginScreenshot,
    title: "Login e acesso DEMO",
    alt: "Login ao lado do gerador DEMO, com opções de dados de exemplo e ambiente vazio.",
    description: "Login e geração de acesso temporário na mesma página.",
    width: 1440,
    height: 900,
  },
  history: {
    image: orderHistoryScreenshot,
    title: "Detalhes e histórico",
    alt: "Serviço concluído com resumo operacional e versão anterior preservada, incluindo autor e responsável.",
    description: "O histórico apresenta uma versão anterior da ordem de serviço.",
    width: 1440,
    height: 900,
  },
  dashboard: {
    image: dashboardScreenshot,
    title: "Visão operacional",
    alt: "Dashboard da DEMO com indicadores de clientes, funcionários, ordens em aberto e desempenho.",
    description: "Situação atual da operação e desempenho do período selecionado.",
    width: 1440,
    height: 900,
  },
  orders: {
    image: ordersScreenshot,
    title: "Ordens de serviço",
    alt: "Listagem de ordens com cliente, status, responsável, data, valor, filtros e paginação.",
    description: "Busca e filtros de status, responsável e período na listagem.",
    width: 1440,
    height: 900,
  },
  clients: {
    image: clientsScreenshot,
    title: "Gerenciamento de clientes",
    alt: "Tabela de clientes fictícios ativos, com contatos, busca e acesso ao cadastro.",
    description: "Clientes, contatos e situação cadastral reunidos em uma consulta.",
    width: 1440,
    height: 900,
  },
} satisfies Record<string, ProjectScreen>;

export const projectChallenges = [
  {
    id: "experiencia-do-usuario",
    title: "Experiência do usuário",
    problem:
      "Oferecer funcionalidades administrativas sem tornar os fluxos de navegação e operação desnecessariamente complexos.",
    decision:
      "Organizar as telas por responsabilidades, apresentar ações conforme as permissões e utilizar feedbacks claros para orientar o usuário.",
    example:
      "Na consulta de clientes, busca e filtro de status permanecem visíveis no celular, enquanto os registros são apresentados em cartões.",
    screen: projectScreens.mobile,
  },
  {
    id: "seguranca-e-controle-de-acesso",
    title: "Segurança e controle de acesso",
    problem:
      "Permitir que funcionários e administradores utilizem o mesmo sistema, respeitando diferentes níveis de permissão.",
    decision:
      "Implementar autenticação por sessões persistidas no PostgreSQL, proteção CSRF e autorização no backend, utilizando o NestJS.",
    reasoning:
      "O acesso precisa poder ser encerrado quando uma conta é inativada ou muda de perfil. A persistência das sessões permite revogá-las no servidor. A API também verifica o perfil nas operações restritas: ocultar uma ação na interface não basta para impedir uma requisição sem permissão.",
    references: [
      {
        label: "Sessões no PostgreSQL",
        path: "auth/session/session-store.service.ts",
      },
      {
        label: "Proteção CSRF",
        path: "auth/guards/csrf.guard.ts",
      },
      {
        label: "Autorização por perfil",
        path: "auth/guards/role.guard.ts",
      },
    ],
  },
  {
    id: "demonstracao-segura",
    title: "Demonstração segura",
    problem:
      "Permitir que visitantes experimentem funcionalidades reais sem interferir nos ambientes de outros usuários.",
    decision:
      "Criar ambientes demonstrativos isolados e temporários, com dados de exemplo ou vazios, expiração e limites de utilização.",
    reasoning:
      "Para permitir alterações reais durante o teste, cada acesso DEMO recebe seu próprio ambiente. O backend identifica esse ambiente pela conta autenticada e restringe as consultas e alterações a ele. Assim, o visitante pode explorar cadastros e ordens sem acessar os registros de outra demonstração; a expiração e os limites controlam o uso dos recursos.",
    example:
      "A geração de acesso DEMO foi integrada à página de login, permitindo experimentar o sistema sem criar um segundo fluxo de autenticação.",
    screen: projectScreens.login,
  },
  {
    id: "historico-e-integridade",
    title: "Histórico e integridade",
    problem:
      "Preservar a rastreabilidade das alterações realizadas nas ordens de serviço.",
    decision:
      "Implementar histórico de versões por snapshots, regras de transição de estados e validações de integridade no banco de dados.",
    screen: projectScreens.history,
  },
];

export const projectCapabilities = [
  "Clientes, funcionários e ordens de serviço reunidos para consultar as informações operacionais em um só lugar.",
  "Dashboards, busca e filtros para localizar registros e acompanhar a situação dos serviços.",
  "Perfis e permissões para separar ações administrativas das atividades dos funcionários, com controle na API.",
  "Histórico de versões para consultar o estado anterior de uma ordem e identificar o autor da alteração.",
  "DEMO isolada para experimentar o produto com dados fictícios ou começar com um ambiente vazio.",
];
