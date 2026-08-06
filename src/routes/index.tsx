import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-[var(--spacing-page-x)]">
      <h1 className="font-display text-display-lg text-text-primary leading-tight">
        Ekran kapalı.
        <br />
        Arayüz hâlâ açık.
      </h1>
      <p className="text-body-lg text-text-secondary mt-6 max-w-xl">
        BlindUI, internetin görsel katmanının ötesinde var olan yapıyı, anlamı
        ve etkileşimi keşfetmenizi sağlayan çok amaçlı bir erişilebilirlik
        platformudur.
      </p>
    </div>
  )
}
