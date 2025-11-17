export const metadata = {
  title: 'Bague Entourage - Saphir & Rubis',
  description: 'Générateur de bague entourage avec saphir vicié boue et rubis sang de pigeon',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
