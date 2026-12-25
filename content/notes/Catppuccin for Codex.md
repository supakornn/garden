---
created: 2026-12-22
title: Catppuccin for Codex
tags:
  - seed
---
Four Codex desktop themes using the [official Catppuccin palette](https://catppuccin.com/palette/). Each uses its flavor’s Base background, Text foreground, Mauve accent, and Green and Red diff colors.

![[Pasted image 20261225144159.png]]

## Import a theme

1. In Codex, open **Settings → Appearance**.
2. Choose **Import** under **Light theme** for Latte or **Dark theme** for Frappé, Macchiato, or Mocha.
3. Copy the entire line from the code block, including the `codex-theme-v1:` prefix, paste it into the import dialog, and confirm.

Codex has one light slot and one dark slot. You can pair Latte with any of the three dark flavors. The built-in Catppuccin syntax preset uses Latte in light mode and Mocha in dark mode.

## Latte (Light)

```text
codex-theme-v1:{"codeThemeId":"catppuccin","theme":{"accent":"#8839ef","accentSource":"custom","contrast":50,"fonts":{"code":null,"ui":null},"ink":"#4c4f69","opaqueWindows":true,"semanticColors":{"diffAdded":"#40a02b","diffRemoved":"#d20f39","skill":"#8839ef"},"surface":"#eff1f5"},"variant":"light"}
```

## Frappé (Dark)

```text
codex-theme-v1:{"codeThemeId":"catppuccin","theme":{"accent":"#ca9ee6","accentSource":"custom","contrast":50,"fonts":{"code":null,"ui":null},"ink":"#c6d0f5","opaqueWindows":true,"semanticColors":{"diffAdded":"#a6d189","diffRemoved":"#e78284","skill":"#ca9ee6"},"surface":"#303446"},"variant":"dark"}
```

## Macchiato (Dark)

```text
codex-theme-v1:{"codeThemeId":"catppuccin","theme":{"accent":"#c6a0f6","accentSource":"custom","contrast":50,"fonts":{"code":null,"ui":null},"ink":"#cad3f5","opaqueWindows":true,"semanticColors":{"diffAdded":"#a6da95","diffRemoved":"#ed8796","skill":"#c6a0f6"},"surface":"#24273a"},"variant":"dark"}
```

## Mocha (Dark)

```text
codex-theme-v1:{"codeThemeId":"catppuccin","theme":{"accent":"#cba6f7","accentSource":"custom","contrast":50,"fonts":{"code":null,"ui":null},"ink":"#cdd6f4","opaqueWindows":true,"semanticColors":{"diffAdded":"#a6e3a1","diffRemoved":"#f38ba8","skill":"#cba6f7"},"surface":"#1e1e2e"},"variant":"dark"}
```
