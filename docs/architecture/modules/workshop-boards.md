<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Workshops area](../components/workshops-area.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › [Workshops area](../components/workshops-area.md) › Workshop boards modules

# Workshop boards: modules

Provides the learning boards, their hooks, axis and scale handling, layer animation, and underlying learning model.

[Open the live slate](https://app.slatebox.com/canvas/f70be4c5ed): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_kpq3pzfnnvpw["Workshop boards"]
    ga_6huqkfl5nj4i("Core<br>Boards, animation, scheduling and tallying…")
    ga_inb3qfxykjra("Axis<br>Axis and scale handling")
    ga_tfhtdtv3ria3("Learn<br>Learning boards, hooks, rules and model")
  end
  ga_6huqkfl5nj4i <-->|"uses"| ga_inb3qfxykjra
  ga_inb3qfxykjra <-->|"uses"| ga_tfhtdtv3ria3
  ga_tfhtdtv3ria3 <-->|"uses"| ga_6huqkfl5nj4i
```

As of Slatebox/slateboxjs @ 8aba174.

Workshop boards: Provides the learning boards, their hooks, axis and scale handling, layer animation, and underlying learning model. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Icons from Noun Project (public domain): Server by YOSHA.
