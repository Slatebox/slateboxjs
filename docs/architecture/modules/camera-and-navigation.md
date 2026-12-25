<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Public API](../components/public-api.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › [Public API](../components/public-api.md) › Camera and navigation modules

# Camera and navigation: modules

Handles resizing, rotating, alignment guides, rotation knobs, group rotation, and multi-selection.

[Open the live slate](https://app.slatebox.com/canvas/3819089c20): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_a5kufpwn7kwy["Camera and navigation"]
    ga_3b4xgeggid2h("Group rotation<br>Handles multi-object group rotation")
    ga_3bvjqlmq67ew["Core camera controls<br>Pan zoom keyboard and selection core"]
    ga_4rsorzijl5wd("Coordinate readout<br>Shows coordinate readout display")
    ga_aatphrqdojpl("Solid keep mark<br>Keeps and marks solids")
    ga_baz4rrbnb3hl("Collaboration room links<br>Shared collaboration room link handling")
    ga_gdfdgrf5b7qn("Slate surface<br>Manages slate parts and operations")
    ga_lfq4xxfqxlz7("Note defaults<br>Note defaults and settling logic")
    ga_oeqelntranam["+3 more folders"]
    ga_owvx2vn3raf2("Own lines steps<br>Tracks own lines and steps")
    ga_revq4uflmqum("Paint surface<br>Lazy paint surface handling")
    ga_wrjhq7by4lu4("Resize rotate controls<br>Handles resizing and rotating controls")
    ga_zbjhmme2qcma("Tidy layout<br>Arranges tidy layout view")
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

As of Slatebox/slateboxjs @ 9ea819b.

Camera and navigation: Handles resizing, rotating, alignment guides, rotation knobs, group rotation, and multi-selection. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

3 smaller folders are shown together as one box.

Not drawn: more imports between these folders.

Icons from Noun Project (public domain): Cloud by Khulqi Rosyid, Package by zahrotul fuadah, Server by YOSHA.
