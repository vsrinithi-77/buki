# Buki Connector UI Style Guide

Colours are defined in `src/styles/index.css` and exposed through `tailwind.config.js`.

## Colours

| Token | Value | Use |
|---|---|---|
| canvas | #F8FAFC | Page background |
| surface | #FFFFFF | Cards, sidebar, dialogs |
| muted | #F1F5F9 | Table headers, hover |
| line | #E2E8F0 | Dividers |
| line-strong | #64748B | Input borders, switch off |
| ink | #0F172A | Main text |
| ink-muted | #475569 | Secondary text |
| accent | #4F46E5 | Primary actions, focus ring |
| success | #046C4E | Success states |
| warning | #92400E | Warning states |
| danger | #BE123C | Errors, destructive actions |

Use `success`, `warning` and `danger` text on their `-soft` backgrounds.

## Typography

Inter for text, JetBrains Mono for codes, IDs and times.

| Class | Size | Use |
|---|---|---|
| text-caption | 12px | Badges, table headers, codes |
| text-body | 14px | Default text |
| text-heading | 16px | Card titles |
| text-title | 24px | Page title |
| text-stat | 30px | Stat values |

## Spacing, shape and motion

- 4px scale: use Tailwind steps 1, 2, 3, 4, 5, 6, 8.
- Radius: `rounded` (8px). `rounded-full` only for badges, avatars and switches.
- Shadows: `shadow-card` for cards, `shadow-overlay` for menus, dialogs and toasts.
- Transitions: 150ms. Reduced-motion preference is respected.

## Components

`src/components/ui`: Button, IconButton, Input, Select, Switch, Badge, Card, Modal, Toast, Skeleton, EmptyState, Icon.
