import React from 'react';
import { cn } from '../lib/utils';
import * as examples from '../parser/examples';

type HexInputProps = {
  onParse: (hexString: string) => void;
};

const EXAMPLE_PACKETS = [
  {
    label: 'Discover Unique',
    value: examples.DISCOVERY_UNIQUE_REQUEST,
  },
  {
    label: 'ACK Timer Response',
    value: examples.GET_DEVICE_INFO_ACK_TIMER_RESPONSE,
  },
  {
    label: 'Nack Reason: Hardware Fault',
    value: examples.NACK_REASON_HARDWARE_FAULT_RESPONSE,
  },
];

export function HexInput({ onParse }: HexInputProps) {
  const [textAreaValue, setTextAreaValue] = React.useState('');

  const handleSubmit = () => {
    onParse(textAreaValue);
  };

  const handleClear = () => {
    setTextAreaValue('');
    onParse(''); // Clear the parsed data as well
  };

  const selectValue = EXAMPLE_PACKETS.some(
    (packet) => packet.value === textAreaValue
  )
    ? textAreaValue
    : '';

  return (
    <section aria-label="Hex Input">
      <form className="flex gap-4 flex-col md:flex-row">
        <textarea
          id="hex-input"
          className={cn(
            'md:flex-1 min-w-0 h-18.75',
            'py-2 px-2.5',
            'block w-full rounded-md',
            'bg-surface',
            'border border-border sm:text-sm',
            'shadow-sm',
            'resize-none caret-accent',
            'rdm-scroll',
            'hover:border-fg/45',
            'focus-visible:border-focus',
            'focus-visible:outline-hidden',
            'font-mono tracking-[0.04em] leading-relaxed'
          )}
          spellCheck={false}
          autoComplete="off"
          placeholder="Enter hex data here..."
          aria-label="Packet Data"
          value={textAreaValue}
          onChange={(e) => {
            setTextAreaValue(e.target.value);
          }}
        />

        <div className="flex flex-col flex-none md:w-52.5 gap-2">
          <div>
            <select
              id="hex-select"
              className={cn(
                'px-4 py-2',
                'w-full min-w-0',
                'rounded-md',
                'bg-surface',
                'border border-border sm:text-sm',
                'hover:border-fg/45',
                'focus-visible:outline-2 focus-visible:outline-offset-2',
                'focus-visible:outline-focus'
              )}
              aria-label="Example Packets"
              onChange={(e) => {
                const selectedValue = e.target.value;
                setTextAreaValue(selectedValue);
                onParse(selectedValue);
              }}
              value={selectValue}
            >
              <option value="">Example Packets</option>
              {EXAMPLE_PACKETS.map((packet) => (
                <option key={packet.label} value={packet.value}>
                  {packet.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-1.5 h-11 md:h-auto">
            <button
              type="submit"
              onClick={(e) => {
                e.preventDefault();
                handleSubmit();
              }}
              className={cn(
                'flex-2',
                'px-2 py-1 rounded-md',
                'bg-transparent',
                'border border-accent',
                'text-accent sm:text-sm',
                'hover:bg-accent/10 active:bg-accent/20',
                'focus-visible:outline-2 focus-visible:outline-offset-2',
                'focus-visible:outline-focus'
              )}
            >
              Submit
            </button>

            <button
              type="button"
              onClick={handleClear}
              className={cn(
                'flex-1 md:flex-none',
                'px-2 py-1 rounded-md',
                'bg-transparent',
                'text-fg-muted sm:text-sm',
                'border border-border',
                'hover:bg-fg/8 active:bg-fg/15',
                'focus-visible:outline-2 focus-visible:outline-offset-2',
                'focus-visible:outline-focus'
              )}
            >
              Clear
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
