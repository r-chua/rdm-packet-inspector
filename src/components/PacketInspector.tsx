import React from 'react';
import { FieldView } from './FieldView.tsx';
import { HexInput } from './HexInput.tsx';
import { HexView } from './HexView.tsx';
import type { ParseResult } from '../parser/types.ts';
import { parseRdmPacket } from '../parser/parse.ts';
import { getFieldEntries, type FieldEntry } from '../parser/fields.ts';
import { cn } from '../lib/utils.ts';
import { ThemeSelect } from './ThemeSelect.tsx';
import { StatusBar } from './StatusBar.tsx';
import { PacketSummary } from './PacketSummary.tsx';

export function PacketInspector() {
  const [parseResult, setParseResult] = React.useState<ParseResult | null>(
    null
  );
  const [highlightedField, setHighlightedField] =
    React.useState<FieldEntry | null>(null);
  const [selectedField, setSelectedField] = React.useState<FieldEntry | null>(
    null
  );
  const [selectionWasMade, setSelectionWasMade] = React.useState(false);

  const fieldEntries = React.useMemo(() => {
    if (parseResult?.success) {
      return parseResult.packet ? getFieldEntries(parseResult.packet) : null;
    }
    return null;
  }, [parseResult]);

  const handleParse = (hexString: string) => {
    setHighlightedField(null);
    setSelectedField(null);
    setSelectionWasMade(false);
    if (hexString.trim() === '') {
      setParseResult(null);
    } else {
      setParseResult(parseRdmPacket(hexString));
    }
  };

  const handleSelect = (field: FieldEntry | null) => {
    setSelectedField(field);
    if (field) setSelectionWasMade(true);
  };

  return (
    <div className="flex flex-col min-h-dvh md:tall:h-dvh">
      <header
        className={cn(
          'flex items-center',
          'bg-linear-to-b from-fg/5 to-transparent',
          'p-4 gap-4'
        )}
      >
        <h1 className="font-medium tracking-tight">RDM Packet Inspector</h1>
        <ThemeSelect />
      </header>

      <div className="flex flex-col flex-1 min-h-0 p-4 gap-4">
        <HexInput onParse={handleParse} />

        <PacketSummary
          packet={parseResult?.success ? parseResult.packet : null}
        />

        <div role="alert">
          {parseResult && !parseResult.success && (
            <div
              className={cn(
                'bg-danger-surface',
                'inset-ring inset-ring-danger-vivid/40',
                'rounded-lg p-4'
              )}
            >
              <p className="text-danger pane-label">Error:</p>
              <p className="italic">{parseResult.error.message}</p>
              {parseResult.error.byteOffset !== -1 && (
                <p>Byte Index: {parseResult.error.byteOffset}</p>
              )}
            </div>
          )}
        </div>

        <div role="status" className="sr-only">
          {selectedField
            ? `Selected ${selectedField.name}, bytes ` +
              `${selectedField.startByte} to ${selectedField.endByte}`
            : selectionWasMade
              ? 'Selection cleared'
              : ''}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 min-h-0">
          <div
            className={cn(
              'overflow-auto rdm-scroll',
              'bg-surface',
              'rounded-lg shadow-sm'
            )}
          >
            <HexView
              rawBytes={parseResult?.rawBytes || null}
              fieldEntries={fieldEntries}
              highlightedField={highlightedField}
              onHighlight={setHighlightedField}
              selectedField={selectedField}
              onSelect={handleSelect}
            />
          </div>
          <div
            className={cn(
              'overflow-auto rdm-scroll',
              'bg-surface',
              'rounded-lg shadow-sm'
            )}
          >
            <FieldView
              fieldEntries={fieldEntries}
              highlightedField={highlightedField}
              onHighlight={setHighlightedField}
              selectedField={selectedField}
              onSelect={handleSelect}
            />
          </div>
        </div>
      </div>

      <StatusBar
        byteCount={parseResult?.rawBytes?.length ?? null}
        selectedField={selectedField}
      />
    </div>
  );
}
