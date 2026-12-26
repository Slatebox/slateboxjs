<!-- Kept by Slatebox (Living architecture) from the slates of "Team whiteboard engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [Team whiteboard engine](../README.md) › [Containers](../containers.md) › Shape and key handling

# Shape and key handling: components

It provides the code for keys and shapes.

[Open the live slate](https://app.slatebox.com/canvas/b96fbcd2e9): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_gyrbw54soqng("Design tools<br>5 components")
  subgraph ga_jfk46tkcde45["Shape and key handling"]
    ga_6daxivcqmvwh["Index"]
    ga_acbc4tjo4kal[/"Slate"/]
    ga_j2st3pv2anrk[/"Artwork"/]
    ga_yeo5aapabzmz[/"Type"/]
    ga_yt6lzg77ri5q[/"Values"/]
  end
  ga_tknkfh2dvxdi["Main entry point<br>9 components"]
  ga_wacdoyqydfut[/"Main actions<br>5 components"/]
  ga_acbc4tjo4kal -->|"uses"| ga_yt6lzg77ri5q
  ga_tknkfh2dvxdi -->|"uses"| ga_acbc4tjo4kal
  ga_tknkfh2dvxdi -->|"uses"| ga_j2st3pv2anrk
  ga_wacdoyqydfut -->|"uses"| ga_acbc4tjo4kal
  ga_wacdoyqydfut -->|"uses"| ga_yt6lzg77ri5q
  ga_yt6lzg77ri5q <-->|"uses"| ga_gyrbw54soqng
```

As of Slatebox/slateboxjs @ fa01a13.

Shape and key handling: It provides the code for keys and shapes. Each part links to its folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Puzzle by CRUIZY GRAPHIC, code by BlockSurvey, polygon by Yohan Boniface.

## Parts

- **Artwork**: Code in src: artwork.ts, cite.ts and controls.ts and 2 more.
- **Values**: Code in src: connector.ts, design.ts and page.ts and 2 more.
- **Slate**: Code in src: paint.ts, slate.ts and solid.ts and 1 more.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts.
