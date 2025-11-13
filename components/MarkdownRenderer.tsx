import React, { useState } from 'react';
import { ClipboardIcon } from './Icons';

interface MarkdownRendererProps {
  content: string;
}

const CodeBlock: React.FC<{ code: string; language: string }> = ({ code, language }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="bg-code-bg-light dark:bg-code-bg-dark rounded-md my-2 border border-border-light dark:border-border-dark">
      <div className="flex justify-between items-center px-4 py-1.5 bg-gray-100 dark:bg-gray-900/50 rounded-t-md border-b border-border-light dark:border-border-dark">
        <span className="text-xs font-sans text-text-secondary-light dark:text-text-secondary-dark">{language}</span>
        <button onClick={handleCopy} className="flex items-center text-xs text-text-secondary-light dark:text-text-secondary-dark hover:text-text-light dark:hover:text-text-dark px-2 py-1 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700/50 transition-colors">
          <ClipboardIcon className="w-4 h-4 mr-1.5" />
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto">
        <code className="font-mono text-sm text-text-light dark:text-text-dark">{code}</code>
      </pre>
    </div>
  );
};

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  const parts = content.split(/(\`\`\`(?:\w+)?\n[\s\S]*?\n\`\`\`)/g);

  return (
    <div className="prose prose-sm dark:prose-invert max-w-none text-inherit leading-relaxed">
      {parts.map((part, index) => {
        if (!part) return null;
        const codeMatch = part.match(/\`\`\`(\w+)?\n([\s\S]*?)\n\`\`\`/);
        if (codeMatch) {
          const language = codeMatch[1] || 'bash';
          const code = codeMatch[2];
          return <CodeBlock key={index} code={code} language={language} />;
        }
        
        // Improved handling for lists, bold, and inline code
        return part.split(/(\n(?:-|\*|\d+\.)\s.*)/g).map((line, i) => {
            if (line.match(/^\n(?:-|\*|\d+\.)\s/)) {
                 const listItems = line.trim().split(/\n(?:-|\*|\d+\.)\s/).filter(Boolean);
                 const isOrdered = line.match(/^\n\d+\./);
                 const ListTag = isOrdered ? 'ol' : 'ul';
                 return (
                     <ListTag key={i} className={isOrdered ? 'list-decimal' : 'list-disc' + ' pl-5 space-y-1'}>
                         {listItems.map((item, j) => <li key={j}>{item}</li>)}
                     </ListTag>
                 );
            }
            return line.split(/(\*\*.*?\*\*|\`.*?\`)/g).map((textPart, k) => {
                if (textPart.startsWith('**') && textPart.endsWith('**')) {
                    return <strong key={k}>{textPart.slice(2, -2)}</strong>;
                }
                if (textPart.startsWith('`') && textPart.endsWith('`')) {
                    return <code key={k} className="bg-code-bg-light dark:bg-code-bg-dark px-1.5 py-1 rounded text-sm font-mono border border-border-light dark:border-border-dark">{textPart.slice(1, -1)}</code>;
                }
                return textPart.split('\n').map((subLine, l) => (
                    <React.Fragment key={`${k}-${l}`}>
                        {subLine}
                        {l < textPart.split('\n').length - 1 && <br />}
                    </React.Fragment>
                ));
            });
        });
      })}
    </div>
  );
};

export default MarkdownRenderer;
