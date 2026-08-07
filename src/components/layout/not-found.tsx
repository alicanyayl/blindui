import { Link } from '@/components/ui/link'
import { Heading } from '@/components/ui/heading'
import { Text } from '@/components/ui/text'
import { Container, Main } from '@/components/ui/layout'
import { Button } from '@/components/ui/button'

export function NotFound() {
  return (
    <Main
      id="main-content"
      className="flex min-h-[60vh] items-center justify-center"
    >
      <Container className="max-w-2xl space-y-6 text-center">
        <Heading level="display" className="text-accent-primary">
          404
        </Heading>
        <Heading level="h1">Sayfa bulunamadı</Heading>
        <Text variant="secondary" className="mx-auto max-w-md">
          Aradığınız sayfa mevcut değil veya taşınmış. Ana sayfaya dönerek devam edebilirsiniz.
        </Text>
        <div className="pt-8">
          <Button asChild>
            <Link to="/" variant="nav">
              Ana Sayfaya Dön
            </Link>
          </Button>
        </div>
      </Container>
    </Main>
  )
}
