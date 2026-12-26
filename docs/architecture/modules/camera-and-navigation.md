<!-- Kept by Slatebox (Living architecture) from the slates of "Team whiteboard engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Main entry point](../components/main-entry-point.md)

Path: [Team whiteboard engine](../README.md) › [Containers](../containers.md) › [Main entry point](../components/main-entry-point.md) › Camera and navigation modules

# Camera and navigation: modules

Provides editor interactions, connectors, drag policy, multi-selection and resize and rotate controls.

[Open the live slate](https://app.slatebox.com/canvas/3819089c20): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_a5kufpwn7kwy["Camera and navigation"]
    ga_3b4xgeggid2h("Group rotation<br>Rotating grouped elements")
    ga_3bvjqlmq67ew["Editor core<br>Editor, connectors, drag, selection tools"]
    ga_4rsorzijl5wd("Coordinate readout<br>Showing position coordinates")
    ga_aatphrqdojpl("Solid marking<br>Marking and keeping solids")
    ga_baz4rrbnb3hl("Collaboration rooms<br>Shared collaboration room links")
    ga_gdfdgrf5b7qn("Slate operations<br>Slate editing operations and parts")
    ga_lfq4xxfqxlz7("Note defaults<br>Default notes and settling")
    ga_oeqelntranam["+3 more folders"]
    ga_owvx2vn3raf2("Own lines<br>Owned lines and steps")
    ga_revq4uflmqum("Paint<br>Paint operations")
    ga_wrjhq7by4lu4("Resize rotate<br>Resize and rotate controls")
    ga_zbjhmme2qcma("Tidy layout<br>Automatic layout tidying")
  end
  ga_3b4xgeggid2h -->|"uses"| ga_3bvjqlmq67ew
  ga_3bvjqlmq67ew -->|"uses"| ga_aatphrqdojpl
  ga_3bvjqlmq67ew -->|"uses"| ga_baz4rrbnb3hl
  ga_3bvjqlmq67ew <-->|"uses"| ga_lfq4xxfqxlz7
  ga_3bvjqlmq67ew -->|"uses"| ga_oeqelntranam
  ga_4rsorzijl5wd -->|"uses"| ga_3bvjqlmq67ew
  ga_gdfdgrf5b7qn <-->|"uses"| ga_3bvjqlmq67ew
  ga_gdfdgrf5b7qn -->|"uses"| ga_oeqelntranam
  ga_owvx2vn3raf2 <-->|"uses"| ga_3bvjqlmq67ew
  ga_revq4uflmqum <-->|"uses"| ga_3bvjqlmq67ew
  ga_revq4uflmqum -->|"uses"| ga_gdfdgrf5b7qn
  ga_wrjhq7by4lu4 <-->|"uses"| ga_3bvjqlmq67ew
```

As of Slatebox/slateboxjs @ fa01a13.

Camera and navigation: Provides editor interactions, connectors, drag policy, multi-selection and resize and rotate controls. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

3 smaller folders are shown together as one box.

Not drawn: more imports between these folders.

Icons from Noun Project (public domain): Cloud by Khulqi Rosyid, Package by zahrotul fuadah, Server by YOSHA.
