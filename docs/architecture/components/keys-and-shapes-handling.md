<!-- Kept by Slatebox (Living architecture) from the slates of "Whiteboard drawing engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [Whiteboard drawing engine](../README.md) › [Containers](../containers.md) › Keys and shapes handling

# Keys and shapes handling: components

It holds the code for keys and shapes.

[Open the live slate](https://app.slatebox.com/canvas/b96fbcd2e9): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_jfk46tkcde45["Keys and shapes handling"]
    ga_45fg3u6wqxcf[/"Paint"/]
    ga_6daxivcqmvwh["Index"]
    ga_j2st3pv2anrk[/"Artwork"/]
    ga_yeo5aapabzmz[/"Type"/]
    ga_yt6lzg77ri5q[/"Values"/]
  end
  ga_tknkfh2dvxdi["Public interface<br>12 components"]
  ga_zjover6fjmgs[/"Operations and drawing<br>5 components"/]
  ga_tknkfh2dvxdi -->|"uses"| ga_45fg3u6wqxcf
  ga_tknkfh2dvxdi -->|"uses"| ga_j2st3pv2anrk
  ga_zjover6fjmgs -->|"uses"| ga_j2st3pv2anrk
  ga_zjover6fjmgs -->|"uses"| ga_yt6lzg77ri5q
```

As of Slatebox/slateboxjs @ 893ddd9.

Keys and shapes handling: It holds the code for keys and shapes. Each part links to its folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Package by zahrotul fuadah, code by BlockSurvey, polygon by Yohan Boniface.

## Parts

- **Artwork**: Code in src: artwork.ts, cite.ts and controls.ts and 2 more.
- **Values**: Code in src: connector.ts, selector.ts and values.ts.
- **Paint**: Code in src: paint.ts and slate.ts.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts.
