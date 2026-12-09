# Codebase Audit: code-quality — 2026-11-20

## Findings

| Sev | Category | Location | Issue | Suggested fix | Effort |
| --- | --- | --- | --- | --- | --- |
| Medium | Duplication | `src/Order.php:15` | The tax rate `1.2` is written twice, in `total()` and in `totalWithShipping()` | Name it as a constant and reuse `total()` | S |
| Medium | Security | `src/Mailer.php:14` | `$subject` goes into the mail header without removing line breaks | Strip `\r` and `\n` before the call | S |
| Low | Security | `legacy/Report.php:9` | `$r['name']` is written into HTML without escaping | Escape with `htmlspecialchars()` | S |

## Top actions

1. Name the tax rate once in `src/Order.php`.
2. Strip line breaks from the subject in `src/Mailer.php`.

## Coverage

- **Scanned**: `src/`, `legacy/`
- **Skipped**: `vendor/`
