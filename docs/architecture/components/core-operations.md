<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Core operations

# Core operations: components

It contains the core code for operations in src/operations.

[Open the live slate](https://app.slatebox.com/canvas/a3e0748768): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_4aclbwwbnkjs["Solid foundation<br>8 components"]
  ga_b25uzq3cxcx4["Display and stage<br>10 components"]
  ga_bhvgocob3vqf[/"Keys and shape handling<br>5 components"/]
  ga_ck6jiaw2gd66["Art and drawing tools"]
  ga_gyrbw54soqng["Design elements<br>5 components"]
  ga_tknkfh2dvxdi["Main public interface<br>12 components"]
  subgraph ga_ynwjq7mev6lg["Core operations"]
    ga_4lyckcktml2m[/"Light"/]
    ga_asnkcrslyiry[/"Contract"/]
    ga_fzcenr4cheqn[/"Read"/]
    ga_l6v5oezumvxv[/"Infographic"/]
    ga_luttho4j2bs2[/"Ink"/]
  end
  ga_4aclbwwbnkjs -->|"uses"| ga_asnkcrslyiry
  ga_4lyckcktml2m -->|"uses"| ga_asnkcrslyiry
  ga_4lyckcktml2m -->|"uses"| ga_bhvgocob3vqf
  ga_4lyckcktml2m -->|"uses"| ga_fzcenr4cheqn
  ga_4lyckcktml2m -->|"uses"| ga_gyrbw54soqng
  ga_4lyckcktml2m -->|"uses"| ga_l6v5oezumvxv
  ga_4lyckcktml2m -->|"uses"| ga_luttho4j2bs2
  ga_asnkcrslyiry -->|"uses"| ga_bhvgocob3vqf
  ga_asnkcrslyiry <-->|"uses"| ga_fzcenr4cheqn
  ga_asnkcrslyiry -->|"uses"| ga_luttho4j2bs2
  ga_b25uzq3cxcx4 -->|"uses"| ga_l6v5oezumvxv
  ga_ck6jiaw2gd66 -->|"uses"| ga_4lyckcktml2m
  ga_luttho4j2bs2 -->|"uses"| ga_fzcenr4cheqn
  ga_tknkfh2dvxdi -->|"uses"| ga_fzcenr4cheqn
  ga_tknkfh2dvxdi -->|"uses"| ga_l6v5oezumvxv
```

As of Slatebox/slateboxjs @ 90aa96e.

Core operations: It contains the core code for operations in src/operations. Each part links to its folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Package by zahrotul fuadah, Paint Brush by Kurt Rasos, code by BlockSurvey.

## Parts

- **Light**: Code in src/operations: describe.ts, errors.ts and fallback.ts and 6 more.
- **Contract**: Code in src/operations: apply-json.ts, contract.ts and layout.ts and 4 more.
- **Infographic**: Code in src/operations: artwork-sanitize.ts, elevation.ts and fontWeight.ts and 3 more.
- **Read**: Code in src/operations: media.ts, photo.ts and read-fields.ts and 1 more.
- **Ink**: Code in src/operations: ink-note.ts, ink.ts and summarize.ts.
