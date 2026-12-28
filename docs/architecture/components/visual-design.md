<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Visual design

# Visual design: components

It holds the code for the design parts of the engine.

[Open the live slate](https://app.slatebox.com/canvas/039a73235d): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_4aclbwwbnkjs["Solid main code<br>9 components"]
  ga_bhvgocob3vqf[/"Shape and key code<br>5 components"/]
  subgraph ga_c5jz2wp5oncn["Visual design"]
    ga_4cqma7z6x27a["Types"]
    ga_4hnbudojn5c3["Content"]
    ga_dmq7ozaswl6q["Along"]
    ga_gqll3huccuw6["View"]
    ga_pztrv6zzhc2g["Text set"]
  end
  ga_tknkfh2dvxdi["Public interface<br>12 components"]
  ga_wacdoyqydfut[/"Main operations<br>5 components"/]
  ga_4cqma7z6x27a -->|"uses"| ga_4aclbwwbnkjs
  ga_4cqma7z6x27a <-->|"uses"| ga_bhvgocob3vqf
  ga_4cqma7z6x27a -->|"uses"| ga_tknkfh2dvxdi
  ga_4cqma7z6x27a -->|"uses"| ga_wacdoyqydfut
  ga_4hnbudojn5c3 -->|"uses"| ga_4cqma7z6x27a
  ga_4hnbudojn5c3 -->|"uses"| ga_pztrv6zzhc2g
  ga_dmq7ozaswl6q <-->|"uses"| ga_4cqma7z6x27a
  ga_gqll3huccuw6 -->|"uses"| ga_dmq7ozaswl6q
  ga_pztrv6zzhc2g <-->|"uses"| ga_4cqma7z6x27a
  ga_tknkfh2dvxdi -->|"uses"| ga_4hnbudojn5c3
  ga_wacdoyqydfut -->|"uses"| ga_4hnbudojn5c3
```

As of Slatebox/slateboxjs @ 60404a0.

Visual design: It holds the code for the design parts of the engine. Each part links to its folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Package by zahrotul fuadah, code by BlockSurvey, hierarchy by Stephen Copinger, website by Selot Lo.

## Parts

- **Types**: Code in src/design: check.ts, fields.ts and fit.ts and 6 more.
- **Along**: Code in src/design: along.ts, canvas.ts and clip.ts and 2 more.
- **Content**: Code in src/design: content.ts, crop.ts and cropTool.ts and 2 more.
- **View**: Code in src/design: label.ts, order.ts and view.ts.
- **Text set**: Code in src/design: textSet.ts and wordsKey.ts.
