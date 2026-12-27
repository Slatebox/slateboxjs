<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Writing features

# Writing features: components

Holds the code for writing features in the canvas engine.

[Open the live slate](https://app.slatebox.com/canvas/53fd91f58d): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_4aclbwwbnkjs["Solid core code<br>8 components"]
  subgraph ga_vqjydtuxedsc["Writing features"]
    ga_couyz44uialk["Zip"]
    ga_h3ij7ht6bkiq["Parts"]
    ga_k6d7r6nfsvsp["Glb"]
    ga_nw7xn565rnss["Stl"]
    ga_ucwbetk7roaw["Flat"]
  end
  ga_couyz44uialk -->|"uses"| ga_h3ij7ht6bkiq
  ga_k6d7r6nfsvsp -->|"uses"| ga_couyz44uialk
  ga_k6d7r6nfsvsp -->|"uses"| ga_h3ij7ht6bkiq
  ga_k6d7r6nfsvsp -->|"uses"| ga_ucwbetk7roaw
  ga_nw7xn565rnss -->|"uses"| ga_4aclbwwbnkjs
  ga_nw7xn565rnss -->|"uses"| ga_h3ij7ht6bkiq
  ga_ucwbetk7roaw -->|"uses"| ga_4aclbwwbnkjs
```

As of Slatebox/slateboxjs @ cfd7517.

Writing features: Holds the code for writing features in the canvas engine. Each part links to its folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Package by zahrotul fuadah.

## Parts

- **Flat**: Code in src/solid/write: dxf.ts, flat.ts and step.ts and 1 more.
- **Stl**: Code in src/solid/write: merge.ts, outline.ts and rescale.ts and 1 more.
- **Glb**: Code in src/solid/write: formats.ts, glb.ts and index.ts.
- **Parts**: Code in src/solid/write: bodies.ts, parts.ts and threemf.ts.
- **Zip**: Code in src/solid/write: obj.ts, usdz.ts and zip.ts.
