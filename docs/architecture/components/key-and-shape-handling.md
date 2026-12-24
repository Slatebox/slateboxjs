<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Key and shape handling

# Key and shape handling: components

Contains the code for keys and shapes.

[Open the live slate](https://app.slatebox.com/canvas/b96fbcd2e9): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_jfk46tkcde45["Key and shape handling"]
    ga_6daxivcqmvwh["Index"]
    ga_acbc4tjo4kal[/"Slate"/]
    ga_j2st3pv2anrk[/"Artwork"/]
    ga_yeo5aapabzmz[/"Type"/]
    ga_yt6lzg77ri5q[/"Values"/]
  end
  ga_tknkfh2dvxdi["Main public interface<br>12 components"]
  ga_zjover6fjmgs[/"Drawing and operation tools<br>5 components"/]
  ga_acbc4tjo4kal -->|"uses"| ga_yt6lzg77ri5q
  ga_tknkfh2dvxdi -->|"uses"| ga_acbc4tjo4kal
  ga_tknkfh2dvxdi -->|"uses"| ga_j2st3pv2anrk
  ga_zjover6fjmgs -->|"uses"| ga_acbc4tjo4kal
  ga_zjover6fjmgs -->|"uses"| ga_j2st3pv2anrk
  ga_zjover6fjmgs -->|"uses"| ga_yt6lzg77ri5q
```

As of Slatebox/slateboxjs @ 5e1b5cd.

Key and shape handling: Contains the code for keys and shapes. Each part links to its folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Package by zahrotul fuadah, code by BlockSurvey, polygon by Yohan Boniface.

## Parts

- **Artwork**: Code in src: artwork.ts, cite.ts and controls.ts and 2 more.
- **Slate**: Code in src: paint.ts, slate.ts and solid.ts and 1 more.
- **Values**: Code in src: connector.ts, selector.ts and values.ts.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts.
