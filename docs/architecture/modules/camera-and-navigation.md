<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Public interface](../components/public-interface.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › [Public interface](../components/public-interface.md) › Camera and navigation modules

# Camera and navigation: modules

Handles node editing with connectors, drag policy, fonts, images, line ends and the editor core.

[Open the live slate](https://app.slatebox.com/canvas/3819089c20): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_a5kufpwn7kwy["Camera and navigation"]
    ga_3bvjqlmq67ew("Core editor<br>Editor nodes connectors drag policy")
    ga_4ptzldazkisa["Font loading<br>Load fonts from Google"]
    ga_4rsorzijl5wd("Coordinate readout<br>Coordinate readout display")
    ga_5tqc54yh3izg("Tool pill<br>Tool pill and buttons")
    ga_aatphrqdojpl("Solid marking<br>Solid keep and mark")
    ga_gdfdgrf5b7qn("Slate operations<br>Slate operations and parts")
    ga_hkr4latzozbv("Zoom slider<br>Zoom slider control")
    ga_lfq4xxfqxlz7("Note handling<br>Note defaults extras and settling")
    ga_revq4uflmqum("Paint<br>Painting with lazy loading")
    ga_wmasfsunc4vi["View culling<br>Culling offscreen view items"]
    ga_xm6fuywl3atj("Line tool<br>Line ends and drawing")
    ga_zbjhmme2qcma("Tidy layout<br>Layout tidying arrangement")
  end
  ga_3bvjqlmq67ew -->|"uses"| ga_4ptzldazkisa
  ga_3bvjqlmq67ew -->|"uses"| ga_5tqc54yh3izg
  ga_3bvjqlmq67ew -->|"uses"| ga_aatphrqdojpl
  ga_3bvjqlmq67ew <-->|"uses"| ga_lfq4xxfqxlz7
  ga_3bvjqlmq67ew -->|"shows"| ga_wmasfsunc4vi
  ga_3bvjqlmq67ew -->|"uses"| ga_xm6fuywl3atj
  ga_4rsorzijl5wd -->|"uses"| ga_3bvjqlmq67ew
  ga_gdfdgrf5b7qn <-->|"uses"| ga_3bvjqlmq67ew
  ga_gdfdgrf5b7qn -->|"uses"| ga_xm6fuywl3atj
  ga_lfq4xxfqxlz7 -->|"uses"| ga_4ptzldazkisa
  ga_lfq4xxfqxlz7 -->|"uses"| ga_gdfdgrf5b7qn
  ga_revq4uflmqum <-->|"uses"| ga_3bvjqlmq67ew
  ga_revq4uflmqum -->|"uses"| ga_gdfdgrf5b7qn
```

As of Slatebox/slateboxjs @ 3c1b1b1.

Camera and navigation: Handles node editing with connectors, drag policy, fonts, images, line ends and the editor core. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Not drawn: more imports between these folders.

Icons from Noun Project (public domain): Cloud by Khulqi Rosyid, Server by YOSHA, website by Selot Lo.
