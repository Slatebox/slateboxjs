<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Public API](../components/public-api.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › [Public API](../components/public-api.md) › Collaboration and agents modules

# Collaboration and agents: modules

Supports real-time collaboration rooms and tokens, agent presence and suggestions, comments and media notes.

[Open the live slate](https://app.slatebox.com/canvas/725a0d4900): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  subgraph ga_5gr6vm4kocmf["Collaboration and agents"]
    ga_mwmz4tsz4rc2("Collaboration rooms<br>Real-time collaboration rooms and links")
    ga_nmgjwzrdigny["Comments, media and tokens<br>Comments media notes and room tokens"]
    ga_ush77febzcod["Agent presence and suggestions<br>Agent presence and suggestion handling"]
  end
  ga_mwmz4tsz4rc2 -->|"reads and writes"| ga_nmgjwzrdigny
  ga_ush77febzcod -->|"reads and writes"| ga_nmgjwzrdigny
```

As of Slatebox/slateboxjs @ 8c26f63.

Collaboration and agents: Supports real-time collaboration rooms and tokens, agent presence and suggestions, comments and media notes. Each box is one area of its code, with what it holds, and links to its folder on GitHub.

Icons from Noun Project (public domain): Lightning Bolt by Robin Locksley, Server by YOSHA, bucket by OCHA Visual.
