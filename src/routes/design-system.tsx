import { createFileRoute } from '@tanstack/react-router'
import { Heading } from '@/components/ui/heading'
import { Text } from '@/components/ui/text'
import { Button } from '@/components/ui/button'
import { Link } from '@/components/ui/link'
import { Alert } from '@/components/ui/alert'
import { Container, Main, Section } from '@/components/ui/layout'
import { VisuallyHidden } from '@/components/ui/visually-hidden'
import { Input, Label } from '@/components/ui/form'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog'
import { SkipLink } from '@/components/ui/skip-link'

export const Route = createFileRoute('/design-system')({
  component: DesignSystem,
})

function DesignSystem() {
  return (
    <>
      <SkipLink />
      <Main id="main-content">
        <Container>
          <Section>
            <Heading level="display">Design System</Heading>
            <Text variant="secondary" className="mt-4">
              Phase 4 visual and accessibility verification for the "Signal &
              Noise" direction.
            </Text>
          </Section>

          <Section className="border-border border-t">
            <Heading level="h2" className="mb-6">
              Typography
            </Heading>
            <div className="space-y-6">
              <Heading level="display">Display Heading</Heading>
              <Heading level="h1">Heading 1</Heading>
              <Heading level="h2">Heading 2</Heading>
              <Heading level="h3">Heading 3</Heading>
              <Heading level="h4">Heading 4</Heading>
              <Heading level="h5">Heading 5</Heading>
              <Heading level="h6">HEADING 6</Heading>

              <div className="mt-8 space-y-2">
                <Text variant="large">
                  Large Text: The quick brown fox jumps over the lazy dog.
                </Text>
                <Text variant="default">
                  Default Text: The quick brown fox jumps over the lazy dog.
                </Text>
                <Text variant="secondary">
                  Secondary Text: The quick brown fox jumps over the lazy dog.
                </Text>
                <Text variant="muted">
                  Muted Text: The quick brown fox jumps over the lazy dog.
                </Text>
                <Text variant="small">
                  Small Text: The quick brown fox jumps over the lazy dog.
                </Text>
                <Text variant="code">const system = "Signal & Noise";</Text>
              </div>
            </div>
          </Section>

          <Section className="border-border border-t">
            <Heading level="h2" className="mb-6">
              Buttons & Links
            </Heading>
            <div className="flex flex-wrap items-center gap-4">
              <Button variant="default">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
              <Button disabled>Disabled</Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link to="/" variant="default">
                Standard Link
              </Link>
              <Link to="/" variant="subtle">
                Subtle Link
              </Link>
              <Link to="/" variant="nav">
                Nav Link
              </Link>
            </div>
          </Section>

          <Section className="border-border border-t">
            <Heading level="h2" className="mb-6">
              Forms
            </Heading>
            <div className="max-w-sm space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="hello@blindui.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="error-input">Invalid Field</Label>
                <Input
                  id="error-input"
                  type="text"
                  defaultValue="wrong value"
                  error
                />
                <Text variant="small" className="text-accent-danger">
                  This field is required.
                </Text>
              </div>
            </div>
          </Section>

          <Section className="border-border border-t">
            <Heading level="h2" className="mb-6">
              Alerts
            </Heading>
            <div className="max-w-2xl space-y-4">
              <Alert variant="default" title="Default Alert">
                This is a standard informational message.
              </Alert>
              <Alert variant="info" title="Info Alert">
                This is an informational message.
              </Alert>
              <Alert variant="success" title="Success Alert">
                The operation was completed successfully.
              </Alert>
              <Alert variant="warning" title="Warning Alert">
                Please review your settings before proceeding.
              </Alert>
              <Alert variant="danger" title="Danger Alert">
                A critical error occurred while saving.
              </Alert>
            </div>
          </Section>

          <Section className="border-border border-t">
            <Heading level="h2" className="mb-6">
              Dialog (Modal)
            </Heading>
            <Dialog>
              <DialogTrigger asChild>
                <Button>Open Dialog</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Confirm Action</DialogTitle>
                  <DialogDescription>
                    Are you sure you want to perform this destructive action?
                    This cannot be undone.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter className="mt-6">
                  <DialogClose asChild>
                    <Button variant="ghost">Cancel</Button>
                  </DialogClose>
                  <Button variant="danger">Confirm Delete</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </Section>

          <Section className="border-border border-t">
            <Heading level="h2" className="mb-6">
              Visually Hidden
            </Heading>
            <Text>
              Below this paragraph is visually hidden text. Screen readers can
              read it, but it's invisible on screen.
            </Text>
            <VisuallyHidden>
              This is visually hidden content, critical for accessibility
              context.
            </VisuallyHidden>
          </Section>
        </Container>
      </Main>
    </>
  )
}
