import { useEffect, useState } from "react";
import { ArrowIcon } from "../../../components/ui/PortfolioUI";

type ContactIconKind = "email" | "whatsapp" | "linkedin" | "github" | "copy";

function ContactIcon({ kind }: { kind: ContactIconKind }) {
  return (
    <svg
      className="home-contact-icon"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {kind === "email" && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </>
      )}
      {kind === "copy" && (
        <>
          <rect x="8" y="8" width="13" height="13" rx="2" />
          <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
        </>
      )}
      {kind === "whatsapp" && (
        <>
          <path d="M21 11.5a9 9 0 0 1-13.3 8L3 21l1.5-4.7A9 9 0 1 1 21 11.5Z" />
          <path d="m8 7 2 3-1.2 1.2a8 8 0 0 0 4 4L14 14l3 2c-1 3-4 2-7-1s-4-6-2-8Z" />
        </>
      )}
      {kind === "linkedin" && (
        <>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M7 10v7M7 7h.01M11 17v-7m0 3a3 3 0 0 1 6 0v4" />
        </>
      )}
      {kind === "github" && (
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-1-2.6c3.3-.4 6.7-1.6 6.7-7.3A5.7 5.7 0 0 0 20 4.3 5.3 5.3 0 0 0 19.9.5S18.6.1 16 2a13.4 13.4 0 0 0-7 0C6.4.1 5.1.5 5.1.5A5.3 5.3 0 0 0 5 4.3a5.7 5.7 0 0 0-1.7 4c0 5.6 3.4 6.8 6.7 7.2a3.4 3.4 0 0 0-1 2.6V22" />
      )}
    </svg>
  );
}

export function ContactSection() {
  const emailAddress = "contato@leonardopassos.com";
  const [emailFeedback, setEmailFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    if (emailFeedback?.type !== "success") return;

    const timeout = window.setTimeout(() => setEmailFeedback(null), 4000);
    return () => window.clearTimeout(timeout);
  }, [emailFeedback]);

  async function copyEmail() {
    setEmailFeedback(null);

    try {
      await navigator.clipboard.writeText(emailAddress);
      setEmailFeedback({
        type: "success",
        message: "E-mail copiado para a área de transferência!",
      });
    } catch {
      setEmailFeedback({
        type: "error",
        message: `Não foi possível copiar automaticamente. Copie este endereço: ${emailAddress}`,
      });
    }
  }

  const contacts = [
    {
      label: "E-mail",
      icon: "email",
      value: emailAddress,
      action: "Copiar e-mail",
    },
    {
      label: "WhatsApp",
      icon: "whatsapp",
      value: "+55 31 99591-7334",
      href: "https://wa.me/5531995917334",
      action: "Conversar no WhatsApp",
    },
  ] as const;
  const profiles = [
    {
      label: "LinkedIn",
      icon: "linkedin",
      href: "https://www.linkedin.com/in/devLeonardoPassos",
    },
    {
      label: "GitHub",
      icon: "github",
      href: "https://github.com/LeoPassos98",
    },
  ] as const;

  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      data-theme="dark"
      className="home-contact portfolio-theme bg-background text-foreground"
    >
      <div className="site-container home-contact-content">
        <div>
          <p className="text-sm font-semibold site-eyebrow text-primary uppercase">
            Contato
          </p>
          <h2 id="contato-title" className="mt-4">
            Vamos conversar?
          </h2>
          <p className="mt-3 text-base leading-7 text-foreground">
            Para falar sobre um projeto ou uma oportunidade, escolha o canal que
            preferir.
          </p>
        </div>

        <div>
          <p id="home-contact-direct-title" className="home-contact-label">
            Contato direto
          </p>
          <div
            className="home-contact-direct"
            role="group"
            aria-labelledby="home-contact-direct-title"
          >
            {contacts.map((contact) => {
              const content = (
                <>
                  <ContactIcon kind={contact.icon} />
                  <strong className="home-contact-title">{contact.label}</strong>
                  <span className="home-contact-value">{contact.value}</span>
                  <span className="home-contact-action">
                    {contact.action}
                    {contact.icon === "email" ? <ContactIcon kind="copy" /> : <ArrowIcon />}
                  </span>
                </>
              );

              return contact.icon === "email" ? (
                <div key={contact.label} className="home-contact-email">
                  <button
                    type="button"
                    className="home-contact-card"
                    onClick={copyEmail}
                  >
                    {content}
                  </button>
                  <p
                    className="home-contact-feedback"
                    role="status"
                    aria-live="polite"
                    aria-atomic="true"
                    data-state={emailFeedback?.type}
                  >
                    {emailFeedback?.message}
                  </p>
                </div>
              ) : (
                <a
                  key={contact.label}
                  href={contact.href}
                  target="_blank"
                  rel="noreferrer"
                  className="home-contact-card"
                >
                  {content}
                </a>
              );
            })}
          </div>
          <div className="home-contact-profiles">
            <p className="home-contact-label">Perfis profissionais</p>
            <ul>
              {profiles.map((profile) => (
                <li key={profile.label}>
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noreferrer"
                    className="home-contact-profile"
                  >
                    <ContactIcon kind={profile.icon} />
                    <span>
                      <strong>{profile.label}</strong>
                      <span>Abrir perfil</span>
                    </span>
                    <ArrowIcon />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
