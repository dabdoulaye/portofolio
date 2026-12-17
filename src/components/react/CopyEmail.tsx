import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

interface Props {
  email: string;
  copyLabel: string;
  copiedLabel: string;
}

export default function CopyEmail({ email, copyLabel, copiedLabel }: Props) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button type="button" className="copy-email" onClick={copy} aria-live="polite">
      <span className="copy-email__address mono">{email}</span>
      <span className="copy-email__state">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? 'copied' : 'copy'}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            {copied ? `✓ ${copiedLabel}` : copyLabel}
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}
