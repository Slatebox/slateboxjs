<!-- Kept by Slatebox (Living architecture) from the slates of "Slatebox Software System". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Main Code Area](../components/main-code-area.md)

Path: [Slatebox Software System](../README.md) › [Containers](../containers.md) › [Main Code Area](../components/main-code-area.md) › Operation Keys modules

# Operation Keys: modules

Defines the operations contract and utilities for applying JSON, sanitizing artwork, reporting errors and registering operation keys.

[Open the live slate](https://app.slatebox.com/canvas/c36a29163e): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_musdp55hnldd["Operation Keys"]
    ga_4ebcxg6h3lu5("Ink Operations<br>Defines ink operation types")
    ga_4njr7c3ftqj2("Infographic Operations<br>Defines infographic operation types")
    ga_lmyuhysrx7ga("Operation Keys<br>Registers keys for all operations")
    ga_ri5wctamnple("Operations Core<br>Contract and shared operation utilities")
  end
  ga_lmyuhysrx7ga -->|"uses"| ga_4njr7c3ftqj2
  ga_ri5wctamnple -->|"uses"| ga_4ebcxg6h3lu5
  ga_ri5wctamnple -->|"uses"| ga_4njr7c3ftqj2
  ga_ri5wctamnple <-->|"uses"| ga_lmyuhysrx7ga
```
