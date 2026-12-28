<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Workshops and darkroom](../components/workshops-and-darkroom.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › [Workshops and darkroom](../components/workshops-and-darkroom.md) › Fit lanes modules

# Fit lanes: modules

Renders gallery, map, release and darkroom board surfaces, fits content into lanes and provides the workshop entry point.

[Open the live slate](https://app.slatebox.com/canvas/b5a4701e6f): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_xxtmpi5j3uqr["Fit lanes"]
    ga_2rphwrgypisf("Release plan<br>Renders release plan surface")
    ga_kn6mlhi2uvbe("Learning rules and tally<br>Learning rules and tally logic")
    ga_sjnyvawxpcax("Native map surface<br>Renders native map surface")
    ga_vqlh7cn576q3("Darkroom board<br>Renders darkroom board surface")
    ga_xdck5aaix5xm("Workshop lane fitting<br>Fits content into lanes")
    ga_xj7j2zfm3ca3("Moon gallery<br>Renders moon gallery board")
  end
  ga_kn6mlhi2uvbe -->|"uses"| ga_xdck5aaix5xm
  ga_sjnyvawxpcax -->|"uses"| ga_kn6mlhi2uvbe
  ga_sjnyvawxpcax <-->|"uses"| ga_xdck5aaix5xm
  ga_xdck5aaix5xm -->|"uses"| ga_2rphwrgypisf
  ga_xdck5aaix5xm -->|"uses"| ga_vqlh7cn576q3
  ga_xdck5aaix5xm -->|"uses"| ga_xj7j2zfm3ca3
```

As of Slatebox/slateboxjs @ 3c1b1b1.

Fit lanes: Renders gallery, map, release and darkroom board surfaces, fits content into lanes and provides the workshop entry point. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Icons from Noun Project (public domain): Server by YOSHA.
