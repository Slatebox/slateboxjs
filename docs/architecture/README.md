<!-- Kept by Slatebox (Living architecture) from the slates of "Team whiteboard engine". Change the code or the slates, not this file: the next update replaces it. -->

# Team whiteboard engine architecture

It is the open-source whiteboard engine behind Slatebox for teams and agents.

[Open the live slate](https://app.slatebox.com/canvas/565d4bfc29): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_s577qz22elfp["Developers"]
  ga_sgaotcfprc3s("Team whiteboard engine<br>10 containers")
  ga_s577qz22elfp -->|"import it [npm]"| ga_sgaotcfprc3s
```

As of Slatebox/slateboxjs @ fa01a13.

Team whiteboard engine: It is the open-source whiteboard engine behind Slatebox for teams and agents.

Icons from Noun Project (public domain): Globe by Judith Lau, group by Icons8.

## Parts

- **Developers**: These are the people who build on it from their own code.

## Drill into

- [Containers](containers.md): The parts that run or ship, each on its own.

## About these files

Each page draws one view of the architecture as a Mermaid diagram, kept by Slatebox's Living architecture from Slatebox/slateboxjs as of fa01a13. The same diagrams are in `.mmd` files beside these pages, for tools.

The architecture in words: [SPEC.md](SPEC.md).
