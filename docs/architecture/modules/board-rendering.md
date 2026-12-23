<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Workshops and darkroom](../components/workshops-and-darkroom.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › [Workshops and darkroom](../components/workshops-and-darkroom.md) › Board rendering modules

# Board rendering: modules

Renders board appearance, chrome, layers, drawing, axes, animation and grids.

[Open the live slate](https://app.slatebox.com/canvas/ed67f56601): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_rnvhdycuzmsr["Board rendering"]
    ga_6xnfbjtsoqvz("Axis<br>Axis scales and rendering")
    ga_fr3c3ntmyknx("Learning rules<br>Learning rules and tally logic")
    ga_luuezqohc7zl("Board Chrome drawing<br>Chrome, drawing and layer rendering")
    ga_pbkweyd2dxvf("Workshop core<br>Appearance, animation, scheduling and tally")
    ga_yhajbsd4zy73("Grid<br>Grid geometry and QR rendering")
  end
  ga_6xnfbjtsoqvz -->|"uses"| ga_fr3c3ntmyknx
  ga_pbkweyd2dxvf <-->|"uses"| ga_6xnfbjtsoqvz
  ga_pbkweyd2dxvf <-->|"uses"| ga_fr3c3ntmyknx
  ga_pbkweyd2dxvf <-->|"uses"| ga_luuezqohc7zl
```

As of Slatebox/slateboxjs @ 1792332.

Board rendering: Renders board appearance, chrome, layers, drawing, axes, animation and grids. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Icons from Noun Project (public domain): Server by YOSHA.
