<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS engine". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Workshops and darkroom](../components/workshops-and-darkroom.md)

Path: [SlateboxJS engine](../README.md) › [Containers](../containers.md) › [Workshops and darkroom](../components/workshops-and-darkroom.md) › Board models and types modules

# Board models and types: modules

Defines board specs, core models, kinds, budgets, and pipelines used by the workshop boards.

[Open the live slate](https://app.slatebox.com/canvas/86713809bc): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_invk22zhgnsr["Board models and types"]
    ga_42lnc4z4mddr("Core board types<br>Board specs, models, budgets, pipelines")
    ga_fwbqxe7tjjxz("Quiz responses<br>Quiz and response definitions")
    ga_mf7e7tivcheo("Offline handoff<br>Offline handoff board definitions")
    ga_oyp42z4ksxz3("Learn rules<br>Learning rule bodies and tally")
  end
  ga_42lnc4z4mddr <-->|"uses"| ga_fwbqxe7tjjxz
  ga_42lnc4z4mddr -->|"uses"| ga_mf7e7tivcheo
  ga_oyp42z4ksxz3 <-->|"uses"| ga_42lnc4z4mddr
```

As of Slatebox/slateboxjs @ 71e9c4a.

Board models and types: Defines board specs, core models, kinds, budgets, and pipelines used by the workshop boards. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Icons from Noun Project (public domain): Server by YOSHA.
