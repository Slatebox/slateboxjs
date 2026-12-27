<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Workshops and darkroom](../components/workshops-and-darkroom.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › [Workshops and darkroom](../components/workshops-and-darkroom.md) › Workshop boards modules

# Workshop boards: modules

Provides learning boards, hooks, models, axis handling, animation and quiz logic for workshop lessons.

[Open the live slate](https://app.slatebox.com/canvas/f70be4c5ed): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_kpq3pzfnnvpw["Workshop boards"]
    ga_6huqkfl5nj4i("General board logic<br>Animation, scheduling, tally, timing and…")
    ga_inb3qfxykjra("Axis<br>Axis scaling calculations")
    ga_tfhtdtv3ria3("Learn<br>Learning model, hooks, kinds and rules")
    ga_wccnhisyhkky("Quiz<br>Quiz and response handling")
  end
  ga_6huqkfl5nj4i -->|"uses"| ga_wccnhisyhkky
  ga_inb3qfxykjra <-->|"uses"| ga_tfhtdtv3ria3
  ga_inb3qfxykjra <-->|"uses"| ga_wccnhisyhkky
  ga_tfhtdtv3ria3 <-->|"uses"| ga_6huqkfl5nj4i
  ga_tfhtdtv3ria3 <-->|"uses"| ga_wccnhisyhkky
```

As of Slatebox/slateboxjs @ f8d19de.

Workshop boards: Provides learning boards, hooks, models, axis handling, animation and quiz logic for workshop lessons. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Icons from Noun Project (public domain): Server by YOSHA.
