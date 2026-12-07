import React from 'react';
import { BilingualText, toAdlamDigits } from '../i18n/translations';
import { LanguageMode } from '../types/transit';

interface BiTextProps {
  text: BilingualText;
  lang: LanguageMode;
  className?: string;
  secondaryClassName?: string;
  inline?: boolean;
}

export const BiText: React.FC<BiTextProps> = ({
  text,
  lang,
  className = '',
  secondaryClassName = 'text-xs opacity-75',
  inline = false,
}) => {
  if (lang === 'fr') {
    return <span className={className}>{text.fr}</span>;
  }

  if (lang === 'adlam') {
    return (
      <span dir="rtl" lang="ff-Adlm" className={`font-adlam ${className}`}>
        {toAdlamDigits(text.adlam)}
      </span>
    );
  }

  if (inline) {
    return (
      <span className={`inline-flex items-baseline gap-1.5 flex-wrap ${className}`}>
        <span>{text.fr}</span>
        <span aria-hidden="true" className="opacity-40">
          ·
        </span>
        <span dir="rtl" lang="ff-Adlm" className={`font-adlam ${secondaryClassName}`}>
          {text.adlam}
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex flex-col ${className}`}>
      <span>{text.fr}</span>
      <span dir="rtl" lang="ff-Adlm" className={`font-adlam ${secondaryClassName}`}>
        {text.adlam}
      </span>
    </span>
  );
};
