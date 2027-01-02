<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Workshops and darkroom](../components/workshops-and-darkroom.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › [Workshops and darkroom](../components/workshops-and-darkroom.md) › Boards and darkroom modules

# Boards and darkroom: modules

Collects the main boards including moon gallery, native map, release plan, fit lanes and the darkroom.

[Open the live slate](https://app.slatebox.com/canvas/6b7e0d9b0d): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_dwjg5575brnl["Boards and darkroom"]
    ga_b3sq6y2b2di3("Moon gallery<br>Moon gallery board and data")
    ga_dorgy2zyhmcc("Native map<br>Native map surface view")
    ga_jedf6uqrmhht("Core workshop logic<br>Fit lanes, scheduling, tally, weighing rules")
    ga_vfneqjkibsko("Release plan<br>Release planning board and logic")
    ga_wpbhoykwqsdh("Learning rules<br>Learning rules and tally logic")
    ga_yaretjdz6a65("Darkroom<br>Focus darkroom board and model")
  end
  ga_dorgy2zyhmcc <-->|"uses"| ga_jedf6uqrmhht
  ga_dorgy2zyhmcc -->|"uses"| ga_wpbhoykwqsdh
  ga_jedf6uqrmhht -->|"uses"| ga_b3sq6y2b2di3
  ga_jedf6uqrmhht -->|"uses"| ga_vfneqjkibsko
  ga_jedf6uqrmhht -->|"uses"| ga_yaretjdz6a65
  ga_wpbhoykwqsdh -->|"uses"| ga_jedf6uqrmhht
```

As of Slatebox/slateboxjs @ 8c26f63.

Boards and darkroom: Collects the main boards including moon gallery, native map, release plan, fit lanes and the darkroom. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Icons from Noun Project (public domain): Server by YOSHA.
