# Open a VS Code workspace from DSH

`dsh-open-code-workspace` adds a folder button to the **Workspaces** header in
the DeepSeek Harness sidebar. Pick a VS Code `.code-workspace` file and the
plugin turns all of its folders into one multi-root Workspace, then opens a
blank Session there.

## Requirements

- DeepSeek Harness with the Web client (the Desktop app includes it) and the
  built-in plugin manager.
- A system dialog helper: PowerShell on Windows, `osascript` on macOS, or
  `zenity` / `kdialog` on Linux.

## Install

1. Open **Plugins** in DeepSeek Harness.
2. Install the bundle `dsh-open-code-workspace@0.2.0`.
3. **Refresh the Web page once** after installation so the client half loads.

For local development, give the installer the absolute path of this checkout
instead of the npm package name.

## Use

1. In the sidebar, find **Workspaces** and click the folder icon between the
   title and the search icon.
2. Choose a `.code-workspace` file.
3. The listed folders appear as one Workspace, and a new blank Session opens in
   it.

Edits still land in the real repository folders: the aggregate directory only
contains links (**junctions** on Windows, **symlinks** on macOS and Linux). The
button is hidden while the sidebar search field is expanded.

## Where the files go

The aggregate directory is created under
`$DSH_HOME/multiroot/<file-title>-<folder-list-hash>/`. Set
`DSH_OPEN_CODE_WORKSPACE_ROOT` to use another root. If the folder list changes,
a new aggregate directory is created for it. You can delete
`$DSH_HOME/multiroot` once you no longer need the generated links.

## If something goes wrong

- **No button:** refresh the page, collapse the sidebar search field, and widen
  the sidebar so the header buttons are visible.
- **`picker-unavailable`:** make sure the dialog helper for your platform is
  installed and available.
- **`farm-failed` / `EPERM`:** the destination volume does not allow junctions
  or symlinks.

For architecture and security notes, see the
[technical details](https://github.com/SLZ2025/dsh-open-code-workspace/blob/main/docs/DETAIL.md)
and the [English README](https://github.com/SLZ2025/dsh-open-code-workspace/blob/main/README.md).
