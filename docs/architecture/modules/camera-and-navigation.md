<!-- Kept by Slatebox (Living architecture) from the slates of "Drawing canvas engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Main public interface](../components/main-public-interface.md)

Path: [Drawing canvas engine](../README.md) › [Containers](../containers.md) › [Main public interface](../components/main-public-interface.md) › Camera and navigation modules

# Camera and navigation: modules

Implements ink and artwork drawing, shape registries, line layers, path geometry and line ends.

[Open the live slate](https://app.slatebox.com/canvas/3819089c20): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_a5kufpwn7kwy["Camera and navigation"]
    ga_3bvjqlmq67ew["Core editing tools<br>Tools, nodes, relationships and pan-zoom"]
    ga_4rsorzijl5wd("Coordinate readout<br>Coordinate display, lazily loaded")
    ga_aatphrqdojpl("Solid keep and mark<br>Solid keep and marking state")
    ga_baz4rrbnb3hl("Collaboration room links<br>Shared collaboration room links")
    ga_fsmhxyaedvoy("Artwork<br>Artwork drawing implementation")
    ga_gdfdgrf5b7qn("Slate lines and parts<br>Lines, parts and operations")
    ga_lfq4xxfqxlz7("Note<br>Note defaults and settling")
    ga_oeqelntranam["+4 more folders"]
    ga_owvx2vn3raf2("Own lines and steps<br>Own lines and steps")
    ga_revq4uflmqum("Paint<br>Paint handling, lazily loaded")
    ga_ua6r34sndydz("Path<br>Path geometry and effects")
    ga_xm6fuywl3atj("Line<br>Line tool, layers and ends")
  end
  ga_3bvjqlmq67ew -->|"uses"| ga_baz4rrbnb3hl
  ga_3bvjqlmq67ew <-->|"uses"| ga_lfq4xxfqxlz7
  ga_3bvjqlmq67ew -->|"uses"| ga_oeqelntranam
  ga_3bvjqlmq67ew -->|"uses"| ga_ua6r34sndydz
  ga_3bvjqlmq67ew -->|"uses"| ga_xm6fuywl3atj
  ga_fsmhxyaedvoy <-->|"uses"| ga_gdfdgrf5b7qn
  ga_gdfdgrf5b7qn <-->|"uses"| ga_3bvjqlmq67ew
  ga_gdfdgrf5b7qn -->|"uses"| ga_oeqelntranam
  ga_gdfdgrf5b7qn -->|"uses"| ga_ua6r34sndydz
  ga_gdfdgrf5b7qn -->|"uses"| ga_xm6fuywl3atj
  ga_owvx2vn3raf2 <-->|"uses"| ga_3bvjqlmq67ew
  ga_revq4uflmqum <-->|"uses"| ga_3bvjqlmq67ew
  ga_revq4uflmqum -->|"uses"| ga_gdfdgrf5b7qn
```

As of Slatebox/slateboxjs @ 064df04.

Camera and navigation: Implements ink and artwork drawing, shape registries, line layers, path geometry and line ends. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

4 smaller folders are shown together as one box.

Not drawn: more imports between these folders.

Icons from Noun Project (public domain): Cloud by Khulqi Rosyid, Package by zahrotul fuadah, Server by YOSHA.
