<!-- Kept by Slatebox (Living architecture) from the slates of "Slatebox Software System". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Main Code Area](../components/main-code-area.md)

Path: [Slatebox Software System](../README.md) › [Containers](../containers.md) › [Main Code Area](../components/main-code-area.md) › Shared Core Engine modules

# Shared Core Engine: modules

Holds the main canvas logic for agent presence and suggestions, animations, artwork and scene overview.

[Open the live slate](https://app.slatebox.com/canvas/8f0fc1b46f): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_ymyxors7oct5["Shared Core Engine"]
    ga_2u7w52ixjui5("Artwork<br>Artwork drawing canvas logic")
    ga_4wp4iyhaaifs("Slate<br>Slate model operations and parts")
    ga_5lrgh63mxinn("Path<br>Path geometry and effects")
    ga_6wrfi5boxocs("Paint<br>Paint canvas rendering")
    ga_aibw2qqofguy["Media<br>Media input and notes"]
    ga_eqft25pfn5ra("Zoom Slider<br>Zoom slider interface logic")
    ga_i7ic2im3catt("Export<br>Export modes and fonts handling")
    ga_jozncxzu4mdv("Note Defaults Extras<br>Note defaults and extras")
    ga_lexv46cue6sn("Line Tooling<br>Line ends tool and layer")
    ga_pdgnck2vp2m7["Agent Presence Suggestions<br>Agent presence and suggestion handling"]
    ga_x3ibare6msfb["Canvas Scene Core<br>Animations camera collab comments and menus"]
  end
  ga_2u7w52ixjui5 <-->|"uses"| ga_4wp4iyhaaifs
  ga_4wp4iyhaaifs -->|"reads and writes"| ga_aibw2qqofguy
  ga_4wp4iyhaaifs -->|"uses"| ga_i7ic2im3catt
  ga_4wp4iyhaaifs -->|"uses"| ga_lexv46cue6sn
  ga_4wp4iyhaaifs <-->|"uses"| ga_x3ibare6msfb
  ga_6wrfi5boxocs -->|"uses"| ga_4wp4iyhaaifs
  ga_jozncxzu4mdv -->|"uses"| ga_4wp4iyhaaifs
  ga_x3ibare6msfb -->|"uses"| ga_5lrgh63mxinn
  ga_x3ibare6msfb <-->|"uses"| ga_6wrfi5boxocs
  ga_x3ibare6msfb <-->|"reads and writes / uses"| ga_aibw2qqofguy
  ga_x3ibare6msfb <-->|"uses"| ga_jozncxzu4mdv
  ga_x3ibare6msfb -->|"uses"| ga_lexv46cue6sn
```
