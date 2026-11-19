import React from 'react';

export interface CompareRowProps {
  label: string;
  sublabel?: string;
  values: React.ReactNode[];
  highlight?: boolean;
}

export const CompareRow: React.FC<CompareRowProps> = ({
  label,
  sublabel,
  values,
  highlight = false,
}) => {
  return (
    <tr className={`divide-x divide-slate-100 ${highlight ? 'bg-brand-50/30' : 'hover:bg-slate-50/50'}`}>
      <td className="p-4 text-xs font-semibold text-slate-700 bg-slate-50/80 w-44 sm:w-56 align-top">
        <p className="text-slate-900 font-bold">{label}</p>
        {sublabel && <p className="text-[11px] text-slate-500 font-normal mt-0.5">{sublabel}</p>}
      </td>
      {values.map((val, idx) => (
        <td key={idx} className="p-4 text-xs text-slate-800 align-top">
          {val}
        </td>
      ))}
    </tr>
  );
};
