<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Public entry point](../components/public-entry-point.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › [Public entry point](../components/public-entry-point.md) › Camera and navigation modules

# Camera and navigation: modules

Imports images and fonts and exports slates with faces, modes and shape filtering.

[Open the live slate](https://app.slatebox.com/canvas/3819089c20): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_a5kufpwn7kwy["Camera and navigation"]
    ga_3bvjqlmq67ew("Core<br>Images, keyboard, links, nodes, tools")
    ga_4ptzldazkisa["Font<br>Loads fonts from Google Workspace"]
    ga_4rsorzijl5wd("Coordinate readout<br>Pointer coordinate readout display")
    ga_aatphrqdojpl("Solid<br>Solid keep and marking")
    ga_baz4rrbnb3hl("Collab<br>Collaboration room link handling")
    ga_gdfdgrf5b7qn("Slate<br>Slate document and operations")
    ga_lfq4xxfqxlz7("Note<br>Note defaults and settling")
    ga_n76vyu7csz27("Export<br>Exports faces, fonts and modes")
    ga_oeqelntranam["+3 more folders"]
    ga_owvx2vn3raf2("Own<br>Own lines and steps")
    ga_revq4uflmqum("Paint<br>Painting with lazy loading")
    ga_zbjhmme2qcma("Tidy layout<br>Lazy tidy layout support")
  end
  ga_3bvjqlmq67ew -->|"uses"| ga_4ptzldazkisa
  ga_3bvjqlmq67ew -->|"uses"| ga_aatphrqdojpl
  ga_3bvjqlmq67ew -->|"uses"| ga_baz4rrbnb3hl
  ga_3bvjqlmq67ew <-->|"uses"| ga_lfq4xxfqxlz7
  ga_3bvjqlmq67ew -->|"uses"| ga_oeqelntranam
  ga_4rsorzijl5wd -->|"uses"| ga_3bvjqlmq67ew
  ga_gdfdgrf5b7qn <-->|"uses"| ga_3bvjqlmq67ew
  ga_gdfdgrf5b7qn -->|"uses"| ga_n76vyu7csz27
  ga_gdfdgrf5b7qn -->|"uses"| ga_oeqelntranam
  ga_lfq4xxfqxlz7 -->|"uses"| ga_4ptzldazkisa
  ga_n76vyu7csz27 -->|"uses"| ga_3bvjqlmq67ew
  ga_owvx2vn3raf2 <-->|"uses"| ga_3bvjqlmq67ew
  ga_revq4uflmqum <-->|"uses"| ga_3bvjqlmq67ew
  ga_revq4uflmqum -->|"uses"| ga_gdfdgrf5b7qn
```

As of Slatebox/slateboxjs @ cfd7517.

Camera and navigation: Imports images and fonts and exports slates with faces, modes and shape filtering. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

3 smaller folders are shown together as one box.

Not drawn: more imports between these folders.

Icons from Noun Project (public domain): Cloud by Khulqi Rosyid, Package by zahrotul fuadah, Server by YOSHA.
