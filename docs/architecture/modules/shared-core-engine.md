<!-- Kept by Slatebox (Living architecture) from the slates of "Slatebox Application". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Main Program Area](../components/main-program-area.md)

Path: [Slatebox Application](../README.md) › [Containers](../containers.md) › [Main Program Area](../components/main-program-area.md) › Shared Core Engine modules

# Shared Core Engine: modules

Holds the shared core logic used across the package, including agent presence, camera, animations and card styling.

[Open the live slate](https://app.slatebox.com/canvas/8f0fc1b46f): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_ymyxors7oct5["Shared Core Engine"]
    ga_4wp4iyhaaifs("Slate Operations<br>Slate document operations and parts")
    ga_aibw2qqofguy["Media Input Notes<br>Media input and note handling"]
    ga_lexv46cue6sn("Line Drawing Tools<br>Line ends, tool, and layer handling")
    ga_pdgnck2vp2m7["Agent Presence<br>Agent presence and suggestions handling"]
    ga_x3ibare6msfb["Shared Core Features<br>Camera, animations, card styling…"]
  end
  ga_4wp4iyhaaifs -->|"reads and writes"| ga_aibw2qqofguy
  ga_4wp4iyhaaifs -->|"uses"| ga_lexv46cue6sn
  ga_4wp4iyhaaifs <-->|"uses"| ga_x3ibare6msfb
  ga_x3ibare6msfb <-->|"reads and writes / uses"| ga_aibw2qqofguy
  ga_x3ibare6msfb -->|"uses"| ga_lexv46cue6sn
```
