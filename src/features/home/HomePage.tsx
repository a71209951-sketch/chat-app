import { useState } from 'react';
import { Button } from '../../components/Button/Button';
import { Card } from '../../components/Card/Card';
import { Composer } from '../../components/Composer/Composer';
import { Disclaimer } from '../../components/AppLayout/AppLayout';
import { useApp } from '../../context/AppContext';
import { PROMPT_SETS, USER_NAME } from '../../data/mockData';
import styles from './HomePage.module.css';

type HomePageProps = {
  onAsk: (question: string) => void;
};

/** Figma `light/AImain` (1003:78) */
export function HomePage({ onAsk }: HomePageProps) {
  const { engineStatus } = useApp();
  const offline = engineStatus === 'disconnected';
  const [setIndex, setSetIndex] = useState(0);
  const prompts = PROMPT_SETS[setIndex];

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <h1 className={['text-heading-h1', styles.heading].join(' ')}>
          <span className={styles.greeting}>
            <span className={styles.hello}>안녕하세요,</span>
            <span className={styles.name}>{USER_NAME}님</span>
          </span>
          <span className={styles.question}>무엇이 궁금하신가요?</span>
        </h1>

        <p className={['text-body-medium', styles.subtext].join(' ')}>
          자주 쓰는 질문을 선택하거나
          <br />
          직접 질문을 입력해 보세요
        </p>

        <ul className={styles.cards} aria-label="추천 질문">
          {prompts.map((p) => (
            <li key={p.id} className={styles.cardItem}>
              <Card lines={p.lines} icon={p.icon} disabled={offline} onClick={() => onAsk(p.lines.join(' '))} />
            </li>
          ))}
        </ul>

        <div className={styles.refresh}>
          <Button
            variant="ghost"
            size="small"
            iconLeft="refresh-cw"
            disabled={offline}
            onClick={() => setSetIndex((i) => (i + 1) % PROMPT_SETS.length)}
          >
            추천 질문 새로고침
          </Button>
        </div>

        <div className={styles.input}>
          <Composer disabled={offline} onSubmit={(text) => onAsk(text)} />
        </div>

        <Disclaimer className={styles.disclaimer} />
      </div>
    </main>
  );
}
