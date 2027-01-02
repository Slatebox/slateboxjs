<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Public API](../components/public-api.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › [Public API](../components/public-api.md) › Import export legacy modules

# Import export legacy: modules

Handles exporting and media input, artwork packages and legacy SVG and sheets compatibility.

[Open the live slate](https://app.slatebox.com/canvas/2fc0cea68a): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_o5kycthw236r["Import export legacy"]
    ga_cb3uwpzryhbq["Artwork and media input<br>Artwork packages media input pictures"]
    ga_eq7lnyc56dgy("Legacy compatibility<br>Legacy SVG and sheets support")
    ga_hzxzoima2vr6("Export<br>Exports faces fonts and modes")
  end
  ga_cb3uwpzryhbq <-->|"uses / reads and writes"| ga_eq7lnyc56dgy
  ga_hzxzoima2vr6 -->|"reads and writes"| ga_cb3uwpzryhbq
```

As of Slatebox/slateboxjs @ 8c26f63.

Import export legacy: Handles exporting and media input, artwork packages and legacy SVG and sheets compatibility. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Icons from Noun Project (public domain): Server by YOSHA, bucket by OCHA Visual.
