export const demoAlphaTex = String.raw`
\title "Guitarmate First Loop"
\subtitle "MVP practice segment"
\artist "Practice Pack"
\tempo 72
\instrument 25
.
:4 0.6 2.5 2.4 1.3 |
:4 3.6 2.5 0.4 0.3 |
:4 0.5 2.4 2.3 1.2 |
:4 1.6 3.5 3.4 2.3 |
:4 0.6 2.5 2.4 1.3 |
:4 3.6 2.5 0.4 0.3 |
:4 0.5 2.4 2.3 1.2 |
:4 1.6 3.5 3.4 2.3
`

export const practiceChords = [
  {
    name: 'C',
    tex: String.raw`\instrument 25 \chordDiagramsInScore \chord ("C" 0 1 0 2 3 x) . (0.1 1.2 0.3 2.4 3.5){ch "C"}`,
    frets: ['x', 3, 2, 0, 1, 0],
    hintKey: 'chords.cHint',
    difficultyKey: 'chords.easy'
  },
  {
    name: 'G',
    tex: String.raw`\instrument 25 \chordDiagramsInScore \chord ("G" 3 0 0 0 2 3) . (3.1 0.2 0.3 0.4 2.5 3.6){ch "G"}`,
    frets: [3, 2, 0, 0, 0, 3],
    hintKey: 'chords.gHint',
    difficultyKey: 'chords.easy'
  },
  {
    name: 'Am',
    tex: String.raw`\instrument 25 \chordDiagramsInScore \chord ("Am" 0 1 2 2 0 x) . (0.1 1.2 2.3 2.4 0.5){ch "Am"}`,
    frets: ['x', 0, 2, 2, 1, 0],
    hintKey: 'chords.amHint',
    difficultyKey: 'chords.easy'
  },
  {
    name: 'F',
    tex: String.raw`\instrument 25 \chordDiagramsInScore \chord ("F" 1 1 2 3 3 1) {barre 1} . (1.1 1.2 2.3 3.4 3.5 1.6){ch "F"}`,
    frets: [1, 3, 3, 2, 1, 1],
    barre: 1,
    hintKey: 'chords.fHint',
    difficultyKey: 'chords.hard'
  }
] as const
