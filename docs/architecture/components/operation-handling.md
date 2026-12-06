<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Operation Handling

# Operation Handling: components

The main code that handles operations.

[Open the live slate](https://app.slatebox.com/canvas/a3e0748768): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_bhvgocob3vqf[/"Keys and Shapes<br>5 components ›"/]
  ga_hsbaadlsaq6k["Main Engine<br>11 components ›"]
  subgraph ga_ynwjq7mev6lg["Operation Handling"]
    ga_asnkcrslyiry[/"Contract"/]
    ga_fzcenr4cheqn[/"Read"/]
    ga_l6v5oezumvxv[/"Infographic"/]
    ga_luttho4j2bs2[/"Ink"/]
    ga_pglefwoluucw[/"Photo"/]
  end
  ga_asnkcrslyiry -->|"uses"| ga_bhvgocob3vqf
  ga_asnkcrslyiry <-->|"uses"| ga_fzcenr4cheqn
  ga_asnkcrslyiry -->|"uses"| ga_hsbaadlsaq6k
  ga_asnkcrslyiry -->|"uses"| ga_luttho4j2bs2
  ga_asnkcrslyiry -->|"uses"| ga_pglefwoluucw
  ga_hsbaadlsaq6k -->|"uses"| ga_l6v5oezumvxv
  ga_l6v5oezumvxv -->|"uses"| ga_asnkcrslyiry
  ga_l6v5oezumvxv -->|"uses"| ga_bhvgocob3vqf
  ga_l6v5oezumvxv -->|"uses"| ga_fzcenr4cheqn
  ga_l6v5oezumvxv -->|"uses"| ga_luttho4j2bs2
  ga_l6v5oezumvxv -->|"uses"| ga_pglefwoluucw
```

## Parts

- **Contract**: Code in src/operations: apply-json.ts, contract.ts and describe.ts and 4 more.
- **Infographic**: Code in src/operations: artwork-sanitize.ts, index.ts and infographic.ts and 2 more.
- **Ink**: Code in src/operations: ink-note.ts, ink.ts and summarize.ts.
- **Read**: Code in src/operations: media.ts and read.ts.
- **Photo**: Code in src/operations: photo.ts and validate.ts.
