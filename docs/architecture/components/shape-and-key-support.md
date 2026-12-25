<!-- Kept by Slatebox (Living architecture) from the slates of "Slatebox canvas engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [Slatebox canvas engine](../README.md) › [Containers](../containers.md) › Shape and key support

# Shape and key support: components

Contains code for keys and shapes.

[Open the live slate](https://app.slatebox.com/canvas/b96fbcd2e9): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_jfk46tkcde45["Shape and key support"]
    ga_6daxivcqmvwh["Index"]
    ga_acbc4tjo4kal[/"Slate"/]
    ga_j2st3pv2anrk[/"Artwork"/]
    ga_yeo5aapabzmz[/"Type"/]
    ga_yt6lzg77ri5q[/"Values"/]
  end
  ga_tknkfh2dvxdi["Public interface<br>12 components"]
  ga_zjover6fjmgs[/"Drawing operations<br>5 components"/]
  ga_acbc4tjo4kal -->|"uses"| ga_yt6lzg77ri5q
  ga_tknkfh2dvxdi -->|"uses"| ga_acbc4tjo4kal
  ga_tknkfh2dvxdi -->|"uses"| ga_j2st3pv2anrk
  ga_zjover6fjmgs -->|"uses"| ga_acbc4tjo4kal
  ga_zjover6fjmgs -->|"uses"| ga_yt6lzg77ri5q
```

As of Slatebox/slateboxjs @ c30b983.

Shape and key support: Contains code for keys and shapes. Each part links to its folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Package by zahrotul fuadah, code by BlockSurvey, polygon by Yohan Boniface.

## Parts

- **Artwork**: Code in src: artwork.ts, cite.ts and controls.ts and 2 more.
- **Slate**: Code in src: paint.ts, slate.ts and solid.ts and 1 more.
- **Values**: Code in src: connector.ts, selector.ts and values.ts.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts.
