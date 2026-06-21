import {
  BotIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CircleDotIcon,
  GuitarIcon,
  Maximize2Icon,
  MicIcon,
  MinusIcon,
  Music2Icon,
  PauseIcon,
  PlayIcon,
  RepeatIcon,
  SettingsIcon,
  SlidersHorizontalIcon,
  SparklesIcon,
  TimerIcon,
  Volume2Icon,
  XIcon
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { AlphaTabChordCard } from '@/components/practice/AlphaTabChordCard'
import { AlphaTabSheet } from '@/components/practice/AlphaTabSheet'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { demoAlphaTex, practiceChords } from '@/data/demo-song'
import { setLanguage, type SupportedLanguage } from '@/i18n'
import { APP_NAME } from '@shared/app'

type ThemeSource = 'system' | 'light' | 'dark'

const themeOptions: Array<{ labelKey: string; value: ThemeSource }> = [
  { labelKey: 'settings.system', value: 'system' },
  { labelKey: 'settings.light', value: 'light' },
  { labelKey: 'settings.dark', value: 'dark' }
]

const languageOptions: Array<{ labelKey: string; value: SupportedLanguage }> = [
  { labelKey: 'settings.english', value: 'en' },
  { labelKey: 'settings.chinese', value: 'zh' }
]

const beats = [true, false, false, false]

function applyTheme(shouldUseDarkColors: boolean): void {
  document.documentElement.classList.toggle('dark', shouldUseDarkColors)
}

export function PracticePage(): React.JSX.Element {
  const { t, i18n } = useTranslation()
  const [themeSource, setThemeSource] = useState<ThemeSource>('system')
  const [isPlaying, setIsPlaying] = useState(false)
  const [agentOpen, setAgentOpen] = useState(false)

  useEffect(() => {
    let disposeThemeListener: (() => void) | undefined

    if (!window.guitarmate?.theme) {
      return undefined
    }

    window.guitarmate.theme.get().then((theme) => {
      setThemeSource(theme.source)
      applyTheme(theme.shouldUseDarkColors)
    })

    disposeThemeListener = window.guitarmate.theme.onUpdated((theme) => {
      setThemeSource(theme.source)
      applyTheme(theme.shouldUseDarkColors)
    })

    return () => {
      disposeThemeListener?.()
    }
  }, [])

  const handleThemeChange = (source: ThemeSource): void => {
    if (!window.guitarmate?.theme) {
      setThemeSource(source)
      applyTheme(source === 'dark')
      return
    }

    window.guitarmate.theme.set(source).then((theme) => {
      setThemeSource(theme.source)
      applyTheme(theme.shouldUseDarkColors)
    })
  }

  return (
    <main className="flex h-screen overflow-hidden bg-background text-foreground">
      <div className="fixed inset-x-0 top-0 z-10 flex h-11 items-center justify-between shadow-[inset_0_-1px_0_color-mix(in_srgb,var(--border)_65%,transparent)] bg-background/95 pl-4 backdrop-blur app-drag">
        <div className="flex min-w-0 flex-1 items-center gap-3 text-sm">
          <div className="flex shrink-0 items-center gap-2 font-medium">
            <img alt="" className="size-6 rounded-md" src="/logo.png" />
            <span>{APP_NAME}</span>
          </div>
          <div className="h-4 w-px shrink-0 bg-border" />
          <div className="min-w-0 flex-1 truncate text-muted-foreground">{t('titlebar.task')}</div>
          <Badge className="shrink-0" variant="secondary">
            {t('titlebar.saved')}
          </Badge>
        </div>

        <div className="flex h-full shrink-0 items-center app-no-drag">
          <Button className="h-full rounded-none shadow-none" size="sm" variant="ghost">
            <Music2Icon data-icon="inline-start" />
            {t('titlebar.import')}
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="h-full rounded-none shadow-none" size="sm" variant="ghost">
                <SlidersHorizontalIcon data-icon="inline-start" />
                {t('titlebar.tools')}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>{t('tools.label')}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>{t('tools.tuner')}</DropdownMenuItem>
              <DropdownMenuItem>{t('tools.chords')}</DropdownMenuItem>
              <DropdownMenuItem>{t('tools.metronome')}</DropdownMenuItem>
              <DropdownMenuItem>{t('tools.history')}</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="h-full rounded-none shadow-none" size="sm" variant="ghost">
                <SettingsIcon data-icon="inline-start" />
                {t('titlebar.settings')}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>{t('settings.appearance')}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {themeOptions.map((option) => (
                <DropdownMenuItem key={option.value} onClick={() => handleThemeChange(option.value)}>
                  <span className="flex-1">{t(option.labelKey)}</span>
                  {themeSource === option.value ? <CheckIcon /> : null}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuLabel>{t('settings.language')}</DropdownMenuLabel>
              {languageOptions.map((option) => (
                <DropdownMenuItem key={option.value} onClick={() => setLanguage(option.value)}>
                  <span className="flex-1">{t(option.labelKey)}</span>
                  {i18n.language === option.value ? <CheckIcon /> : null}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <button
            aria-label={t('titlebar.minimize')}
            className="flex h-full w-12 items-center justify-center text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            type="button"
            onClick={() => window.guitarmate?.window.minimize()}
          >
            <MinusIcon />
          </button>
          <button
            aria-label={t('titlebar.maximize')}
            className="flex h-full w-12 items-center justify-center text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            type="button"
            onClick={() => window.guitarmate?.window.toggleMaximize()}
          >
            <Maximize2Icon />
          </button>
          <button
            aria-label={t('titlebar.close')}
            className="flex h-full w-12 items-center justify-center text-muted-foreground transition-colors hover:bg-destructive hover:text-destructive-foreground"
            type="button"
            onClick={() => window.guitarmate?.window.close()}
          >
            <XIcon />
          </button>
        </div>
      </div>

      <aside className="mt-11 flex w-24 shrink-0 flex-col items-center gap-3 bg-card px-3 py-4 shadow-[inset_-1px_0_0_color-mix(in_srgb,var(--border)_55%,transparent)]">
        <ControlTile label={t('practice.verse')} value="A" />
        <ControlTile label={t('practice.bpm')} value="72" />
        <div className="flex w-full flex-col items-center gap-2 rounded-md bg-muted/60 p-2">
          <div className="text-xs text-muted-foreground">4/4</div>
          <div className="flex gap-1">
            {beats.map((strong, index) => (
              <span
                key={index}
                className={strong ? 'size-2 rounded-full bg-primary' : 'size-2 rounded-full bg-muted-foreground/35'}
              />
            ))}
          </div>
        </div>
        <div className="flex w-full flex-col gap-2">
          <IconRailButton label={t('practice.prev')}>
            <ChevronLeftIcon />
          </IconRailButton>
          <button
            aria-label={isPlaying ? t('practice.pause') : t('practice.play')}
            className="flex aspect-square w-full items-center justify-center rounded-md bg-primary text-primary-foreground shadow-xs transition-colors hover:bg-primary/90"
            type="button"
            onClick={() => setIsPlaying((value) => !value)}
          >
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </button>
          <IconRailButton label={t('practice.next')}>
            <ChevronRightIcon />
          </IconRailButton>
        </div>
        <IconRailButton label={t('practice.loop')}>
          <RepeatIcon />
        </IconRailButton>
        <IconRailButton label={t('practice.rec')}>
          <CircleDotIcon />
        </IconRailButton>
      </aside>

      <section className="mt-11 min-w-0 flex-1 bg-muted/30 p-5">
        <AlphaTabSheet tex={demoAlphaTex} />
      </section>

      <aside className="mt-11 flex w-24 shrink-0 flex-col items-center gap-3 bg-card px-3 py-4 shadow-[inset_1px_0_0_color-mix(in_srgb,var(--border)_55%,transparent)]">
        <button
          className="flex w-full flex-col items-center gap-2 rounded-md bg-agent/12 p-2 text-sm text-agent transition-colors hover:bg-agent/18"
          type="button"
          onClick={() => setAgentOpen((value) => !value)}
        >
          <BotIcon />
          <span>{t('practice.ai')}</span>
        </button>
        <button className="flex w-full flex-col items-center gap-2 rounded-md bg-muted/60 p-2 text-sm transition-colors hover:bg-muted">
          <MicIcon />
          <span>{t('practice.mic')}</span>
        </button>
        <AlphaTabChordCard compact {...practiceChords[3]} />
        <button className="flex w-full flex-col items-center gap-2 rounded-md bg-muted/60 p-2 text-sm transition-colors hover:bg-muted">
          <GuitarIcon />
          <span>{t('practice.tune')}</span>
        </button>
        <button className="flex w-full flex-col items-center gap-2 rounded-md bg-muted/60 p-2 text-sm transition-colors hover:bg-muted">
          <Volume2Icon />
          <span>{t('practice.chord')}</span>
        </button>
      </aside>

      {agentOpen ? (
        <aside className="mt-11 flex w-[340px] shrink-0 flex-col gap-4 bg-background p-4 shadow-[inset_1px_0_0_color-mix(in_srgb,var(--border)_55%,transparent)]">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <SparklesIcon />
                {t('agent.title')}
              </CardTitle>
              <CardDescription>{t('agent.description')}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <div className="rounded-md bg-muted p-3 text-sm leading-6">{t('agent.advice')}</div>
              <Button className="w-full">
                <MicIcon data-icon="inline-start" />
                {t('agent.holdToTalk')}
              </Button>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline">{t('agent.slower')}</Button>
                <Button variant="outline">{t('agent.again')}</Button>
                <Button variant="outline">{t('agent.loopHere')}</Button>
                <Button variant="outline">{t('agent.explainF')}</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">{t('agent.songChords')}</CardTitle>
              <CardDescription>{t('agent.songChordsDescription')}</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">
              {practiceChords.map((chord) => (
                <AlphaTabChordCard key={chord.name} {...chord} />
              ))}
            </CardContent>
          </Card>
        </aside>
      ) : null}

      <div className="fixed inset-x-24 bottom-0 z-10 flex h-8 items-center gap-3 bg-background/95 px-4 text-xs text-muted-foreground shadow-[inset_0_1px_0_color-mix(in_srgb,var(--border)_55%,transparent)] backdrop-blur">
        <TimerIcon />
        <span>{t('practice.progress')}</span>
        <div className="h-1 flex-1 rounded-full bg-muted">
          <div className="h-full w-2/5 rounded-full bg-primary" />
        </div>
        <span>{t('practice.barProgress')}</span>
      </div>
    </main>
  )
}

function ControlTile({ label, value }: { label: string; value: string }): React.JSX.Element {
  return (
    <div className="flex w-full flex-col items-center gap-1 rounded-md bg-muted/60 p-2">
      <div className="text-lg font-semibold leading-none">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  )
}

function IconRailButton({ children, label }: { children: React.ReactNode; label: string }): React.JSX.Element {
  return (
    <button
      aria-label={label}
      className="flex w-full flex-col items-center gap-1 rounded-md bg-muted/60 p-2 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      type="button"
    >
      {children}
      <span>{label}</span>
    </button>
  )
}
