<!-- Kept by Slatebox (Living architecture) from the slates of "Whiteboard drawing engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Public interface](../components/public-interface.md)

Path: [Whiteboard drawing engine](../README.md) › [Containers](../containers.md) › [Public interface](../components/public-interface.md) › Camera and navigation modules

# Camera and navigation: modules

Handles the editor with its connectors, drag policy, images, links and media notes.

[Open the live slate](https://app.slatebox.com/canvas/3819089c20): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_a5kufpwn7kwy["Camera and navigation"]
    ga_3bvjqlmq67ew("Editor core<br>Editor connectors, layout, images and links")
    ga_5tqc54yh3izg("Tool pill<br>Floating toolbar pill controls")
    ga_gdfdgrf5b7qn("Slate editor<br>Document operations and delta handling")
    ga_hkr4latzozbv("Zoom slider<br>Slider for zoom control")
    ga_lfq4xxfqxlz7("Note extras<br>Additional note features and settling")
    ga_revq4uflmqum("Paint<br>Canvas paint rendering")
    ga_wrjhq7by4lu4("Resize rotate<br>Resize and rotate handling")
  end
  ga_3bvjqlmq67ew -->|"uses"| ga_5tqc54yh3izg
  ga_gdfdgrf5b7qn <-->|"uses"| ga_3bvjqlmq67ew
  ga_gdfdgrf5b7qn -->|"uses"| ga_hkr4latzozbv
  ga_lfq4xxfqxlz7 <-->|"uses"| ga_3bvjqlmq67ew
  ga_lfq4xxfqxlz7 -->|"uses"| ga_gdfdgrf5b7qn
  ga_revq4uflmqum <-->|"uses"| ga_3bvjqlmq67ew
  ga_revq4uflmqum <-->|"uses"| ga_gdfdgrf5b7qn
  ga_wrjhq7by4lu4 <-->|"uses"| ga_3bvjqlmq67ew
```

As of Slatebox/slateboxjs @ 893ddd9.

Camera and navigation: Handles the editor with its connectors, drag policy, images, links and media notes. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Icons from Noun Project (public domain): Server by YOSHA.
