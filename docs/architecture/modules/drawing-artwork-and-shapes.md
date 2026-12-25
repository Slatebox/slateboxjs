<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Public interface](../components/public-interface.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › [Public interface](../components/public-interface.md) › Drawing artwork and shapes modules

# Drawing artwork and shapes: modules

Creates artwork, legacy SVG sheets and shape geometry through registries, line layers and line ends.

[Open the live slate](https://app.slatebox.com/canvas/d03bf6d01c): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_musfbph2ij7s["Drawing artwork and shapes"]
    ga_3vokpaskt6ze("Legacy SVG sheets<br>Older SVG sheet rendering support")
    ga_5riegbe4pckg("Line layers and ends<br>Line layer and endpoint handling")
    ga_brgw7mhpjii7("Geometry and registries<br>Shape geometry, registries and shared…")
    ga_mit5plqjiswc("Artwork<br>Drawing artwork creation and rendering")
  end
  ga_3vokpaskt6ze -->|"uses"| ga_brgw7mhpjii7
  ga_brgw7mhpjii7 -->|"uses"| ga_5riegbe4pckg
  ga_mit5plqjiswc -->|"uses"| ga_3vokpaskt6ze
  ga_mit5plqjiswc -->|"uses"| ga_brgw7mhpjii7
```

As of Slatebox/slateboxjs @ c0658f9.

Drawing artwork and shapes: Creates artwork, legacy SVG sheets and shape geometry through registries, line layers and line ends. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Icons from Noun Project (public domain): Server by YOSHA.
