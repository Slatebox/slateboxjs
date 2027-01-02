<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Public API](../components/public-api.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › [Public API](../components/public-api.md) › Camera and navigation modules

# Camera and navigation: modules

Implements multi-selection, resizing and rotation handles, alignment guides, turning controls and pointer handling for manipulating objects.

[Open the live slate](https://app.slatebox.com/canvas/3819089c20): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_a5kufpwn7kwy["Camera and navigation"]
    ga_3b4xgeggid2h("Group rotation<br>Group rotate and link handling")
    ga_3bvjqlmq67ew["Core manipulation<br>Multi-selection pan zoom node handling"]
    ga_4rsorzijl5wd("Coordinate readout<br>Shows pointer coordinate readout")
    ga_5tqc54yh3izg("Tool pill<br>Tool pill button controls")
    ga_aatphrqdojpl("Solid marking<br>Keep and mark solid objects")
    ga_gdfdgrf5b7qn("Slate operations<br>Slate parts and operation handling")
    ga_hkr4latzozbv("Zoom slider<br>Zoom slider control handling")
    ga_lfq4xxfqxlz7("Note handling<br>Note defaults extras and settling")
    ga_revq4uflmqum("Paint handling<br>Paint lazy loading handling")
    ga_wmasfsunc4vi["View culling<br>Cull offscreen view rendering"]
    ga_wrjhq7by4lu4("Resize rotate<br>Resize and rotate handles")
    ga_zbjhmme2qcma("Tidy layout<br>Automatic tidy layout arrangement")
  end
  ga_3b4xgeggid2h -->|"uses"| ga_3bvjqlmq67ew
  ga_3bvjqlmq67ew -->|"uses"| ga_5tqc54yh3izg
  ga_3bvjqlmq67ew -->|"uses"| ga_aatphrqdojpl
  ga_3bvjqlmq67ew -->|"shows"| ga_wmasfsunc4vi
  ga_4rsorzijl5wd -->|"uses"| ga_3bvjqlmq67ew
  ga_gdfdgrf5b7qn <-->|"uses"| ga_3bvjqlmq67ew
  ga_gdfdgrf5b7qn -->|"uses"| ga_4rsorzijl5wd
  ga_lfq4xxfqxlz7 -->|"uses"| ga_gdfdgrf5b7qn
  ga_revq4uflmqum <-->|"uses"| ga_3bvjqlmq67ew
  ga_revq4uflmqum -->|"uses"| ga_gdfdgrf5b7qn
  ga_wrjhq7by4lu4 <-->|"uses"| ga_3bvjqlmq67ew
```

As of Slatebox/slateboxjs @ 8c26f63.

Camera and navigation: Implements multi-selection, resizing and rotation handles, alignment guides, turning controls and pointer handling for manipulating objects. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Not drawn: more imports between these folders.

Icons from Noun Project (public domain): Cloud by Khulqi Rosyid, Server by YOSHA, website by Selot Lo.
