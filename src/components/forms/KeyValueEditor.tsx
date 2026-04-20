import { useCallback } from 'react';
import { inputClassName } from './FormField';

interface KeyValueEditorProps {
  entries: Record<string, string>;
  onChange: (entries: Record<string, string>) => void;
  keyPlaceholder?: string;
  valuePlaceholder?: string;
}

/** Dynamic key-value pair editor with add/remove functionality */
export function KeyValueEditor({
  entries,
  onChange,
  keyPlaceholder = 'Key',
  valuePlaceholder = 'Value',
}: KeyValueEditorProps) {
  const pairs = Object.entries(entries);

  const handleKeyChange = useCallback(
    (oldKey: string, newKey: string) => {
      const updated: Record<string, string> = {};
      for (const [k, v] of Object.entries(entries)) {
        updated[k === oldKey ? newKey : k] = v;
      }
      onChange(updated);
    },
    [entries, onChange]
  );

  const handleValueChange = useCallback(
    (key: string, value: string) => {
      onChange({ ...entries, [key]: value });
    },
    [entries, onChange]
  );

  const handleAdd = useCallback(() => {
    const key = `field_${Object.keys(entries).length + 1}`;
    onChange({ ...entries, [key]: '' });
  }, [entries, onChange]);

  const handleRemove = useCallback(
    (key: string) => {
      const updated = { ...entries };
      delete updated[key];
      onChange(updated);
    },
    [entries, onChange]
  );

  return (
    <div className="space-y-2">
      {pairs.map(([key, value], index) => (
        <div key={index} className="flex items-center gap-2">
          <input
            className={`${inputClassName} flex-1`}
            value={key}
            placeholder={keyPlaceholder}
            onChange={(e) => handleKeyChange(key, e.target.value)}
          />
          <input
            className={`${inputClassName} flex-1`}
            value={value}
            placeholder={valuePlaceholder}
            onChange={(e) => handleValueChange(key, e.target.value)}
          />
          <button
            type="button"
            onClick={() => handleRemove(key)}
            className="text-red-400 hover:text-red-300 text-lg px-1 shrink-0"
            title="Remove"
          >
            ×
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={handleAdd}
        className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
      >
        + Add field
      </button>
    </div>
  );
}
