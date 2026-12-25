<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Public interface](../components/public-interface.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › [Public interface](../components/public-interface.md) › Camera and navigation modules

# Camera and navigation: modules

Handles grouping, rotation knobs and transform helpers along with remaining core utilities.

[Open the live slate](https://app.slatebox.com/canvas/3819089c20): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_a5kufpwn7kwy["Camera and navigation"]
    ga_3b4xgeggid2h("Group rotation<br>Rotating grouped elements together")
    ga_3bvjqlmq67ew["Core editing tools<br>Nodes relationships selection and line tools"]
    ga_5tqc54yh3izg("Tool pill<br>Tool pill buttons interface")
    ga_baz4rrbnb3hl("Collab<br>Collaboration room links and sharing")
    ga_gdfdgrf5b7qn("Slate operations<br>Slate state and operations handling")
    ga_hkr4latzozbv("Zoom slider<br>Zoom slider control with lazy load")
    ga_lfq4xxfqxlz7("Note<br>Note defaults extras and settling")
    ga_owvx2vn3raf2("Own lines steps<br>Owned lines and steps definitions")
    ga_revq4uflmqum("Paint<br>Paint handling with lazy loading")
    ga_wrjhq7by4lu4("Resize rotate<br>Resize and rotate transforms")
    ga_zbjhmme2qcma("Tidy layout<br>Automatic layout tidying logic")
  end
  ga_3b4xgeggid2h -->|"uses"| ga_3bvjqlmq67ew
  ga_3bvjqlmq67ew -->|"uses"| ga_5tqc54yh3izg
  ga_3bvjqlmq67ew -->|"uses"| ga_baz4rrbnb3hl
  ga_3bvjqlmq67ew <-->|"uses"| ga_lfq4xxfqxlz7
  ga_gdfdgrf5b7qn <-->|"uses"| ga_3bvjqlmq67ew
  ga_lfq4xxfqxlz7 -->|"uses"| ga_gdfdgrf5b7qn
  ga_lfq4xxfqxlz7 -->|"uses"| ga_owvx2vn3raf2
  ga_owvx2vn3raf2 <-->|"uses"| ga_3bvjqlmq67ew
  ga_owvx2vn3raf2 -->|"uses"| ga_baz4rrbnb3hl
  ga_revq4uflmqum <-->|"uses"| ga_3bvjqlmq67ew
  ga_revq4uflmqum -->|"uses"| ga_gdfdgrf5b7qn
  ga_wrjhq7by4lu4 <-->|"uses"| ga_3bvjqlmq67ew
```

As of Slatebox/slateboxjs @ c0658f9.

Camera and navigation: Handles grouping, rotation knobs and transform helpers along with remaining core utilities. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Not drawn: more imports between these folders.

Icons from Noun Project (public domain): Cloud by Khulqi Rosyid, Server by YOSHA.
