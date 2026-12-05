# Omarchy dotfiles

These files capture the desktop preferences from Omarchy 4.5.0. Keep a copy of this repository off the workstation for recovery.

- **Keyboard and scrolling.** Super + Shift + C starts Codex CLI. Hyprland uses natural touchpad scrolling and Ghostty uses a mouse scroll multiplier of `0.95`.
- **Display contrast.** Hyprland loads `display-contrast.frag` from `looknfeel.lua`. The shader moves RGB values 10% toward mid-gray.
- **Desktop and terminal.** Omarchy shell layout, idle timings, branding, keyboard layouts, language, Ghostty, default agent and dictation selections, and the OWE theme hook.

## Restore on another Omarchy machine

1. Install `chezmoi`, Ghostty, and Codex CLI. Install Superwhisper through Omarchy if you use the dictation panel. The OWE theme hook uses the OWE service when it is running.
2. Clone this repository, enter its directory, and review the changes before applying them. Existing files at the managed paths are replaced on apply.

   ```sh
   chezmoi --source "$PWD" diff
   chezmoi --source "$PWD" apply
   ```

3. Run `omarchy theme set tokyo-night` to restore the current theme choice. Reload Hyprland or sign out and back in to pick up the desktop settings. Start a new Ghostty window to check scrolling.

Set up monitor arrangement and weather location on each machine. Sign in to Codex and Superwhisper separately.

## Save later changes

After editing one of the managed files on your workstation, run `chezmoi --source "$PWD" re-add` from this repository and review `git diff` before committing. Keep credentials and session data outside the repository.
