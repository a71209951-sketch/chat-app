import { useRef, useState } from 'react';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import { Select } from '../Select/Select';
import { DOMAIN_OPTIONS, type Domain } from '../../data/mockData';
import styles from './Composer.module.css';

const MAX_LENGTH = 1000;

type ComposerProps = {
  onSubmit: (text: string, domain: Domain) => void;
  disabled?: boolean;
  /** 답변 생성 중 등 일시적으로 전송만 막을 때 */
  busy?: boolean;
  className?: string;
};

/** Figma `Field/Composer` (1003:291) — State Default / Disabled */
export function Composer({ onSubmit, disabled, busy, className }: ComposerProps) {
  const [text, setText] = useState('');
  const [domain, setDomain] = useState<Domain>('all');
  const [files, setFiles] = useState<File[]>([]);
  const fileInput = useRef<HTMLInputElement>(null);
  const imageInput = useRef<HTMLInputElement>(null);

  const canSend = !disabled && !busy && text.trim().length > 0;

  const submit = () => {
    if (!canSend) return;
    onSubmit(text.trim(), domain);
    setText('');
    setFiles([]);
  };

  const addFiles = (list: FileList | null) => {
    if (list) setFiles((prev) => [...prev, ...Array.from(list)]);
  };

  return (
    <form
      className={[styles.composer, disabled ? styles.disabled : '', className ?? ''].join(' ')}
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <div className={styles.topRow}>
        <label className="sr-only" htmlFor="composer-input">
          질문 입력
        </label>
        <textarea
          id="composer-input"
          className={['text-body-medium', styles.input].join(' ')}
          placeholder="무엇이든 물어보세요...."
          value={text}
          maxLength={MAX_LENGTH}
          disabled={disabled}
          rows={2}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              submit();
            }
          }}
        />
        <Select
          label="도메인"
          shape="pill"
          icon="layers"
          options={DOMAIN_OPTIONS}
          value={domain}
          onChange={setDomain}
          disabled={disabled}
        />
      </div>

      {files.length > 0 && (
        <ul className={styles.files} aria-label="첨부 파일">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} className={['text-body-small', styles.fileChip].join(' ')}>
              <span className={styles.fileName}>{f.name}</span>
              <button
                type="button"
                className={styles.fileRemove}
                aria-label={`${f.name} 첨부 취소`}
                onClick={() => setFiles((prev) => prev.filter((_, j) => j !== i))}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className={styles.bottomRow}>
        <div className={styles.actions}>
          <Button variant="ghost" size="small" iconLeft="circle-plus" disabled={disabled} onClick={() => fileInput.current?.click()}>
            파일 첨부
          </Button>
          <Button variant="ghost" size="small" iconLeft="image" disabled={disabled} onClick={() => imageInput.current?.click()}>
            이미지 첨부
          </Button>
          <input ref={fileInput} type="file" multiple hidden onChange={(e) => addFiles(e.target.files)} />
          <input ref={imageInput} type="file" accept="image/*" multiple hidden onChange={(e) => addFiles(e.target.files)} />
        </div>
        <div className={styles.send}>
          <span className={['text-body-medium', styles.counter].join(' ')} aria-live="polite">
            {text.length}/{MAX_LENGTH}
          </span>
          <button
            type="submit"
            className={styles.sendButton}
            aria-label="보내기"
            disabled={disabled}
            aria-disabled={!canSend || undefined}
          >
            <Icon name="arrow-right" tone={disabled ? 'disabled' : 'inverse'} />
          </button>
        </div>
      </div>
    </form>
  );
}
