<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Workshops and darkroom](../components/workshops-and-darkroom.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › [Workshops and darkroom](../components/workshops-and-darkroom.md) › Fit lanes modules

# Fit lanes: modules

Contains the fit lanes logic and gallery, map, release and darkroom boards behind the workshops index.

[Open the live slate](https://app.slatebox.com/canvas/b5a4701e6f): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_xxtmpi5j3uqr["Fit lanes"]
    ga_2rphwrgypisf("Release plan<br>Release plan board rendering")
    ga_kn6mlhi2uvbe("Learn<br>Learning rules and tally logic")
    ga_sjnyvawxpcax("Native map<br>Native map surface rendering")
    ga_vqlh7cn576q3("Darkroom<br>Darkroom focus board view")
    ga_xdck5aaix5xm("Fit lanes core<br>Shared fit lanes layout and helpers")
    ga_xj7j2zfm3ca3("Moon gallery<br>Moon gallery board rendering")
  end
  ga_kn6mlhi2uvbe -->|"uses"| ga_xdck5aaix5xm
  ga_sjnyvawxpcax -->|"uses"| ga_kn6mlhi2uvbe
  ga_sjnyvawxpcax <-->|"uses"| ga_xdck5aaix5xm
  ga_xdck5aaix5xm -->|"uses"| ga_2rphwrgypisf
  ga_xdck5aaix5xm -->|"uses"| ga_vqlh7cn576q3
  ga_xdck5aaix5xm -->|"uses"| ga_xj7j2zfm3ca3
```

As of Slatebox/slateboxjs @ 4445e94.

Fit lanes: Contains the fit lanes logic and gallery, map, release and darkroom boards behind the workshops index. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Icons from Noun Project (public domain): Server by YOSHA.
