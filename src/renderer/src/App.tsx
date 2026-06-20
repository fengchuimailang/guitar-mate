import {
  CheckIcon,
  Maximize2Icon,
  MinusIcon,
  Music2Icon,
  PlayIcon,
  SettingsIcon,
  SparklesIcon,
  TimerIcon,
  WavesIcon,
  XIcon
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { APP_NAME, MVP_PROMISE } from '@shared/app'

type ThemeSource = 'system' | 'light' | 'dark'

const themeOptions: Array<{ label: string; value: ThemeSource }> = [
  { label: 'System', value: 'system' },
  { label: 'Light', value: 'light' },
  { label: 'Dark', value: 'dark' }
]

const practiceSteps = [
  {
    title: 'Pick a song',
    description: 'Paste chords, a tab snippet, or simply name the song you want to learn.',
    icon: Music2Icon
  },
  {
    title: 'Get a playable task',
    description: 'The agent trims it to a first-session practice segment that matches your level.',
    icon: SparklesIcon
  },
  {
    title: 'Loop and improve',
    description: 'Practice with tempo, scrolling tabs, and lightweight rhythm feedback.',
    icon: TimerIcon
  }
]

function applyTheme(shouldUseDarkColors: boolean): void {
  document.documentElement.classList.toggle('dark', shouldUseDarkColors)
}

export function App(): React.JSX.Element {
  const [themeSource, setThemeSource] = useState<ThemeSource>('system')

  useEffect(() => {
    let disposeThemeListener: (() => void) | undefined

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
    window.guitarmate.theme.set(source).then((theme) => {
      setThemeSource(theme.source)
      applyTheme(theme.shouldUseDarkColors)
    })
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="fixed inset-x-0 top-0 z-10 flex h-11 items-center justify-between border-b bg-background/95 pl-4 backdrop-blur app-drag">
        <div className="flex items-center gap-2 text-sm font-medium">
          <WavesIcon className="text-primary" />
          <span>{APP_NAME}</span>
        </div>

        <div className="flex h-full items-center app-no-drag">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                aria-label="Open settings"
                className="flex h-full items-center gap-2 px-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                type="button"
              >
                <SettingsIcon />
                Settings
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuLabel>Appearance</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {themeOptions.map((option) => (
                <DropdownMenuItem key={option.value} onClick={() => handleThemeChange(option.value)}>
                  <span className="flex-1">{option.label}</span>
                  {themeSource === option.value ? <CheckIcon /> : null}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <button
            aria-label="Minimize window"
            className="flex h-full w-12 items-center justify-center text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            type="button"
            onClick={() => window.guitarmate.window.minimize()}
          >
            <MinusIcon />
          </button>
          <button
            aria-label="Maximize or restore window"
            className="flex h-full w-12 items-center justify-center text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            type="button"
            onClick={() => window.guitarmate.window.toggleMaximize()}
          >
            <Maximize2Icon />
          </button>
          <button
            aria-label="Close window"
            className="flex h-full w-12 items-center justify-center text-muted-foreground transition-colors hover:bg-destructive hover:text-destructive-foreground"
            type="button"
            onClick={() => window.guitarmate.window.close()}
          >
            <XIcon />
          </button>
        </div>
      </div>

      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-8 px-6 pb-8 pt-20">
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <WavesIcon />
            </div>
            <div>
              <h1 className="text-xl font-semibold">{APP_NAME}</h1>
              <p className="text-sm text-muted-foreground">AI guitar practice companion</p>
            </div>
          </div>
          <Badge variant="secondary">Electron + React + shadcn/ui</Badge>
        </header>

        <div className="grid flex-1 items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <Badge className="w-fit" variant="outline">
                MVP focus
              </Badge>
              <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-normal md:text-5xl">
                Turn the song in your head into a guitar task you can practice today.
              </h2>
              <p className="max-w-2xl text-base leading-7 text-muted-foreground">{MVP_PROMISE}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button>
                <PlayIcon data-icon="inline-start" />
                Start practice
              </Button>
              <Button variant="outline">Import chords</Button>
            </div>
          </section>

          <Card>
            <CardHeader>
              <CardTitle>First practice loop</CardTitle>
              <CardDescription>A compact scaffold for the first usable Guitarmate screen.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4">
                {practiceSteps.map((step) => (
                  <div key={step.title} className="flex gap-3 rounded-md border bg-card p-4">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-muted">
                      <step.icon />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-sm font-medium">{step.title}</h3>
                      <p className="text-sm leading-6 text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  )
}
