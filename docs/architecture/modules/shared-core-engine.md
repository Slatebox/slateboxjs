<!-- Kept by Slatebox (Living architecture) from the slates of "Slatebox Software System". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Main Code Area](../components/main-code-area.md)

Path: [Slatebox Software System](../README.md) › [Containers](../containers.md) › [Main Code Area](../components/main-code-area.md) › Shared Core Engine modules

# Shared Core Engine: modules

Holds the main canvas logic for agent presence and suggestions, animations, artwork and scene overview.

[Open the live slate](https://app.slatebox.com/canvas/8f0fc1b46f): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_ymyxors7oct5["Shared Core Engine"]
    ga_2u7w52ixjui5("Artwork<br>Artwork creation and drawing")
    ga_4wp4iyhaaifs["Slate Editing Model<br>Deltas operations packages lines and parts"]
    ga_6wrfi5boxocs("Paint<br>Paint implementation with lazy variant")
    ga_aibw2qqofguy["Media<br>Media input and notes"]
    ga_i7ic2im3catt("Export<br>Export modes and font handling")
    ga_jozncxzu4mdv("Note<br>Note defaults and extra content")
    ga_lexv46cue6sn("Line<br>Line ends tool and layer")
    ga_pdgnck2vp2m7["Agent<br>Presence and suggestion text displays"]
    ga_x3ibare6msfb["General Canvas Tools<br>Animations camera collaboration comments…"]
  end
  ga_2u7w52ixjui5 <-->|"uses"| ga_4wp4iyhaaifs
  ga_4wp4iyhaaifs -->|"reads and writes"| ga_aibw2qqofguy
  ga_4wp4iyhaaifs -->|"uses"| ga_i7ic2im3catt
  ga_4wp4iyhaaifs -->|"uses"| ga_lexv46cue6sn
  ga_4wp4iyhaaifs <-->|"uses"| ga_x3ibare6msfb
  ga_6wrfi5boxocs -->|"uses"| ga_4wp4iyhaaifs
  ga_jozncxzu4mdv -->|"uses"| ga_4wp4iyhaaifs
  ga_x3ibare6msfb <-->|"uses"| ga_6wrfi5boxocs
  ga_x3ibare6msfb <-->|"reads and writes / uses"| ga_aibw2qqofguy
  ga_x3ibare6msfb <-->|"uses"| ga_jozncxzu4mdv
  ga_x3ibare6msfb -->|"uses"| ga_lexv46cue6sn
```
