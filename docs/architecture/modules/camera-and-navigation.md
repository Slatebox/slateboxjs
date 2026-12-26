<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Main interface](../components/main-interface.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › [Main interface](../components/main-interface.md) › Camera and navigation modules

# Camera and navigation: modules

Handles editing interaction, camera and layout, tools such as ink and connectors, and supporting resources like fonts and images.

[Open the live slate](https://app.slatebox.com/canvas/3819089c20): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_a5kufpwn7kwy["Camera and navigation"]
    ga_3bvjqlmq67ew("Editor core<br>Central editor, camera and layout")
    ga_4ptzldazkisa["Font loading<br>Loads font files from Google Workspace"]
    ga_4rsorzijl5wd("Coordinate readout<br>Shows pointer coordinates during editing")
    ga_5tqc54yh3izg("Tool pill<br>Pill-shaped tool selection buttons")
    ga_aatphrqdojpl("Solid marking<br>Keeps and marks solid elements")
    ga_gdfdgrf5b7qn["Slate integration<br>Slate document operations and parts"]
    ga_lfq4xxfqxlz7("Note handling<br>Defaults and settling for notes")
    ga_oeqelntranam["+2 more folders"]
    ga_owvx2vn3raf2("Own lines steps<br>Tracks own lines and steps")
    ga_revq4uflmqum("Paint tool<br>Ink painting with lazy loading")
    ga_xm6fuywl3atj("Line tool<br>Creates lines and sets end #115;tyles")
    ga_zbjhmme2qcma("Tidy layout<br>Automatically tidies and arranges layout")
  end
  ga_3bvjqlmq67ew -->|"uses"| ga_4ptzldazkisa
  ga_3bvjqlmq67ew -->|"uses"| ga_5tqc54yh3izg
  ga_3bvjqlmq67ew -->|"uses"| ga_aatphrqdojpl
  ga_3bvjqlmq67ew <-->|"uses"| ga_lfq4xxfqxlz7
  ga_3bvjqlmq67ew -->|"uses"| ga_oeqelntranam
  ga_3bvjqlmq67ew -->|"uses"| ga_xm6fuywl3atj
  ga_3bvjqlmq67ew -->|"uses"| ga_zbjhmme2qcma
  ga_gdfdgrf5b7qn <-->|"uses"| ga_3bvjqlmq67ew
  ga_gdfdgrf5b7qn -->|"uses"| ga_oeqelntranam
  ga_gdfdgrf5b7qn -->|"uses"| ga_xm6fuywl3atj
  ga_lfq4xxfqxlz7 -->|"uses"| ga_4ptzldazkisa
  ga_owvx2vn3raf2 <-->|"uses"| ga_3bvjqlmq67ew
  ga_revq4uflmqum <-->|"uses"| ga_3bvjqlmq67ew
  ga_revq4uflmqum -->|"uses"| ga_gdfdgrf5b7qn
```

As of Slatebox/slateboxjs @ 8aba174.

Camera and navigation: Handles editing interaction, camera and layout, tools such as ink and connectors, and supporting resources like fonts and images. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

2 smaller folders are shown together as one box.

Not drawn: more imports between these folders.

Icons from Noun Project (public domain): Cloud by Khulqi Rosyid, Package by zahrotul fuadah, Server by YOSHA.
