import { useId, useState } from 'react';
import { Copy, Download, Upload } from 'lucide-react';
import { applyImport, buildExport, type LabState } from '@/features/brand-design-lab/lib/state';
import { cssText, type SemanticTokens } from '@/features/brand-design-lab/lib/tokens';
import { BUTTON, BUTTON_DARK, SECTION_TITLE } from './styles';

export function ExportImport({
  state,
  tokens,
  onImport,
}: {
  state: LabState;
  tokens: SemanticTokens;
  onImport: (next: LabState) => void;
}) {
  const id = useId();
  const [message, setMessage] = useState('');
  const [manual, setManual] = useState<string | null>(null);
  const [importText, setImportText] = useState('');

  const json = () => JSON.stringify(buildExport(state), null, 2);

  const copy = async (text: string, what: string) => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('unavailable');
      await navigator.clipboard.writeText(text);
      setManual(null);
      setMessage(`${what} copied to the clipboard.`);
    } catch {
      // No clipboard permission (or an insecure origin): show the text for manual copying.
      setManual(text);
      setMessage(`Clipboard unavailable. Select the ${what} below and copy it manually.`);
    }
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([json()], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `nac-brand-palette-${state.activeId}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMessage('Palette JSON downloaded.');
  };

  const runImport = (text: string) => {
    const result = applyImport(state, text);
    if (result.ok) {
      onImport(result.state);
      setMessage(`Imported ${result.state.activeId}.`);
    } else {
      setMessage(`Import failed: ${result.error} Nothing was changed.`);
    }
  };

  const readFile = async (file: File | undefined) => {
    if (!file) return;
    // Exports are a few kilobytes; refuse anything large before reading it.
    if (file.size > 100_000) return setMessage('Import failed: the file is too large.');
    const text = await file.text();
    setImportText(text);
    runImport(text);
  };

  return (
    <div>
      <h3 className={SECTION_TITLE}>Export and import</h3>
      <div className="grid grid-cols-1 gap-2 min-[400px]:grid-cols-3">
        <button type="button" className={BUTTON} onClick={() => copy(json(), 'palette JSON')}>
          <Copy aria-hidden="true" className="size-4" /> Copy JSON
        </button>
        <button type="button" className={BUTTON} onClick={() => copy(cssText(tokens), 'CSS')}>
          <Copy aria-hidden="true" className="size-4" /> Copy CSS
        </button>
        <button type="button" className={BUTTON} onClick={download}>
          <Download aria-hidden="true" className="size-4" /> Download
        </button>
      </div>

      <p role="status" className="mt-2 min-h-5 text-xs font-semibold text-neutral-900">
        {message}
      </p>
      {manual !== null && (
        <textarea
          readOnly
          aria-label="Exported text for manual copying"
          value={manual}
          onFocus={(e) => e.currentTarget.select()}
          className="mt-1 h-32 w-full rounded border border-neutral-500 bg-neutral-50 p-2 font-mono text-xs text-neutral-900"
        />
      )}

      <label htmlFor={`${id}-import`} className="mt-4 block text-sm font-semibold text-neutral-900">
        Import a palette export (paste JSON)
      </label>
      <textarea
        id={`${id}-import`}
        value={importText}
        onChange={(e) => setImportText(e.target.value)}
        className="mt-1 h-24 w-full rounded border border-neutral-500 bg-white p-2 font-mono text-xs text-neutral-900"
      />
      <div className="mt-2 flex flex-wrap gap-2">
        <button
          type="button"
          className={BUTTON_DARK}
          onClick={() => runImport(importText)}
          disabled={!importText.trim()}
        >
          <Upload aria-hidden="true" className="size-4" /> Import
        </button>
        <label
          className={`${BUTTON} cursor-pointer focus-within:outline-3 focus-within:outline-neutral-900`}
        >
          Choose file…
          <input
            type="file"
            accept="application/json,.json"
            className="sr-only"
            onChange={(e) => {
              void readFile(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
        </label>
      </div>
    </div>
  );
}
