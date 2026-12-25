<!-- Kept by Slatebox (Living architecture) from the slates of "Slatebox canvas engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Public interface](../components/public-interface.md)

Path: [Slatebox canvas engine](../README.md) › [Containers](../containers.md) › [Public interface](../components/public-interface.md) › Camera and navigation modules

# Camera and navigation: modules

Provides core editor nodes, connectors, image and link handling, media notes and drag behavior.

[Open the live slate](https://app.slatebox.com/canvas/3819089c20): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_a5kufpwn7kwy["Camera and navigation"]
    ga_3bvjqlmq67ew("Core editor<br>Nodes, connectors, images, links, notes")
    ga_4rsorzijl5wd("Coordinate readout<br>Displays pointer coordinates readout")
    ga_5tqc54yh3izg("Tool pill buttons<br>Tool pill button interface")
    ga_baz4rrbnb3hl("Collab room links<br>Collaborative room link handling")
    ga_gdfdgrf5b7qn("Slate<br>Slate integration and operations")
    ga_hkr4latzozbv("Zoom slider<br>Zoom slider control")
    ga_owvx2vn3raf2("Own lines steps<br>Lines and steps definitions")
    ga_wmasfsunc4vi["View culling<br>View culling handling logic"]
    ga_wrjhq7by4lu4("Resize rotate<br>Element resizing and rotation")
  end
  ga_3bvjqlmq67ew -->|"uses"| ga_5tqc54yh3izg
  ga_3bvjqlmq67ew -->|"uses"| ga_baz4rrbnb3hl
  ga_3bvjqlmq67ew -->|"shows"| ga_wmasfsunc4vi
  ga_4rsorzijl5wd -->|"uses"| ga_3bvjqlmq67ew
  ga_gdfdgrf5b7qn <-->|"uses"| ga_3bvjqlmq67ew
  ga_gdfdgrf5b7qn -->|"uses"| ga_4rsorzijl5wd
  ga_gdfdgrf5b7qn -->|"uses"| ga_baz4rrbnb3hl
  ga_gdfdgrf5b7qn -->|"uses"| ga_hkr4latzozbv
  ga_gdfdgrf5b7qn -->|"shows"| ga_wmasfsunc4vi
  ga_owvx2vn3raf2 <-->|"uses"| ga_3bvjqlmq67ew
  ga_owvx2vn3raf2 -->|"uses"| ga_baz4rrbnb3hl
  ga_wrjhq7by4lu4 <-->|"uses"| ga_3bvjqlmq67ew
```

As of Slatebox/slateboxjs @ c30b983.

Camera and navigation: Provides core editor nodes, connectors, image and link handling, media notes and drag behavior. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Icons from Noun Project (public domain): Server by YOSHA, website by Selot Lo.
