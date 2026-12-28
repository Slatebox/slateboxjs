<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Workshop areas](../components/workshop-areas.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › [Workshop areas](../components/workshop-areas.md) › Fit lanes modules

# Fit lanes: modules

Learning boards, axes, layer animation, hooks and learning models.

[Open the live slate](https://app.slatebox.com/canvas/b5a4701e6f): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_xxtmpi5j3uqr["Fit lanes"]
    ga_bsz3lqkh3qlt("Axis<br>Axis and scale definitions")
    ga_kn6mlhi2uvbe("Learn<br>Learning boards, hooks, models, rules")
    ga_xdck5aaix5xm("Core<br>Layer animation, scheduling, quizzes, timing")
  end
  ga_bsz3lqkh3qlt <-->|"uses"| ga_kn6mlhi2uvbe
  ga_kn6mlhi2uvbe -->|"uses"| ga_xdck5aaix5xm
  ga_xdck5aaix5xm <-->|"uses"| ga_bsz3lqkh3qlt
```

As of Slatebox/slateboxjs @ 60404a0.

Fit lanes: Learning boards, axes, layer animation, hooks and learning models. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Icons from Noun Project (public domain): Server by YOSHA.
