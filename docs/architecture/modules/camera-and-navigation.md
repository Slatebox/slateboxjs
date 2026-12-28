<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Public interface](../components/public-interface.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › [Public interface](../components/public-interface.md) › Camera and navigation modules

# Camera and navigation: modules

Defines editing nodes, connectors, fonts, images and line ends used by shapes on the slate.

[Open the live slate](https://app.slatebox.com/canvas/3819089c20): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_a5kufpwn7kwy["Camera and navigation"]
    ga_3bvjqlmq67ew["Editing nodes connectors<br>Editor nodes connectors images keyboard…"]
    ga_4ptzldazkisa["Font loading<br>Loads fonts via Google Workspace"]
    ga_4rsorzijl5wd("Coordinate readout<br>Displays pointer coordinates readout")
    ga_5tqc54yh3izg("Tool pill buttons<br>Buttons for tool pill")
    ga_aatphrqdojpl("Solid marking keeping<br>Keeping and marking solid shapes")
    ga_gdfdgrf5b7qn("Slate parts operations<br>Slate operations and component parts")
    ga_hkr4latzozbv("Zoom slider<br>Controls zoom via slider")
    ga_lfq4xxfqxlz7("Note handling<br>Note defaults extras and settling")
    ga_revq4uflmqum("Paint handling<br>Paint logic loaded lazily")
    ga_wmasfsunc4vi["View culling handle<br>Handles culling outside viewport"]
    ga_xm6fuywl3atj("Line ends tool<br>Line ends and drawing tool")
    ga_zbjhmme2qcma("Tidy layout<br>Tidies layout lazily loaded")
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

As of Slatebox/slateboxjs @ e51b6aa.

Camera and navigation: Defines editing nodes, connectors, fonts, images and line ends used by shapes on the slate. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Not drawn: more imports between these folders.

Icons from Noun Project (public domain): Cloud by Khulqi Rosyid, Server by YOSHA, website by Selot Lo.
