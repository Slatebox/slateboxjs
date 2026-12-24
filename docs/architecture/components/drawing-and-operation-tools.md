<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Drawing and operation tools

# Drawing and operation tools: components

Contains the code for operations and drawing.

[Open the live slate](https://app.slatebox.com/canvas/df3ae61ec1): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_bhvgocob3vqf[/"Key and shape handling<br>5 components"/]
  subgraph ga_ko66i6hilcbx["Drawing and operation tools"]
    ga_3wgz7ldtk2ns[/"SVG"/]
    ga_7tnyh7f6wgb4[/"Apply JSON"/]
    ga_esimx62h36cx[/"Errors"/]
    ga_shpuzol6n3ml[/"Ink"/]
    ga_vwu3o2m56frd[/"Infographic"/]
  end
  ga_tknkfh2dvxdi["Main public interface<br>12 components"]
  ga_tu2orbe4a4qo["View and body display<br>8 components"]
  ga_7tnyh7f6wgb4 -->|"uses"| ga_bhvgocob3vqf
  ga_7tnyh7f6wgb4 <-->|"uses"| ga_shpuzol6n3ml
  ga_esimx62h36cx -->|"uses"| ga_7tnyh7f6wgb4
  ga_esimx62h36cx -->|"uses"| ga_bhvgocob3vqf
  ga_esimx62h36cx -->|"uses"| ga_shpuzol6n3ml
  ga_tknkfh2dvxdi -->|"uses"| ga_7tnyh7f6wgb4
  ga_tknkfh2dvxdi -->|"uses"| ga_vwu3o2m56frd
  ga_tu2orbe4a4qo -->|"uses"| ga_3wgz7ldtk2ns
```

As of Slatebox/slateboxjs @ 5e1b5cd.

Drawing and operation tools: Contains the code for operations and drawing. Each part links to its folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Package by zahrotul fuadah, Paint Brush by Kurt Rasos, code by BlockSurvey.

## Parts

- **Apply JSON**: Code in src: apply-json.ts, contract.ts and layout.ts and 6 more.
- **SVG**: Code in src: geometry.ts, index.ts and artwork-sanitize.ts and 3 more.
- **Errors**: Code in src: describe.ts, errors.ts and fallback.ts and 2 more.
- **Infographic**: Code in src: elevation.ts, infographic.ts and infographicBasics.ts.
- **Ink**: Code in src: ink-note.ts, ink.ts and summarize.ts.
