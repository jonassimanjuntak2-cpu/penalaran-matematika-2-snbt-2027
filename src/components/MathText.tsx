import katex from 'katex';
import React from 'react';

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Renders prose mixed with inline bold (**...**), inline math ($...$), and display math ($$...$$)
 * safely using KaTeX HTML output (throwOnError: false).
 */
export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const parts: React.ReactNode[] = [];
  // Split display math $$...$$ first, then inline math $...$
  const blockRegex = /\$\$([\s\S]*?)\$\$/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let keyCounter = 0;

  const renderInline = (chunk: string, baseKey: string) => {
    const inlineRegex = /\$([^$]+)\$/g;
    const out: React.ReactNode[] = [];
    let iLast = 0;
    let m: RegExpExecArray | null;
    let subKey = 0;

    const renderBold = (plain: string, bKey: string) => {
      const boldRegex = /\*\*([^*]+)\*\*/g;
      const bOut: React.ReactNode[] = [];
      let bLast = 0;
      let bm: RegExpExecArray | null;
      let bk = 0;
      while ((bm = boldRegex.exec(plain)) !== null) {
        if (bm.index > bLast) {
          bOut.push(plain.slice(bLast, bm.index));
        }
        bOut.push(
          <strong key={`${bKey}-b-${bk++}`} className="font-semibold text-slate-900">
            {bm[1]}
          </strong>
        );
        bLast = boldRegex.lastIndex;
      }
      if (bLast < plain.length) {
        bOut.push(plain.slice(bLast));
      }
      return bOut;
    };

    while ((m = inlineRegex.exec(chunk)) !== null) {
      if (m.index > iLast) {
        out.push(
          <React.Fragment key={`${baseKey}-t-${subKey++}`}>
            {renderBold(chunk.slice(iLast, m.index), `${baseKey}-${subKey}`)}
          </React.Fragment>
        );
      }
      const html = katex.renderToString(m[1], { displayMode: false, throwOnError: false });
      out.push(
        <span
          key={`${baseKey}-m-${subKey++}`}
          className="inline-block align-baseline mx-0.5"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
      iLast = inlineRegex.lastIndex;
    }

    if (iLast < chunk.length) {
      out.push(
        <React.Fragment key={`${baseKey}-e-${subKey++}`}>
          {renderBold(chunk.slice(iLast), `${baseKey}-end`)}
        </React.Fragment>
      );
    }

    return out;
  };

  while ((match = blockRegex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      parts.push(
        <React.Fragment key={`pre-${keyCounter++}`}>
          {renderInline(text.slice(lastIdx, match.index), `pre-${keyCounter}`)}
        </React.Fragment>
      );
    }
    const html = katex.renderToString(match[1], { displayMode: true, throwOnError: false });
    parts.push(
      <span
        key={`blk-${keyCounter++}`}
        className="block my-2 overflow-x-auto"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
    lastIdx = blockRegex.lastIndex;
  }

  if (lastIdx < text.length) {
    parts.push(
      <React.Fragment key={`post-${keyCounter++}`}>
        {renderInline(text.slice(lastIdx), `post-${keyCounter}`)}
      </React.Fragment>
    );
  }

  return <span className={className}>{parts}</span>;
};
