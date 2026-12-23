<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Main public interface](../components/main-public-interface.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › [Main public interface](../components/main-public-interface.md) › Camera and navigation modules

# Camera and navigation: modules

Controls camera, pan and zoom, birds-eye view, grid, coordinate readout, and view culling.

[Open the live slate](https://app.slatebox.com/canvas/3819089c20): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_a5kufpwn7kwy["Camera and navigation"]
    ga_3bvjqlmq67ew("Core camera and nodes<br>Camera, birds-eye, grid, layout and nodes")
    ga_4rsorzijl5wd("Coordinate readout<br>Coordinate readout for navigation view")
    ga_5tqc54yh3izg("Tool pill buttons<br>Pill-shaped tool buttons bar")
    ga_gdfdgrf5b7qn("Canvas surface<br>Canvas surface, delta and operations")
    ga_hkr4latzozbv("Zoom slider<br>Zoom slider control")
    ga_lfq4xxfqxlz7("Note extras<br>Note extras and settling handling")
    ga_revq4uflmqum("Paint layer<br>Lazy-loaded paint layer support")
    ga_wmasfsunc4vi["View culling<br>Culls off-screen view content"]
    ga_wrjhq7by4lu4("Resize and rotate<br>Resize and rotate handling")
  end
  ga_3bvjqlmq67ew -->|"uses"| ga_5tqc54yh3izg
  ga_3bvjqlmq67ew -->|"shows"| ga_wmasfsunc4vi
  ga_gdfdgrf5b7qn <-->|"uses"| ga_3bvjqlmq67ew
  ga_gdfdgrf5b7qn -->|"uses"| ga_4rsorzijl5wd
  ga_gdfdgrf5b7qn -->|"uses"| ga_hkr4latzozbv
  ga_gdfdgrf5b7qn -->|"shows"| ga_wmasfsunc4vi
  ga_lfq4xxfqxlz7 <-->|"uses"| ga_3bvjqlmq67ew
  ga_lfq4xxfqxlz7 -->|"uses"| ga_gdfdgrf5b7qn
  ga_revq4uflmqum <-->|"uses"| ga_3bvjqlmq67ew
  ga_revq4uflmqum <-->|"uses"| ga_gdfdgrf5b7qn
  ga_wrjhq7by4lu4 <-->|"uses"| ga_3bvjqlmq67ew
```

As of Slatebox/slateboxjs @ 1792332.

Camera and navigation: Controls camera, pan and zoom, birds-eye view, grid, coordinate readout, and view culling. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Icons from Noun Project (public domain): Server by YOSHA, website by Selot Lo.
