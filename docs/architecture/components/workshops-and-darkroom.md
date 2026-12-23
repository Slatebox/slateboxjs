<!-- Kept by Slatebox (Living architecture) from the slates of "SlateboxJS". Change the code or the slates, not this file: the next update replaces it. -->

Up: [Containers](../containers.md)

Path: [SlateboxJS](../README.md) › [Containers](../containers.md) › Workshops and darkroom

# Workshops and darkroom: components

Contains the code that handles workshops and the darkroom in the system.

[Open the live slate](https://app.slatebox.com/canvas/1d86eb9d25): click through, drill in and change it on the canvas.

```mermaid
flowchart LR
  ga_2aff4q4ipipa["Board handling<br>5 components"]
  subgraph ga_cglvqjy2izfx["Workshops and darkroom"]
    ga_2clow4m6vawe["Edits and catalog"]
    ga_2wyypthlxtme("Drag and drop")
    ga_g6tkcmwkb7zq["Planning boards"]
    ga_mmt3wqzjwxun["Board rendering<br>5 modules"]
    ga_ntanancgzntf["Rules and nesting"]
    ga_qzdnz47rmcei["Learning and quizzes"]
    ga_smf6kvjobjfv["Gallery and maps"]
    ga_smfym5ni5dth["Startup workshop"]
    ga_st3xbnfrenq7["Focus darkroom"]
    ga_xpe3ppi6653s["Offline handoff"]
    ga_yedxgk436osc["Listening room"]
  end
  ga_tknkfh2dvxdi["Main public interface<br>12 components"]
  ga_2aff4q4ipipa -->|"uses"| ga_mmt3wqzjwxun
  ga_2aff4q4ipipa -->|"uses"| ga_smfym5ni5dth
  ga_2clow4m6vawe -->|"uses"| ga_tknkfh2dvxdi
  ga_g6tkcmwkb7zq -->|"uses"| ga_2clow4m6vawe
  ga_g6tkcmwkb7zq -->|"uses"| ga_mmt3wqzjwxun
  ga_g6tkcmwkb7zq -->|"uses"| ga_smfym5ni5dth
  ga_mmt3wqzjwxun -->|"uses"| ga_2clow4m6vawe
  ga_mmt3wqzjwxun <-->|"uses"| ga_2wyypthlxtme
  ga_mmt3wqzjwxun <-->|"uses"| ga_qzdnz47rmcei
  ga_mmt3wqzjwxun <-->|"uses"| ga_smfym5ni5dth
  ga_mmt3wqzjwxun -->|"uses"| ga_tknkfh2dvxdi
  ga_ntanancgzntf -->|"uses"| ga_2clow4m6vawe
  ga_qzdnz47rmcei -->|"uses"| ga_smfym5ni5dth
```

As of Slatebox/slateboxjs @ 1792332.

Workshops and darkroom: Contains the code that handles workshops and the darkroom in the system. A part with modules opens them; the others link to their folder on GitHub.

Not drawn: more links between these parts; single-import links.

Icons from Noun Project (public domain): Cursor by Cagri Yurtbasi, Package by zahrotul fuadah, Paint Brush by Kurt Rasos, grid by Leman Kwok, polygon by Yohan Boniface, website by Selot Lo.

## Parts

- **Learning and quizzes**: Provides learning boards, hooks, models and quiz logic for workshop exercises.
- **Listening room**: Provides the listening room board with audio playback and room state logic.
- **Gallery and maps**: Shows the moon gallery and native map surface with their map paths.
- **Offline handoff**: Handles offline handoff boards and saving behavior for later use.
- **Planning boards**: Provides hiring, launch and release planning with calendars, numbers, budgets and pipelines.
- **Startup workshop**: Defines the startup workshop board, its specification, model and entry point.
- **Board rendering**: Renders board appearance, chrome, layers, drawing, axes, animation and grids.
- **Drag and drop**: Provides drag candidates, drop cues and lane fitting for board interactions.
- **Rules and nesting**: Defines nesting, ordering, rules, samples and controls used across boards.
- **Edits and catalog**: Handles editing behavior, catalog entries, naming and shared kinds.
- **Focus darkroom**: Contains the focus darkroom board and its separate model.

## Drill into

- [Board rendering modules](../modules/board-rendering.md): Renders board appearance, chrome, layers, drawing, axes, animation and grids.
