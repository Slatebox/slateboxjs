<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Public interface](../components/public-interface.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › [Public interface](../components/public-interface.md) › Export media and fonts modules

# Export media and fonts: modules

Exports slates and faces, loads fonts and images, and handles media input, notes and packages.

[Open the live slate](https://app.slatebox.com/canvas/600d95e7f0): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_2fel2i3wqiow["Export media and fonts"]
    ga_ajua3kluz5g7["Media<br>Handles media input and notes"]
    ga_cs7wfraeciki("Export<br>Exports slates faces and fonts")
    ga_k45efkmntrbt["View culling<br>Cull views for rendering performance"]
    ga_zojyipaxf7in("Fonts images packages<br>Loads fonts images and slate packages")
  end
  ga_cs7wfraeciki -->|"shows"| ga_k45efkmntrbt
  ga_cs7wfraeciki -->|"uses"| ga_zojyipaxf7in
```

As of Slatebox/slateboxjs @ c0658f9.

Export media and fonts: Exports slates and faces, loads fonts and images, and handles media input, notes and packages. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Icons from Noun Project (public domain): Server by YOSHA, bucket by OCHA Visual, website by Selot Lo.
