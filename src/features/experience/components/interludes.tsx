import React, { useEffect } from 'react'
import { Heading } from '@/components/ui/heading'
import { Text } from '@/components/ui/text'
import { Button } from '@/components/ui/button'
import { useExperience } from '../state/experience-store'
import type { ExperiencePhase } from '../state/experience-store'
import { useNarration } from '../hooks/use-narration'

interface InterludesProps {
  phase: ExperiencePhase
}

export function Interludes({ phase }: InterludesProps) {
  const { dispatch, state } = useExperience()
  const { speak } = useNarration()

  useEffect(() => {
    if (state.mode === 'guided') {
      if (phase === 'berkeley-interlude') {
        speak('Görmediğiniz şey az önce ortadan kalkmış mıydı? Burada ise başka bir süreklilik vardı. Siz görmüyordunuz. Yapı çalışmaya devam ediyordu.', true)
      } else if (phase === 'kant-interlude') {
        speak('Az önce görüntünün kendisine mi sahiptiniz, yoksa onun size sunulan başka bir biçimine mi? Web\'de gördüğünüz yüzey, yapının tek temsil biçimi değildir.', true)
      } else if (phase === 'husserl-interlude') {
        speak('Sayfa değişmedi. Ama sizin için sayfanın oluşma biçimi değişti.', true)
      } else if (phase === 'ibn-arabi-interlude') {
        speak('Görünen çekildi. Ardındaki düzen çekilmedi.', true)
      }
    }
  }, [phase, state.mode, speak])

  const handleNext = () => {
    if (phase === 'berkeley-interlude') {
      dispatch({ type: 'SET_PHASE', payload: 'image-task' })
    } else if (phase === 'kant-interlude') {
      dispatch({ type: 'SET_PHASE', payload: 'form-task' })
    } else if (phase === 'husserl-interlude') {
      dispatch({ type: 'SET_PHASE', payload: 'ibn-arabi-interlude' })
    } else if (phase === 'ibn-arabi-interlude') {
      dispatch({ type: 'SET_PHASE', payload: 'visual-return' })
      setTimeout(() => {
        dispatch({ type: 'SET_PHASE', payload: 'semantic-reveal' })
      }, 3000)
    }
  }

  const isBlackoutActive = [
    'transition', 'blackout', 'link-task', 'berkeley-interlude', 
    'image-task', 'kant-interlude', 'form-task', 'husserl-interlude', 'ibn-arabi-interlude'
  ].includes(state.phase)

  const focusStyle = isBlackoutActive 
    ? { outline: '2px solid transparent' } 
    : {}
  
  const handleFocus = (e: React.FocusEvent<HTMLButtonElement>) => {
    if (isBlackoutActive) {
      e.currentTarget.style.outline = '2px solid #d4a847'
      e.currentTarget.style.outlineOffset = '4px'
    }
  }
  
  const handleBlur = (e: React.FocusEvent<HTMLButtonElement>) => {
    if (isBlackoutActive) {
      e.currentTarget.style.outline = '2px solid transparent'
    }
  }

  const renderContent = () => {
    switch (phase) {
      case 'berkeley-interlude':
        return (
          <>
            <Heading level="h3" className="mb-6 font-serif italic text-2xl">George Berkeley'e Bir Not</Heading>
            <Text className="text-xl mb-4">Görmediğiniz şey az önce ortadan kalkmış mıydı?</Text>
            <Text className="text-text-secondary">
              Burada ise başka bir süreklilik vardı.<br/>
              Siz görmüyordunuz.<br/>
              Yapı çalışmaya devam ediyordu.
            </Text>
          </>
        )
      case 'kant-interlude':
        return (
          <>
            <Heading level="h3" className="mb-6 font-serif italic text-2xl">Immanuel Kant'a Bir Not</Heading>
            <Text className="text-xl mb-4">Az önce görüntünün kendisine mi sahiptiniz, yoksa onun size sunulan başka bir biçimine mi?</Text>
            <Text className="text-text-secondary">
              Web'de gördüğünüz yüzey, yapının tek temsil biçimi değildir.
            </Text>
          </>
        )
      case 'husserl-interlude':
        return (
          <>
            <Heading level="h3" className="mb-6 font-serif italic text-2xl">Edmund Husserl'e Bir Not</Heading>
            <Text className="text-xl mb-4">Sayfa değişmedi.</Text>
            <Text className="text-text-secondary">
              Ama sizin için sayfanın oluşma biçimi değişti.
            </Text>
          </>
        )
      case 'ibn-arabi-interlude':
        return (
          <>
            <Heading level="h3" className="mb-6 font-serif italic text-2xl">İbnü'l-Arabî'ye Bir Not</Heading>
            <Text className="text-xl mb-4">Görünen çekildi.</Text>
            <Text className="text-text-secondary">
              Ardındaki düzen çekilmedi.
            </Text>
          </>
        )
      default:
        return null
    }
  }

  return (
    <section 
      aria-label="Felsefi Düşünce"
      className="py-16 border-y border-border/50 my-16"
    >
      <div className="max-w-xl mx-auto text-center">
        {renderContent()}
        <div className="mt-12">
          <Button 
            onClick={handleNext}
            className={isBlackoutActive ? 'focus:ring-offset-[#000] text-transparent bg-transparent border-transparent hover:bg-transparent' : ''}
            style={focusStyle}
            onFocus={handleFocus}
            onBlur={handleBlur}
            aria-label="Devam et"
          >
            İlerleyin
          </Button>
        </div>
      </div>
    </section>
  )
}
