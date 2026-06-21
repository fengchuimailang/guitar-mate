import { useEffect, useRef, useState } from 'react'
import { AlphaTabApi, LayoutMode, StaveProfile } from '@coderline/alphatab'
import { useTranslation } from 'react-i18next'

type AlphaTabSheetProps = {
  tex: string
}

export function AlphaTabSheet({ tex }: AlphaTabSheetProps): React.JSX.Element {
  const { t } = useTranslation()
  const containerRef = useRef<HTMLDivElement | null>(null)
  const apiRef = useRef<AlphaTabApi | null>(null)
  const [status, setStatus] = useState('preparing')

  useEffect(() => {
    if (!containerRef.current) {
      return
    }

    const api = new AlphaTabApi(containerRef.current, {
      core: {
        fontDirectory: '/font/'
      },
      display: {
        layoutMode: LayoutMode.Page,
        staveProfile: StaveProfile.Tab
      },
      notation: {
        rhythmMode: 1
      },
      player: {
        enablePlayer: false
      }
    })

    apiRef.current = api
    setStatus('rendering')

    api.renderStarted.on(() => {
      setStatus('rendering')
    })

    api.renderFinished.on(() => {
      setStatus('')
    })

    api.error.on((error) => {
      console.error(error)
      setStatus('failed')
    })

    api.tex(tex)

    return () => {
      api.destroy()
      apiRef.current = null
    }
  }, [tex])

  return (
    <div className="relative h-full min-h-0 overflow-auto bg-muted/35 p-5">
      <div className="mx-auto min-h-[1080px] w-[760px] max-w-full rounded-md bg-paper px-8 py-10 text-paper-foreground shadow-[0_18px_48px_color-mix(in_srgb,var(--foreground)_10%,transparent),0_0_0_1px_color-mix(in_srgb,var(--border)_55%,transparent)]">
        {status ? <div className="mb-4 text-sm text-muted-foreground">{t(`alphatab.${status}`)}</div> : null}
        <div ref={containerRef} className="alphatab-surface" />
      </div>
    </div>
  )
}
