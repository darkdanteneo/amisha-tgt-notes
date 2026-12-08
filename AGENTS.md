# HPRCA model and delegation settings

- **Parent agent.** Use the model and reasoning effort selected by the user for the current chat. Typical selections are Terra at low effort, Sol at low effort, or GPT-6 Luna at medium or max effort.
- **Subagents.** For every delegated task in this workspace, explicitly select GPT-6 Luna (`gpt-6-luna`) at medium reasoning effort. With the collaboration tool, set `model: "gpt-6-luna"`, `reasoning_effort: "medium"`, and `fork_turns: "none"`. Include the task's scope, file paths, and acceptance checks in the handoff. If the requested settings are unavailable, report that before using a different model or effort.
- **Computer notes.** When the user asks to delegate work from the [Computer notes TODO](computer/final_notes_support/TODO.md), assign each worker a task ID and its listed files. The parent coordinates integration and final verification.
