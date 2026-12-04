import type { LocalCopy } from './hearing-content';

type Copy = (value: LocalCopy) => string;
const root = (process.env.NEXT_PUBLIC_BASE_PATH ?? '') + '/projects/hearing-health';

export function HearingArt({
  name,
}: {
  name: 'icon-bell' | 'icon-speech' | 'icon-check' | 'art-prepare' | 'art-listen';
}) {
  return <img className="hearing-art" src={`${root}/${name}.webp`} alt="" decoding="async" />;
}

const testEntries = [
  ['icon-bell', ['听觉敏感度', 'Auditory sensitivity'], ['5 分钟快速检测', '5-minute screening']],
  [
    'icon-speech',
    ['言语识别度', 'Speech recognition'],
    ['测测是否听得清', 'Check how clearly you hear speech'],
  ],
  [
    'icon-check',
    ['听力障碍自查', 'Hearing self-check'],
    ['通过问卷了解日常听声困难', 'Explore everyday listening difficulties with a questionnaire'],
  ],
] as const;

export function HearingEntry({ copy, compact = false }: { copy: Copy; compact?: boolean }) {
  return (
    <div className="hearing-entry" data-compact={compact}>
      <div className="hearing-ui-title">{copy(['听觉能力评估', 'Hearing assessment'])}</div>
      <ul>
        {testEntries.slice(0, compact ? 2 : 3).map(([art, label, description]) => (
          <li key={art}>
            <HearingArt name={art} />
            <div>
              <strong>{copy(label)}</strong>
              <small>{copy(description)}</small>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
export function HearingListening({ copy }: { copy: Copy }) {
  return (
    <div className="hearing-listen-ui">
      <span>{copy(['当前测试', 'Now testing'])}</span>
      <strong>{copy(['右耳', 'Right ear'])}</strong>
      <HearingArt name="art-listen" />
      <span>{copy(['当前进度', 'Progress'])} 1/4</span>
      <span className="hearing-visual-action">{copy(['听到了', 'I heard it'])}</span>
    </div>
  );
}
export function HearingConcept({ index }: { index: number }) {
  return (
    <div className="hearing-concept-visual" data-concept={index + 1} aria-hidden="true">
      {Array.from({ length: 4 }, (_, j) => (
        <span key={j}>
          <i />
          <b />
        </span>
      ))}
    </div>
  );
}
export function HearingSpeech({ copy }: { copy: Copy }) {
  return (
    <figure className="hearing-native-panel">
      <figcaption>
        {copy(['言语识别 · 作答结构示意', 'Speech recognition · response layout'])}
      </figcaption>
      <div className="hearing-ui-title">
        {copy(['按听到的顺序选择词语', 'Choose words in the order you heard them'])}
      </div>
      <div className="hearing-ui-chips">
        <span>1 · {copy(['牛', 'Ox'])}</span>
        <span>2 · {copy(['兔', 'Rabbit'])}</span>
        <span>3 · —</span>
      </div>
      <div className="hearing-ui-chips">
        {(
          [
            ['鼠', 'Rat'],
            ['牛', 'Ox'],
            ['虎', 'Tiger'],
            ['兔', 'Rabbit'],
            ['羊', 'Goat'],
            ['鸡', 'Rooster'],
          ] as const
        ).map((word) => (
          <span key={word[1]}>{copy(word)}</span>
        ))}
      </div>
      <span className="hearing-ui-secondary">{copy(['没听清', 'I couldn’t hear clearly'])}</span>
    </figure>
  );
}
export function HearingReport({ copy }: { copy: Copy }) {
  return (
    <figure className="hearing-native-panel">
      <figcaption>
        {copy([
          '听力报告 · 信息结构示意（非实际数据）',
          'Hearing report · information layout (illustrative data)',
        ])}
      </figcaption>
      <div className="hearing-ui-title">
        {copy(['左右耳分别解释', 'Explain each ear separately'])}
      </div>
      <div className="hearing-ui-legend">
        <span>{copy(['左耳', 'Left ear'])}</span>
        <span>{copy(['右耳', 'Right ear'])}</span>
      </div>
      <svg
        viewBox="0 0 300 104"
        role="img"
        aria-label={copy([
          '示意：两条曲线分别代表左右耳',
          'Illustration: separate curves for left and right ears',
        ])}
      >
        <rect width="300" height="104" rx="10" fill="#f2f5fb" />
        <path
          d="M12 25H288M12 50H288M12 75H288M65 12V92M125 12V92M185 12V92M245 12V92"
          stroke="#c9d0df"
          fill="none"
        />
        <path d="M18 34L85 45L155 37L220 51L282 43" stroke="#5574b8" strokeWidth="3" fill="none" />
        <path
          d="M18 57L85 52L155 66L220 57L282 75"
          stroke="#a96e5b"
          strokeWidth="3"
          strokeDasharray="6 3"
          fill="none"
        />
      </svg>
      <div className="hearing-ui-title">{copy(['读完可以做什么？', 'What can you do next?'])}</div>
      <div className="hearing-ui-chips">
        <span>{copy(['复测', 'Retest'])}</span>
        <span>{copy(['保存结果', 'Save result'])}</span>
        <span>{copy(['查找附近服务', 'Find nearby services'])}</span>
      </div>
    </figure>
  );
}
export function HearingSimulation({ copy }: { copy: Copy }) {
  return (
    <figure className="hearing-native-panel">
      <figcaption>
        {copy(['听损模拟室 · 选项结构示意', 'Hearing-loss simulator · choice layout'])}
      </figcaption>
      <div className="hearing-ui-title">
        {copy(['先选生活场景', 'Choose an everyday situation first'])}
      </div>
      <div className="hearing-ui-chips">
        <span>{copy(['买菜', 'Shopping'])}</span>
        <span>{copy(['做饭', 'Cooking'])}</span>
      </div>
      <div className="hearing-ui-title">
        {copy(['再选受损级别', 'Then choose a level of hearing loss'])}
      </div>
      <div className="hearing-ui-chips">
        <span>{copy(['轻度', 'Mild'])}</span>
        <span>{copy(['中度', 'Moderate'])}</span>
      </div>
    </figure>
  );
}
