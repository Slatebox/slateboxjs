<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Main public parts](../components/main-public-parts.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › [Main public parts](../components/main-public-parts.md) › Camera and navigation modules

# Camera and navigation: modules

Handles the editor core, node connectors, drag policy, font loading, images and line ends.

[Open the live slate](https://app.slatebox.com/canvas/3819089c20): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_a5kufpwn7kwy["Camera and navigation"]
    ga_3bvjqlmq67ew("Core<br>Editor, connectors, dragging, images")
    ga_4ptzldazkisa["Font<br>Font files from Google Workspace"]
    ga_4rsorzijl5wd("Coordinate readout<br>Coordinate display readout")
    ga_aatphrqdojpl("Solid<br>Solid keep and mark")
    ga_baz4rrbnb3hl("Collab<br>Shared collaboration room links")
    ga_gdfdgrf5b7qn("Slate<br>Slate editor operations and parts")
    ga_lfq4xxfqxlz7("Note<br>Note defaults and settling")
    ga_oeqelntranam["+3 more folders"]
    ga_owvx2vn3raf2("Own lines steps<br>Own lines and steps")
    ga_revq4uflmqum("Paint<br>Paint surface, lazy loading")
    ga_xm6fuywl3atj("Line ends tools<br>Line ends and line tool")
    ga_zbjhmme2qcma("Tidy layout<br>Tidy layout lazy loading")
  end
  ga_3bvjqlmq67ew -->|"uses"| ga_4ptzldazkisa
  ga_3bvjqlmq67ew -->|"uses"| ga_aatphrqdojpl
  ga_3bvjqlmq67ew -->|"uses"| ga_baz4rrbnb3hl
  ga_3bvjqlmq67ew <-->|"uses"| ga_lfq4xxfqxlz7
  ga_3bvjqlmq67ew -->|"uses"| ga_oeqelntranam
  ga_3bvjqlmq67ew -->|"uses"| ga_xm6fuywl3atj
  ga_4rsorzijl5wd -->|"uses"| ga_3bvjqlmq67ew
  ga_gdfdgrf5b7qn <-->|"uses"| ga_3bvjqlmq67ew
  ga_gdfdgrf5b7qn -->|"uses"| ga_oeqelntranam
  ga_gdfdgrf5b7qn -->|"uses"| ga_xm6fuywl3atj
  ga_lfq4xxfqxlz7 -->|"uses"| ga_4ptzldazkisa
  ga_owvx2vn3raf2 <-->|"uses"| ga_3bvjqlmq67ew
  ga_revq4uflmqum <-->|"uses"| ga_3bvjqlmq67ew
  ga_revq4uflmqum -->|"uses"| ga_gdfdgrf5b7qn
```

As of Slatebox/slateboxjs @ 4445e94.

Camera and navigation: Handles the editor core, node connectors, drag policy, font loading, images and line ends. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

3 smaller folders are shown together as one box.

Not drawn: more imports between these folders.

Icons from Noun Project (public domain): Cloud by Khulqi Rosyid, Package by zahrotul fuadah, Server by YOSHA.
