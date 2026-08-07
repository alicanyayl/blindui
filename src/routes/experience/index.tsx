import { createFileRoute } from '@tanstack/react-router'
import { ExperienceProvider, ExperienceContainer } from '@/features/experience'

export const Route = createFileRoute('/experience/')({
  component: ExperienceRoute,
  staticData: {
    title: 'BlindUI Deneyimi — BlindUI'
  }
})

function ExperienceRoute() {
  return (
    <ExperienceProvider>
      <ExperienceContainer />
    </ExperienceProvider>
  )
}
