<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Keys and Shapes

# Keys and Shapes: components

The code that handles keys and shapes.

[Open the live slate](https://app.slatebox.com/canvas/b96fbcd2e9): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_hsbaadlsaq6k["Main Engine<br>11 components ›"]
  subgraph ga_jfk46tkcde45["Keys and Shapes"]
    ga_6daxivcqmvwh["Index"]
    ga_acbc4tjo4kal[/"Slate"/]
    ga_jhvhvmxk6qqw[/"Node"/]
    ga_yeo5aapabzmz[/"Type"/]
    ga_yt6lzg77ri5q[/"Values"/]
  end
  ga_wacdoyqydfut[/"Operation Handling<br>5 components ›"/]
  ga_hsbaadlsaq6k -->|"uses"| ga_6daxivcqmvwh
  ga_hsbaadlsaq6k -->|"uses"| ga_jhvhvmxk6qqw
  ga_jhvhvmxk6qqw -->|"uses"| ga_yt6lzg77ri5q
  ga_wacdoyqydfut -->|"uses"| ga_jhvhvmxk6qqw
  ga_wacdoyqydfut -->|"uses"| ga_yt6lzg77ri5q
```

## Parts

- **Node**: Code in src: artwork.ts, controls.ts and node.ts and 2 more.
- **Values**: Code in src: connector.ts, selector.ts and values.ts.
- **Slate**: Code in src: slate.ts.
- **Type**: Code in src: type.ts.
- **Index**: Code in src: index.ts.
