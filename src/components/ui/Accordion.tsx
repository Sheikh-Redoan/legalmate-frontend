import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface AccordionItem {
  id: string;
  title: React.ReactNode;
  content: React.ReactNode;
  defaultOpen?: boolean;
}

export interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  allowMultiple = false,
  className,
}) => {
  const [openIds, setOpenIds] = useState<string[]>(() =>
    items.filter((item) => item.defaultOpen).map((item) => item.id)
  );

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((i) => i !== id);
      }
      return allowMultiple ? [...prev, id] : [id];
    });
  };

  return (
    <div className={twMerge(clsx('divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden bg-white', className))}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div key={item.id} className="transition-colors">
            <button
              type="button"
              onClick={() => toggleItem(item.id)}
              className="flex w-full items-center justify-between p-4 text-left font-medium text-slate-900 hover:bg-slate-50 transition-colors"
            >
              <span className="text-sm font-semibold">{item.title}</span>
              <ChevronDown
                className={clsx(
                  'h-5 w-5 text-slate-500 transition-transform duration-200 shrink-0 ml-2',
                  isOpen && 'rotate-180 text-brand-700'
                )}
              />
            </button>
            {isOpen && (
              <div className="p-4 pt-0 text-sm text-slate-600 border-t border-slate-100 bg-slate-50/50">
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
