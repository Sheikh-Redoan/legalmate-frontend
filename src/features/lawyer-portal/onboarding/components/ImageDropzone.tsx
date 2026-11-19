import React, { useCallback, useState } from 'react';
import { UploadCloud, X, User } from 'lucide-react';

interface ImageDropzoneProps {
  value: string | null;
  onChange: (url: string | null) => void;
}

export const ImageDropzone: React.FC<ImageDropzoneProps> = ({ value, onChange }) => {
  const [dragging, setDragging] = useState(false);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      if (typeof e.target?.result === 'string') {
        onChange(e.target.result);
      }
    };
    reader.readAsDataURL(file);
  }, [onChange]);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {value ? (
        <div className="relative">
          <img
            src={value}
            alt="Profile preview"
            className="w-32 h-32 rounded-full object-cover ring-4 ring-blue-100"
          />
          <button
            type="button"
            onClick={() => onChange(null)}
            className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5 hover:bg-red-600"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <label
          className={`flex flex-col items-center justify-center w-full h-40 border-2 border-dashed rounded-xl cursor-pointer transition-colors ${
            dragging ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-gray-50 hover:border-blue-300'
          }`}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
        >
          <UploadCloud className="w-8 h-8 text-gray-400 mb-2" />
          <span className="text-sm text-gray-600 font-medium">Drop photo here or <span className="text-blue-600">browse</span></span>
          <span className="text-xs text-gray-400 mt-1">JPG, PNG or WebP · Max 5 MB</span>
          <input type="file" accept="image/*" className="hidden" onChange={onInputChange} />
        </label>
      )}
      {!value && (
        <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center">
          <User className="w-10 h-10 text-gray-300" />
        </div>
      )}
    </div>
  );
};
