import { Link, type To } from 'react-router'

type AppBrandProps = {
  ariaLabel?: string
  compact?: boolean
  href?: string
  symbolSize?: number
  to?: To
}

function AppBrand({ ariaLabel, compact = false, href, symbolSize = 32, to }: AppBrandProps) {
  const linkClasses = 'rounded-ui flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2'
  const content = (
    <>
      <img
        src="/favicon.svg"
        alt=""
        aria-hidden="true"
        width={symbolSize}
        height={symbolSize}
        className="shrink-0"
      />
      {compact ? null : (
        <span className="text-foreground whitespace-nowrap text-lg font-medium">
          Sistema <span className="font-bold">OS</span>
        </span>
      )}
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        aria-label={ariaLabel ?? 'Voltar ao portfólio'}
        className={linkClasses}
      >
        {content}
      </a>
    )
  }

  if (to) {
    return (
      <Link
        to={to}
        aria-label={ariaLabel ?? 'Ir para a página inicial'}
        className={linkClasses}
      >
        {content}
      </Link>
    )
  }

  return (
    <div className="flex items-center gap-3">
      {content}
    </div>
  )
}

export { AppBrand }
