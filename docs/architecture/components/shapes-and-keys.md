<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS engine](../README.md) › [Containers](../containers.md) › Shapes and keys

# Shapes and keys: components

Contains the code for shapes and for the keys used in operations.

[Open the live slate](https://app.slatebox.com/canvas/b96fbcd2e9): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_gyrbw54soqng("Design tools<br>5 components")
  subgraph ga_jfk46tkcde45["Shapes and keys"]
    ga_6daxivcqmvwh["Index"]
    ga_acbc4tjo4kal[/"Slate"/]
    ga_j2st3pv2anrk[/"Artwork"/]
    ga_yeo5aapabzmz[/"Type"/]
    ga_yt6lzg77ri5q[/"Values"/]
  end
  ga_tknkfh2dvxdi["Public interface<br>12 components"]
  ga_wacdoyqydfut[/"Core operations<br>5 components"/]
  ga_acbc4tjo4kal -->|"uses"| ga_yt6lzg77ri5q
  ga_tknkfh2dvxdi -->|"uses"| ga_acbc4tjo4kal
  ga_tknkfh2dvxdi -->|"uses"| ga_j2st3pv2anrk
  ga_wacdoyqydfut -->|"uses"| ga_acbc4tjo4kal
  ga_wacdoyqydfut -->|"uses"| ga_yt6lzg77ri5q
  ga_yt6lzg77ri5q <-->|"uses"| ga_gyrbw54soqng
```

As of Slatebox/slateboxjs @ 71e9c4a.

Shapes and keys: Contains the code for shapes and for the keys used in operations. Each part links to its folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, code by BlockSurvey, polygon by Yohan Boniface.

## Parts

- **Artwork**: Code in src: artwork.ts, cite.ts and controls.ts and 2 more.
- **Values**: Code in src: connector.ts, design.ts and page.ts and 2 more.
- **Slate**: Code in src: paint.ts, slate.ts and solid.ts and 1 more.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts.
