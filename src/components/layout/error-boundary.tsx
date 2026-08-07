import * as React from 'react'
import { Heading } from '@/components/ui/heading'
import { Text } from '@/components/ui/text'
import { Container, Main } from '@/components/ui/layout'
import { Button } from '@/components/ui/button'
import { Alert } from '@/components/ui/alert'

interface ErrorBoundaryProps {
  error: Error
  reset?: () => void
}

export function ErrorBoundary({ error, reset }: ErrorBoundaryProps) {
  // In a real production app, we might log this to Sentry or similar here
  React.useEffect(() => {
    console.error('Global Error Boundary caught:', error)
  }, [error])

  return (
    <Main
      id="main-content"
      className="flex min-h-[60vh] items-center justify-center py-12"
    >
      <Container className="max-w-2xl space-y-6">
        <Heading level="h1" className="text-accent-danger">
          Something went wrong
        </Heading>
        <Text variant="secondary">
          An unexpected application error occurred. We apologize for the
          inconvenience.
        </Text>

        <Alert
          variant="danger"
          title="Error Details"
          className="mt-8 max-h-64 overflow-auto"
        >
          <pre className="font-code text-xs whitespace-pre-wrap">
            {error.message}
            {'\n\n'}
            {error.stack}
          </pre>
        </Alert>

        <div className="flex gap-4 pt-8">
          {reset && (
            <Button onClick={reset} variant="default">
              Try Again
            </Button>
          )}
          <Button
            onClick={() => (window.location.href = '/')}
            variant="secondary"
          >
            Return to Home
          </Button>
        </div>
      </Container>
    </Main>
  )
}
