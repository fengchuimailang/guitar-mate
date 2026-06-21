export const resources = {
  en: {
    translation: {
      app: {
        name: 'Guitarmate'
      },
      titlebar: {
        task: 'Guitarmate First Loop · Verse A · 8 bars',
        saved: 'Saved',
        import: 'Import',
        tools: 'Tools',
        settings: 'Settings',
        minimize: 'Minimize window',
        maximize: 'Maximize or restore window',
        close: 'Close window'
      },
      tools: {
        label: 'Practice Tools',
        tuner: 'Tuner',
        chords: 'Chords',
        metronome: 'Metronome',
        history: 'Practice History'
      },
      settings: {
        appearance: 'Appearance',
        language: 'Language',
        system: 'System',
        light: 'Light',
        dark: 'Dark',
        english: 'English',
        chinese: '中文'
      },
      practice: {
        verse: 'Verse',
        bpm: 'BPM',
        prev: 'Prev',
        next: 'Next',
        loop: 'Loop',
        rec: 'Rec',
        play: 'Play practice',
        pause: 'Pause practice',
        ai: 'AI',
        mic: 'Mic',
        tune: 'Tune',
        chord: 'Chord',
        progress: 'Verse A progress',
        barProgress: 'Bar 3 / 8'
      },
      agent: {
        title: 'Xianling Coach',
        description: 'Short, actionable help while you practice.',
        advice: 'F to G is the hard part here. Loop bars 4-5 at 65 BPM before returning to the full phrase.',
        holdToTalk: 'Hold to Talk',
        slower: 'Slower',
        again: 'Again',
        loopHere: 'Loop here',
        explainF: 'Explain F',
        songChords: 'Song Chords',
        songChordsDescription: 'Click a chord later to practice transitions.'
      },
      alphatab: {
        preparing: 'Preparing sheet...',
        rendering: 'Rendering AlphaTab...',
        failed: 'Unable to render this practice sheet.'
      },
      chords: {
        easy: 'Easy',
        hard: 'Hard',
        cHint: 'Keep the first finger relaxed so the open G string rings clearly.',
        gHint: 'Anchor the ring finger and move slowly back to C.',
        amHint: 'This shape is close to C. Practice C to Am without lifting every finger.',
        fHint: 'Use a small-barre version first if the full barre blocks your flow.'
      }
    }
  },
  zh: {
    translation: {
      app: {
        name: 'Guitarmate'
      },
      titlebar: {
        task: 'Guitarmate 第一段练习 · 主歌 A · 8 小节',
        saved: '已保存',
        import: '导入',
        tools: '工具',
        settings: '设置',
        minimize: '最小化窗口',
        maximize: '最大化或还原窗口',
        close: '关闭窗口'
      },
      tools: {
        label: '练习工具',
        tuner: '调音器',
        chords: '和弦',
        metronome: '节拍器',
        history: '练习记录'
      },
      settings: {
        appearance: '外观',
        language: '语言',
        system: '跟随系统',
        light: '浅色',
        dark: '深色',
        english: 'English',
        chinese: '中文'
      },
      practice: {
        verse: '段落',
        bpm: 'BPM',
        prev: '上一段',
        next: '下一段',
        loop: '循环',
        rec: '录音',
        play: '开始练习',
        pause: '暂停练习',
        ai: 'AI',
        mic: '语音',
        tune: '调音',
        chord: '和弦',
        progress: '主歌 A 进度',
        barProgress: '第 3 / 8 小节'
      },
      agent: {
        title: '弦灵教练',
        description: '练习时只给你短而可执行的建议。',
        advice: 'F 到 G 是这一段的难点。先用 65 BPM 循环第 4-5 小节，再回到完整段落。',
        holdToTalk: '按住说话',
        slower: '慢一点',
        again: '再来一遍',
        loopHere: '循环这里',
        explainF: '解释 F',
        songChords: '本曲和弦',
        songChordsDescription: '后续可以点击和弦，单独练习转换。'
      },
      alphatab: {
        preparing: '正在准备谱面...',
        rendering: '正在渲染 AlphaTab...',
        failed: '无法渲染这段练习谱。'
      },
      chords: {
        easy: '简单',
        hard: '较难',
        cHint: '一指保持放松，让空弦 G 可以干净响起。',
        gHint: '固定无名指，慢慢练习回到 C。',
        amHint: '这个手型和 C 很接近，练习 C 到 Am 时不要全部手指都抬起。',
        fHint: '如果大横按影响流畅度，先用小横按版本。'
      }
    }
  }
} as const
