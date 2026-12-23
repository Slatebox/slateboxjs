<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Operations and drawing

# Operations and drawing: components

Contains the code that handles operations and drawing in the system.

[Open the live slate](https://app.slatebox.com/canvas/df3ae61ec1): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_bhvgocob3vqf[/"Keys and shape handling<br>5 components"/]
  subgraph ga_ko66i6hilcbx["Operations and drawing"]
    ga_7tnyh7f6wgb4[/"Apply JSON"/]
    ga_c3hvizotlmse[/"Photo"/]
    ga_esimx62h36cx[/"Errors"/]
    ga_r4vv5nkdkvuo[/"Artwork sanitize"/]
    ga_shpuzol6n3ml[/"Ink"/]
  end
  ga_tknkfh2dvxdi["Main public interface<br>12 components"]
  ga_7tnyh7f6wgb4 -->|"uses"| ga_bhvgocob3vqf
  ga_7tnyh7f6wgb4 <-->|"uses"| ga_c3hvizotlmse
  ga_7tnyh7f6wgb4 <-->|"uses"| ga_shpuzol6n3ml
  ga_esimx62h36cx -->|"uses"| ga_7tnyh7f6wgb4
  ga_esimx62h36cx -->|"uses"| ga_bhvgocob3vqf
  ga_esimx62h36cx -->|"uses"| ga_c3hvizotlmse
  ga_esimx62h36cx -->|"uses"| ga_shpuzol6n3ml
  ga_r4vv5nkdkvuo <-->|"uses"| ga_esimx62h36cx
  ga_tknkfh2dvxdi -->|"uses"| ga_7tnyh7f6wgb4
  ga_tknkfh2dvxdi -->|"uses"| ga_r4vv5nkdkvuo
```

As of Slatebox/slateboxjs @ 1792332.

Operations and drawing: Contains the code that handles operations and drawing in the system. Each part links to its folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Package by zahrotul fuadah, code by BlockSurvey.

## Parts

- **Apply JSON**: Code in src: apply-json.ts, contract.ts and layout.ts and 4 more.
- **Errors**: Code in src: describe.ts, errors.ts and fallback.ts and 4 more.
- **Artwork sanitize**: Code in src: geometry.ts, index.ts and artwork-sanitize.ts and 3 more.
- **Ink**: Code in src: ink-note.ts, ink.ts and summarize.ts.
- **Photo**: Code in src: photo.ts and validate.ts.
