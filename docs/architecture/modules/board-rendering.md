<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Workshop and darkroom tools](../components/workshop-and-darkroom-tools.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › [Workshop and darkroom tools](../components/workshop-and-darkroom-tools.md) › Board rendering modules

# Board rendering: modules

Hosts gallery, native map and release-plan boards, the package entry point and the focus darkroom.

[Open the live slate](https://app.slatebox.com/canvas/ed67f56601): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_rnvhdycuzmsr["Board rendering"]
    ga_2pyws6jzelrb("Native map board<br>Hosts native map surface")
    ga_423tr7ts5if4("Moon gallery board<br>Hosts moon gallery board")
    ga_dvohnptxath7("Release plan board<br>Hosts release plan board")
    ga_fr3c3ntmyknx("Learning rules and tally<br>Learning rule bodies and tally")
    ga_pbkweyd2dxvf("Shared board utilities<br>Entry point and shared helpers")
    ga_ut4ch4as5nk5("Focus darkroom board<br>Hosts focus darkroom board")
  end
  ga_2pyws6jzelrb -->|"uses"| ga_fr3c3ntmyknx
  ga_2pyws6jzelrb <-->|"uses"| ga_pbkweyd2dxvf
  ga_pbkweyd2dxvf -->|"uses"| ga_423tr7ts5if4
  ga_pbkweyd2dxvf -->|"uses"| ga_dvohnptxath7
  ga_pbkweyd2dxvf -->|"uses"| ga_ut4ch4as5nk5
```

As of Slatebox/slateboxjs @ 5e1b5cd.

Board rendering: Hosts gallery, native map and release-plan boards, the package entry point and the focus darkroom. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Icons from Noun Project (public domain): Server by YOSHA.
