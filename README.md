# Adaptable Study View: prototype builder and tests

This repository holds the code for the research prototype used in the MSc Computer Science dissertation "Reader Control and Immediate Comprehension of On-Screen Text" (Jonathan Kuribayashi-Coleman, University of Bath, 2026/27).

The prototype is not drawn by hand. A Figma plugin builds the whole prototype from code: the start screen, and four passages each shown in three versions:

- **O:** the original page;
- **F:** a fixed simplified page;
- **C:** a customisable page that starts with exactly the same layout as F.

This is build 1.0.5 of the plugin, as used in the study, with the code comments removed. Removing them changed nothing else: compiling the original and this version with comments stripped gives identical output.

The code was written with AI assistance (Claude, by Anthropic). The tests below check what it does.

## Files

| File | What it is |
|---|---|
| `manifest.json` | Tells Figma the plugin's name and which file to run |
| `code.js` | The plugin that Figma runs. It builds the prototype, runs 13 automatic checks and writes the results on a "Read me" page |
| `src/main.ts` | The readable source code (TypeScript) that `code.js` is compiled from |
| `src/content.ts` | The text of the four passages: headings, paragraphs, figure labels and references |
| `src/tsconfig.json` | Settings for compiling the source into `code.js` |
| `test/mockfigma.js` | A stand-in for Figma, so the plugin can be tested without opening Figma |
| `test/run.js` | The test script: builds the prototype in the stand-in and runs 120 tests |

## Building the prototype in Figma

You need the Figma desktop app, because Figma runs development plugins only there. You also need a Figma plan with advanced prototyping: on the free Starter plan, most of the interactions are refused and the plugin reports an incomplete build.

1. Open a new, empty design file in the Figma desktop app.
2. Go to Main menu > Plugins > Development > Import plugin from manifest, and choose `manifest.json` from this folder. You only need to do this once.
3. Go to Main menu > Plugins > Development > ASV prototype builder.
4. Wait about 20 seconds. Open the "Read me" page and check that every automatic check passed.
5. To try the prototype, open the Prototype page and press Present.

Running the plugin again replaces the pages and settings it made before.

## Running the tests

You need Node.js (version 22 or later) from https://nodejs.org. Nothing else needs installing.

1. Open a terminal in this folder.
2. Run:

   ```
   node test/run.js
   ```

3. The last line should read `120 of 120 tests passed`. The result of each test is also saved in `test/results.json`.

The tests build the prototype four times in the stand-in for Figma:

- a normal build;
- a build without the italic font;
- a build on a Figma plan without advanced prototyping;
- a rebuild in the same file.

They then click through the prototype. Among other things, they check that:

- the passage text is identical in O, F and C;
- F and C start with the same layout;
- the settings panel never moves the text;
- every button and control does what it should;
- every page resets to its starting settings.

The stand-in imitates Figma but is not Figma. Passing the tests does not prove that Figma behaves the same way. The automatic checks on the "Read me" page and manual testing in Figma's prototype viewer cover that.

## Rebuilding code.js from the source (optional)

`code.js` is already included. To rebuild it from `src/`, install TypeScript and run:

```
npx -p typescript@6.0.3 tsc -p src/tsconfig.json
```

This produces a `code.js` identical to the one in this repository.

`src/content.ts` was generated from the study's materials file. The materials file is not included, because it also contains the comprehension questions and answer keys.
