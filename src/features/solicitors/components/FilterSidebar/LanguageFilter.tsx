import React from 'react';
import { COMMON_LANGUAGES } from '../../../../config/constants';
import { Checkbox } from '../../../../components/ui/Checkbox';

interface LanguageFilterProps {
  selectedLanguages: string[];
  onChange: (languages: string[]) => void;
}

export const LanguageFilter: React.FC<LanguageFilterProps> = ({ selectedLanguages, onChange }) => {
  const toggleLanguage = (lang: string) => {
    if (selectedLanguages.includes(lang)) {
      onChange(selectedLanguages.filter((l) => l !== lang));
    } else {
      onChange([...selectedLanguages, lang]);
    }
  };

  return (
    <div className="space-y-2">
      <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
        Languages Spoken
      </label>
      <div className="space-y-1.5 max-h-40 overflow-y-auto custom-scrollbar pr-1">
        {COMMON_LANGUAGES.map((lang) => (
          <Checkbox
            key={lang}
            checked={selectedLanguages.includes(lang)}
            onChange={() => toggleLanguage(lang)}
            label={<span className="text-xs">{lang}</span>}
          />
        ))}
      </div>
    </div>
  );
};
