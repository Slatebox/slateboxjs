<!-- Kept by Slatebox (Living architecture) from the slates of "Slatebox Software System". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Main Code Area](../components/main-code-area.md)

Path: [Slatebox Software System](../README.md) › [Containers](../containers.md) › [Main Code Area](../components/main-code-area.md) › Workshop Boards modules

# Workshop Boards: modules

Contains interactive workshop board scenes such as the listening room, moon gallery and startup workshop.

[Open the live slate](https://app.slatebox.com/canvas/325eb829d6): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_ijnj6nuotuiw["Workshop Boards"]
    ga_3f4v2ck4xdp7("Nest<br>Nest and nest plus modules")
    ga_4fbuxcx72adx("Native Map Surface<br>Native map surface rendering")
    ga_4xol6kzzacv5("Listening Room Board<br>Listening room board and audio")
    ga_5dnygudlkhcx("Learning Board Rules<br>Learning boards rules tally and hooks")
    ga_6ofwuefortth("Board Behaviour Saves<br>Board behaviour and save handling")
    ga_cl7dypvrv6kv("Axis Scale<br>Axis values and scaling")
    ga_dpbcevgtweub("Focus Darkroom Board<br>Focus darkroom board and model")
    ga_g23ntqcewz2a("Board Grid Geometry<br>Grid geometry and QR layout")
    ga_hrntmojih66b("Startup Workshop Board<br>Startup workshop board and shared utilities")
    ga_hsgeuc3nx2dn("Board Drawing Layers<br>Board chrome drawing layers and specs")
    ga_jivjpb75czq4("Moon Gallery Board<br>Moon gallery board scene")
    ga_uvtnotu3t5xn["+3 more folders"]
  end
  ga_3f4v2ck4xdp7 <-->|"uses"| ga_hrntmojih66b
  ga_4fbuxcx72adx <-->|"uses"| ga_hrntmojih66b
  ga_5dnygudlkhcx <-->|"uses"| ga_hrntmojih66b
  ga_5dnygudlkhcx -->|"uses"| ga_uvtnotu3t5xn
  ga_6ofwuefortth -->|"uses"| ga_5dnygudlkhcx
  ga_cl7dypvrv6kv -->|"uses"| ga_5dnygudlkhcx
  ga_cl7dypvrv6kv -->|"uses"| ga_hrntmojih66b
  ga_g23ntqcewz2a <-->|"uses"| ga_hrntmojih66b
  ga_hrntmojih66b <-->|"uses"| ga_6ofwuefortth
  ga_hrntmojih66b <-->|"uses"| ga_uvtnotu3t5xn
  ga_hsgeuc3nx2dn <-->|"uses"| ga_hrntmojih66b
```
