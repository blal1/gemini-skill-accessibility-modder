---
name: accessibility-modder
description: Guidance for building Unity accessibility mods (MelonLoader/BepInEx) for blind players. Use when creating screen reader support, keyboard navigation, or researching Unity game internals for accessibility hooks.
---

# Accessibility Modder

Guidance for building Unity accessibility mods for screen reader users using Tolk and Harmony.

## Core Workflows

### 1. Project Initialization (Scaffolding)

To scaffold a new accessibility mod:
1.  **Initialize Config:**
    ```bash
    node <skill-path>/scripts/init_config.cjs mod_config.json
    ```
2.  **Edit `mod_config.json`:** Update with game path, mod name, and framework (net472/net35 or net6.0/net6).
3.  **Run Scaffolder:**
    ```bash
    node <skill-path>/scripts/scaffold.cjs <loader> mod_config.json <output-dir>
    ```
    *Loader options: `melonloader` or `bepinex`.*

### 2. Code Research & API Documentation

Always verify game internals before implementation.
1.  **Search:** Use `grep_search` on `decompiled/` for classes like `Menu`, `Manager`, `Inventory`.
2.  **Map Singletons:** Identify how to access managers (e.g., `GameManager.Instance`).
3.  **Document:** Update `docs/game-api.md` using the template in `assets/shared/`.

### 3. Implementing Accessibility Features

*   **Handlers:** Create handlers for specific UI screens using `assets/shared/Handler.cs.template`.
*   **Announcements:** Use `ScreenReader.Say("Text")` for immediate feedback or `ScreenReader.Say("Text", false)` to queue.
*   **State Control:** Use `AccessStateManager` to manage which handler owns the keyboard focus.
*   **Localization:** Use `Loc.Get("key")` for all user-facing strings; manage them in `Loc.cs`.

## Common Patterns (Cookbook)

### Announcing a Menu Toggle
```csharp
[HarmonyPatch(typeof(MenuUI), "Show")]
public class Patch {
    static void Postfix() => ScreenReader.Say("Main Menu opened. Use arrows to navigate.");
}
```

### Navigating a List
```csharp
public void Navigate(int direction) {
    _index = Mathf.Clamp(_index + direction, 0, _items.Count - 1);
    var item = _items[_index];
    ScreenReader.Say($"{_index + 1} of {_items.Count}: {item.Name}");
}
```

### Checking Game Readiness
Always check if the game is fully loaded before accessing game singletons in `Update()`.
```csharp
if (GameObject.Find("MainUI") == null) return;
```

## Guidelines

- **Concise Output:** Screen reader users prefer brevity. "3 of 10: Potion" is better than "You are currently looking at the third item out of ten, which is a Potion."
- **Fact Discipline:** Never implement a field or method access without seeing it in the `decompiled/` code first.
- **Performance:** Cache `GameObject` and `Component` references; read properties (health, text) live.
- **Error Handling:** If a UI element is missing, log the error and announce "Element not available" once.

## References

- [ACCESSIBILITY_MODDING_GUIDE.md](references/ACCESSIBILITY_MODDING_GUIDE.md) - Core principles.
- [technical-reference.md](references/technical-reference.md) - Mod loader & Harmony technical details.
- [state-management-guide.md](references/state-management-guide.md) - Managing complex input states.
- [unity-reflection-guide.md](references/unity-reflection-guide.md) - Safe reflection patterns.
- [menu-accessibility-patterns.md](references/menu-accessibility-patterns.md) - UI patterns.
