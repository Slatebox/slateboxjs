<!-- Kept by Slatebox (Living architecture) from the slates of "Slatebox Application". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Main Program Area](../components/main-program-area.md)

Path: [Slatebox Application](../README.md) › [Containers](../containers.md) › [Main Program Area](../components/main-program-area.md) › Workshop Boards modules

# Workshop Boards: modules

Contains the workshop example boards such as the listening room, moon gallery, native map and startup workshop boards.

[Open the live slate](https://app.slatebox.com/canvas/325eb829d6): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_ijnj6nuotuiw["Workshop Boards"]
    ga_3f4v2ck4xdp7("Nest<br>Nest workshop board logic")
    ga_4fbuxcx72adx("Native Map Surface<br>Native map surface implementation")
    ga_4xol6kzzacv5("Listening Room Board<br>Listening room board and audio")
    ga_6ofwuefortth("Behaviour<br>Behaviour definitions and saved states")
    ga_7yst3bdlnzst("Offline Handoff Board<br>Offline handoff workshop board")
    ga_dpbcevgtweub("Focus Darkroom Board<br>Focus darkroom board and model")
    ga_g23ntqcewz2a("Grid<br>Grid geometry and QR support")
    ga_hrntmojih66b("Startup Workshop Board<br>Main startup workshop board implementation")
    ga_hsgeuc3nx2dn("Board Infrastructure<br>Board drawing, chrome, layering, specs")
    ga_jivjpb75czq4("Moon Gallery Board<br>Moon gallery workshop board")
    ga_uxfon2k6mpya("Release Plan Board<br>Release planning workshop board")
  end
  ga_3f4v2ck4xdp7 <-->|"uses"| ga_hrntmojih66b
  ga_4fbuxcx72adx <-->|"uses"| ga_hrntmojih66b
  ga_g23ntqcewz2a <-->|"uses"| ga_hrntmojih66b
  ga_hrntmojih66b -->|"uses"| ga_4xol6kzzacv5
  ga_hrntmojih66b <-->|"uses"| ga_6ofwuefortth
  ga_hrntmojih66b -->|"uses"| ga_7yst3bdlnzst
  ga_hrntmojih66b -->|"uses"| ga_dpbcevgtweub
  ga_hrntmojih66b -->|"uses"| ga_jivjpb75czq4
  ga_hrntmojih66b -->|"uses"| ga_uxfon2k6mpya
  ga_hsgeuc3nx2dn -->|"uses"| ga_4fbuxcx72adx
  ga_hsgeuc3nx2dn <-->|"uses"| ga_hrntmojih66b
```
