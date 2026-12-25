<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Workshops and darkroom](../components/workshops-and-darkroom.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › [Workshops and darkroom](../components/workshops-and-darkroom.md) › Workshop boards modules

# Workshop boards: modules

Contains the gallery, map, offline-handoff, startup and release boards with their specs, entry point and mounting.

[Open the live slate](https://app.slatebox.com/canvas/f70be4c5ed): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_kpq3pzfnnvpw["Workshop boards"]
    ga_6huqkfl5nj4i("Workshop startup<br>Entry mounting and board support logic")
    ga_7pxlvu3i4nfg("Release<br>Release plan board and logic")
    ga_f5uylahp3lxh["Board<br>Board drawing and specifications"]
    ga_fq6mqny5ozpu("Offline handoff<br>Offline handoff board and logic")
    ga_rhwhl2jx6lgx("Native map<br>Native map surface implementation")
    ga_tfhtdtv3ria3("Learn<br>Learning rules and tally logic")
    ga_vjuiluet2te3("Moon gallery<br>Moon gallery board and logic")
  end
  ga_6huqkfl5nj4i <-->|"uses"| ga_7pxlvu3i4nfg
  ga_6huqkfl5nj4i -->|"uses"| ga_fq6mqny5ozpu
  ga_6huqkfl5nj4i <-->|"uses"| ga_rhwhl2jx6lgx
  ga_6huqkfl5nj4i -->|"uses"| ga_vjuiluet2te3
  ga_f5uylahp3lxh <-->|"uses / shows"| ga_6huqkfl5nj4i
  ga_f5uylahp3lxh -->|"uses"| ga_rhwhl2jx6lgx
  ga_rhwhl2jx6lgx -->|"uses"| ga_tfhtdtv3ria3
  ga_tfhtdtv3ria3 <-->|"uses"| ga_6huqkfl5nj4i
```

As of Slatebox/slateboxjs @ 9ea819b.

Workshop boards: Contains the gallery, map, offline-handoff, startup and release boards with their specs, entry point and mounting. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Icons from Noun Project (public domain): Server by YOSHA, website by Selot Lo.
