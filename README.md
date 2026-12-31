# RDM Packet Inspector

[Live Demo](https://beamish-jalebi-7c466d.netlify.app/)

## What This Is

A debugging tool for engineers and spec implementers to read ANSI E1.20 (RDM) packets in a human-friendly way. Paste in raw hex and see decoded fields and warnings.

## Features

- Decodes the E1.20 message header, parameter ID, response type and checksum from pasted hex
- Flags soft problems (bad checksum, length mismatches, unknown PIDs) as warnings on the affected field instead of refusing to parse
- Hex view and field view are linked: hover or select in one to highlight the matching bytes or field in the other
- Keyboard navigation for both views, with screen reader labels
- Light and dark themes that follow the system setting by default
- Built-in example packets

## Getting Started

```bash
git clone https://github.com/r-chua/rdm-packet-inspector.git
cd rdm-packet-inspector
npm install
npm test        # run the test suite
npm run dev     # start the dev server
```

`npm run ci` runs the same checks as the GitHub Actions workflow: formatting, lint, typecheck, tests and build.

## Project Structure

    src/parser/          RDM packet parser (pure TypeScript, no UI dependencies)
    src/parser/data/     E1.20 lookup tables and constants (PIDs, NACK reasons, command classes)
    src/components/      React components for the input, hex view, field view and summary
    src/**/*.test.ts(x)  Test suite (Vitest, React Testing Library)

## Tech Stack

React · TypeScript · Vite · Vitest · Tailwind CSS

## License

MIT
