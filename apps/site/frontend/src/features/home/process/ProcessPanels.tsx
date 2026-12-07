import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowIcon, Button } from "../../../components/ui/PortfolioUI";
import { ProcessDiagram } from "./ProcessDiagram";
import { RequirementsIcon } from "./RequirementsIcon";
import type { RequirementsIconKind } from "./RequirementsIcon";
import { getProcessStep } from "./processSteps";
import type { ProcessStep } from "./processSteps";

function ProcessActivities({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="home-process-activities">
      <h3 className="home-process-caption">{title}</h3>
      <dl className="home-requirements-context">{children}</dl>
    </div>
  );
}

function ProcessExample({
  kind,
  icon,
  title,
  need,
  decision,
  evidence,
  benefit,
}: {
  kind: "discovery" | "architecture" | "development" | "validation";
  icon: RequirementsIconKind;
  title: string;
  need: string;
  decision: string;
  evidence?: string;
  benefit: string;
}) {
  return (
    <div className="home-process-example" data-kind={kind}>
      <p className="home-process-caption home-requirements-label">
        <RequirementsIcon kind={icon} />
        <span>
          Exemplo:{" "}
          <Link to="/projetos/sistema-os" className="home-process-project-link">
            Sistema OS
          </Link>
        </span>
      </p>
      <h3>{title}</h3>
      <dl className="home-process-example-content">
        <div>
          <dt>{kind === "discovery" ? "Pedido inicial" : "Necessidade"}</dt>
          <dd>{kind === "discovery" ? <blockquote>“{need}”</blockquote> : need}</dd>
        </div>
        <div>
          <dt>Decisão</dt>
          <dd>{decision}</dd>
        </div>
        {evidence && (
          <div className="home-process-example-evidence">
            <dt>Evidência</dt>
            <dd>{evidence}</dd>
          </div>
        )}
        <div className="home-process-example-benefit">
          <dt>O que isso permite</dt>
          <dd>{benefit}</dd>
        </div>
      </dl>
    </div>
  );
}

function ProcessOutcome({ children }: { children: ReactNode }) {
  return (
    <div className="home-process-outcome">
      <RequirementsIcon kind="check" />
      <div>
        <p className="home-process-caption">Resultado da etapa</p>
        <p>{children}</p>
      </div>
    </div>
  );
}

function ProcessActions({
  next,
  onContinue,
  onBack,
  backLabel,
}: {
  next?: Pick<ProcessStep, "number" | "title">;
  onContinue?: () => void;
  onBack?: () => void;
  backLabel?: string;
}) {
  return (
    <div className="home-process-actions">
      {onBack && backLabel && (
        <Button
          variant="secondary"
          className="home-process-back"
          aria-controls="home-process-details"
          aria-label={backLabel}
          title={backLabel}
          onClick={onBack}
        >
          <ArrowIcon />
        </Button>
      )}
      {next && onContinue && (
        <Button
          variant="primary"
          aria-controls="home-process-details"
          aria-label={`Próxima etapa: ${next.title}`}
          onClick={onContinue}
        >
          <span>{next.title}</span>
          <ArrowIcon />
        </Button>
      )}
    </div>
  );
}

type ProcessNavigation = {
  onContinue: () => void;
  onBack: () => void;
};

export function ProblemUnderstandingDetails({ onContinue }: Pick<ProcessNavigation, "onContinue">) {
  return (
    <>
      <p id="requirements-details-summary" className="home-process-intro">
        Antes de definir telas ou tecnologias, procuro entender a rotina, quem vai
        usar a solução e o que precisa mudar.
      </p>
      <div className="home-process-overview">
        <ProcessDiagram kind="discovery" />
        <ProcessActivities title="O que preciso entender">
          <div>
            <dt className="home-requirements-label">
              <RequirementsIcon kind="question" />
              <span>Problema e contexto</span>
            </dt>
            <dd>Como o trabalho acontece hoje e onde estão as dificuldades.</dd>
          </div>
          <div>
            <dt className="home-requirements-label">
              <RequirementsIcon kind="checklist" />
              <span>Objetivos e prioridades</span>
            </dt>
            <dd>O que precisa ser resolvido e o que é essencial na primeira versão.</dd>
          </div>
          <div>
            <dt className="home-requirements-label">
              <RequirementsIcon kind="shield" />
              <span>Regras e limites</span>
            </dt>
            <dd>Quem pode fazer o quê e quais restrições a solução deve respeitar.</dd>
          </div>
        </ProcessActivities>
      </div>
      <ProcessExample
        kind="discovery"
        icon="conversation"
        title="De um pedido às regras de acesso."
        need="Quero que cada funcionário tenha seu próprio acesso e que nem todo mundo consiga alterar tudo."
        decision="Separei consulta e edição: uma ordem pública de outro responsável é somente leitura para o funcionário."
        benefit="A equipe pode acompanhar serviços compartilhados sem receber permissão para alterar ordens de terceiros."
      />
      <div className="home-process-footer">
        <ProcessOutcome>Entendimento inicial do problema, das necessidades e das prioridades.</ProcessOutcome>
        <ProcessActions
          next={getProcessStep("02")}
          onContinue={onContinue}
        />
      </div>
    </>
  );
}

export function PlanningArchitectureDetails({ onContinue, onBack }: ProcessNavigation) {
  return (
    <>
      <p id="planning-details-summary" className="home-process-intro">
        Transformo os requisitos em fluxos de uso, modelos de dados e decisões
        técnicas. Registro como as partes da solução se relacionam para orientar
        a implementação.
      </p>
      <div className="home-process-overview">
        <ProcessDiagram kind="architecture" />
        <ProcessActivities title="O que organizo antes de implementar">
          <div>
            <dt className="home-requirements-label">
              <RequirementsIcon kind="checklist" />
              <span>Fluxos e interfaces</span>
            </dt>
            <dd>Organizo os caminhos do usuário e as telas necessárias para cada tarefa.</dd>
          </div>
          <div>
            <dt className="home-requirements-label">
              <RequirementsIcon kind="shield" />
              <span>Modelos e responsabilidades</span>
            </dt>
            <dd>Relaciono os dados e defino onde ficam a interface, as regras e o armazenamento.</dd>
          </div>
          <div>
            <dt className="home-requirements-label">
              <RequirementsIcon kind="document" />
              <span>Decisões documentadas</span>
            </dt>
            <dd>Registro escolhas e motivos para apoiar a implementação e futuras mudanças.</dd>
          </div>
        </ProcessActivities>
      </div>
      <ProcessExample
        kind="architecture"
        icon="document"
        title="Cada parte com uma responsabilidade."
        need="A operação precisava de telas de uso diário, regras de negócio e dados que permanecessem salvos."
        decision="Separei a interface, as regras de negócio e o armazenamento dos dados, definindo a responsabilidade de cada parte."
        benefit="Essa divisão facilita localizar mudanças na interface, nas regras ou nos dados, mantendo clientes, funcionários e ordens relacionados."
      />
      <div className="home-process-footer">
        <ProcessOutcome>Fluxos organizados, responsabilidades definidas e decisões documentadas.</ProcessOutcome>
        <ProcessActions
          next={getProcessStep("03")}
          onContinue={onContinue}
          onBack={onBack}
          backLabel="Voltar para Entendimento do problema"
        />
      </div>
    </>
  );
}

export function AIAssistedDevelopmentDetails({ onContinue, onBack }: ProcessNavigation) {
  return (
    <>
      <p id="development-details-summary" className="home-process-intro">
        Utilizo IA como ferramenta de apoio ao desenvolvimento. Defino os
        requisitos e os critérios que orientam cada tarefa, avalio as soluções
        propostas e conduzo a revisão e a validação das alterações.
      </p>
      <div className="home-process-overview">
        <ProcessDiagram kind="development" />
        <ProcessActivities title="Como conduzo a implementação">
          <div>
            <dt className="home-requirements-label">
              <RequirementsIcon kind="document" />
              <span>Contexto e critérios</span>
            </dt>
            <dd>Defino o objetivo, as regras e o comportamento esperado antes de solicitar código.</dd>
          </div>
          <div>
            <dt className="home-requirements-label">
              <RequirementsIcon kind="checklist" />
              <span>IA como apoio</span>
            </dt>
            <dd>Solicito mudanças por etapas e comparo as propostas com os requisitos e a arquitetura.</dd>
          </div>
          <div>
            <dt className="home-requirements-label">
              <RequirementsIcon kind="shield" />
              <span>Revisão e validação</span>
            </dt>
            <dd>Avalio as alterações de código e uso as verificações aplicáveis para conferir o comportamento.</dd>
          </div>
        </ProcessActivities>
      </div>
      <ProcessExample
        kind="development"
        icon="document"
        title="O contexto orienta o código."
        need="A implementação precisava seguir as regras definidas e preservar os fluxos existentes."
        decision="Usei os requisitos, o plano de implementação e as instruções do repositório como contexto para tarefas com apoio de IA."
        benefit="Essas referências permitem comparar as propostas e o código com o pedido, identificar ajustes e orientar as verificações."
      />
      <div className="home-process-footer">
        <ProcessOutcome>Desenvolvimento orientado por contexto, critérios e avaliação dos resultados.</ProcessOutcome>
        <ProcessActions
          next={getProcessStep("04")}
          onContinue={onContinue}
          onBack={onBack}
          backLabel="Voltar para Planejamento e arquitetura"
        />
      </div>
    </>
  );
}

export function ValidationEvolutionDetails({ onBack }: { onBack: () => void }) {
  return (
    <>
      <p id="validation-details-summary" className="home-process-intro">
        Verifico funcionalidades, segurança e experiência de uso com testes e
        revisões. Comparo o comportamento com os requisitos e ajusto a solução
        conforme os resultados.
      </p>
      <div className="home-process-overview">
        <ProcessDiagram kind="validation" />
        <ProcessActivities title="O que verifico e refino">
          <div>
            <dt className="home-requirements-label">
              <RequirementsIcon kind="checklist" />
              <span>Funcionalidades e regras</span>
            </dt>
            <dd>Confiro os fluxos principais, as validações e os comportamentos esperados.</dd>
          </div>
          <div>
            <dt className="home-requirements-label">
              <RequirementsIcon kind="shield" />
              <span>Segurança e experiência de uso</span>
            </dt>
            <dd>Verifico permissões, navegação por teclado e uso em computador e celular.</dd>
          </div>
          <div>
            <dt className="home-requirements-label">
              <RequirementsIcon kind="document" />
              <span>Ajustes e evolução</span>
            </dt>
            <dd>Registro o que foi verificado e corrijo os problemas encontrados antes de avançar.</dd>
          </div>
        </ProcessActivities>
      </div>
      <ProcessExample
        kind="validation"
        icon="checklist"
        title="Uma edição não pode apagar a outra."
        need="Duas pessoas podem tentar atualizar a mesma ordem a partir de versões diferentes."
        decision="Rejeitar atualizações feitas sobre versões desatualizadas, preservando os dados mais recentes."
        evidence="Teste automatizado que verifica a rejeição da alteração e a integridade do histórico."
        benefit="Impedir que uma edição sobrescreva alterações já salvas por outra pessoa."
      />
      <div className="home-process-footer">
        <ProcessOutcome>Evidências para avaliar a solução e orientar os próximos ajustes.</ProcessOutcome>
        <ProcessActions onBack={onBack} backLabel="Voltar para Desenvolvimento com apoio de IA" />
      </div>
    </>
  );
}
