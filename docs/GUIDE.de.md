# VS-Code-Workspace aus DSH öffnen

`dsh-open-code-workspace` fügt der Kopfzeile der Arbeitsbereiche in der Seitenleiste von
DeepSeek Harness eine Ordnerschaltfläche hinzu. Wählen Sie eine VS-Code-Datei
`.code-workspace` aus; das Plugin fasst alle darin aufgeführten Ordner zu einem
Multi-Root-Workspace zusammen und öffnet dort eine leere Sitzung.

## Voraussetzungen

- DeepSeek Harness mit Web-Client (die Desktop-App ist enthalten) und dem integrierten
  Plugin-Manager.
- Ein Systemdialog-Helfer: PowerShell unter Windows, `osascript` unter macOS oder
  `zenity` / `kdialog` unter Linux.

## Installation

1. Öffnen Sie in DeepSeek Harness die Seite **Plugins**.
2. Installieren Sie das Bundle `dsh-open-code-workspace@0.2.0`.
3. **Laden Sie die Webseite nach der Installation einmal neu**, damit die Client-Hälfte geladen wird.

Für die lokale Entwicklung übergeben Sie dem Installationsprogramm den absoluten Pfad dieses
Checkouts anstelle des npm-Paketnamens.

## Verwendung

1. Klicken Sie in der Seitenleiste in der Kopfzeile der Arbeitsbereiche auf das Ordnersymbol
   zwischen dem Titel und dem Suchsymbol.
2. Wählen Sie eine `.code-workspace`-Datei aus.
3. Die aufgeführten Ordner erscheinen als ein Arbeitsbereich; darin wird eine neue leere
   Sitzung geöffnet.

Änderungen landen weiterhin in den echten Repository-Ordnern: Das Sammelverzeichnis enthält
nur Verknüpfungen (**Junctions** unter Windows, **symbolische Links** unter macOS und Linux).
Während das Suchfeld der Seitenleiste ausgeklappt ist, wird die Schaltfläche ausgeblendet.

## Speicherort der Dateien

Das Sammelverzeichnis wird unter
`$DSH_HOME/multiroot/<Dateititel>-<Hash-der-Ordnerliste>/` angelegt. Mit
`DSH_OPEN_CODE_WORKSPACE_ROOT` lässt sich eine andere Wurzel festlegen. Ändert sich die
Ordnerliste, wird ein neues Sammelverzeichnis angelegt. Sie können `$DSH_HOME/multiroot`
löschen, sobald Sie die erzeugten Verknüpfungen nicht mehr benötigen.

## Wenn etwas nicht klappt

- **Keine Schaltfläche:** Laden Sie die Seite neu, klappen Sie das Suchfeld ein und verbreitern
  Sie die Seitenleiste, damit die Schaltflächen der Kopfzeile sichtbar werden.
- **`picker-unavailable`:** Stellen Sie sicher, dass der Dialoghelfer für Ihre Plattform
  installiert und verfügbar ist.
- **`farm-failed` / `EPERM`:** Das Ziellaufwerk unterstützt keine Junctions oder symbolischen
  Links.

Architektur- und Sicherheitshinweise finden Sie in den
[technischen Details](https://github.com/SLZ2025/dsh-open-code-workspace/blob/main/docs/DETAIL.md)
und im [englischen README](https://github.com/SLZ2025/dsh-open-code-workspace/blob/main/README.md).
