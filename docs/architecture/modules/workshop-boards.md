<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Workshops and darkroom code](../components/workshops-and-darkroom-code.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › [Workshops and darkroom code](../components/workshops-and-darkroom-code.md) › Workshop boards modules

# Workshop boards: modules

Contains moon gallery, native map and release plan boards plus the darkroom with fit lanes and entry.

[Open the live slate](https://app.slatebox.com/canvas/f70be4c5ed): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_kpq3pzfnnvpw["Workshop boards"]
    ga_6huqkfl5nj4i("Workshop core<br>Shared scheduling tally and weighing logic")
    ga_6tqzozu2p54f("Darkroom<br>Darkroom board and its model")
    ga_7pxlvu3i4nfg("Release plan<br>Release plan board and data")
    ga_rhwhl2jx6lgx("Native map<br>Native map surface board")
    ga_tfhtdtv3ria3("Learning rules<br>Learning rules bodies and tally")
    ga_vjuiluet2te3("Moon gallery<br>Moon gallery board and data")
  end
  ga_6huqkfl5nj4i -->|"uses"| ga_6tqzozu2p54f
  ga_6huqkfl5nj4i <-->|"uses"| ga_7pxlvu3i4nfg
  ga_6huqkfl5nj4i -->|"uses"| ga_vjuiluet2te3
  ga_rhwhl2jx6lgx -->|"uses"| ga_tfhtdtv3ria3
  ga_tfhtdtv3ria3 <-->|"uses"| ga_6huqkfl5nj4i
```

As of Slatebox/slateboxjs @ 44b3873.

Workshop boards: Contains moon gallery, native map and release plan boards plus the darkroom with fit lanes and entry. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Icons from Noun Project (public domain): Server by YOSHA.
