# Automatic documentation sync

`scripts/sync-docs.py` keeps generated documentation aligned with the repository.

## What a sync does

1. Creates missing required `docs/` folders.
2. Restores missing required hand-written files as stubs.
3. Scans HTML pages, assets, and other project files.
4. Writes or updates generated inventories in `docs/_generated/`.
5. Writes or updates one catalogue file per HTML page.
6. Writes or updates one catalogue file per `assets/` subfolder, plus root asset files.
7. Creates a section stub when a new top-level content folder appears.
8. Deletes generated catalogue files whose source page or folder is gone.

Hand-written notes are left unchanged unless they are missing.

## Commands

```bash
python scripts/sync-docs.py
python scripts/sync-docs.py --check
```

On Windows you can also run `scripts\sync-docs.cmd`.

## Cursor automation

- Project rule: `.cursor/rules/documentation-sync.mdc`
- Skill: `.cursor/skills/sync-project-docs/SKILL.md`
- Hook: `.cursor/hooks.json` → `.cursor/hooks/sync-docs.ps1` → `python scripts/sync-docs.py --from-hook` on `afterFileEdit` (matcher `Write|TabWrite`) and `afterTabFileEdit`

The script skips when the edited path is under `docs/_generated/`, catalogue folders, or `scripts/sync-docs.py`, which prevents a loop.

## Manual changes outside Cursor

If you edit files in another editor or on GitHub, run the sync before you commit.
