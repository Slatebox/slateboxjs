<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Workshop areas](../components/workshop-areas.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › [Workshop areas](../components/workshop-areas.md) › Editing and controls modules

# Editing and controls: modules

Manages edits, behavior and saves, catalog names, lane headers, rule controls and studio appearance.

[Open the live slate](https://app.slatebox.com/canvas/510cf07091): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_friv2e5hzp7c["Editing and controls"]
    ga_debyswe6suyk("Learn rules<br>Rule bodies definitions and tallies")
    ga_dtlsh7xuctnp("Core editing controls<br>Edits catalog names headers and controls")
    ga_up7xaauwbumv("Behavior saves<br>Behavior definitions and saved states")
  end
  ga_dtlsh7xuctnp <-->|"uses"| ga_debyswe6suyk
  ga_up7xaauwbumv -->|"uses"| ga_debyswe6suyk
  ga_up7xaauwbumv <-->|"uses"| ga_dtlsh7xuctnp
```

As of Slatebox/slateboxjs @ e51b6aa.

Editing and controls: Manages edits, behavior and saves, catalog names, lane headers, rule controls and studio appearance. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Icons from Noun Project (public domain): Server by YOSHA.
