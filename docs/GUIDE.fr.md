# Ouvrir un espace de travail VS Code depuis DSH

`dsh-open-code-workspace` ajoute un bouton dossier à l’en-tête des espaces de travail de
la barre latérale de DeepSeek Harness. Choisissez un fichier `.code-workspace` de VS Code :
le plugin transforme tous ses dossiers en un seul espace de travail multi-racines, puis y
ouvre une session vide.

## Prérequis

- DeepSeek Harness avec le client Web (l’application de bureau l’inclut) et le gestionnaire
  de plugins intégré.
- Un utilitaire de boîte de dialogue système : PowerShell sous Windows, `osascript` sous
  macOS, ou `zenity` / `kdialog` sous Linux.

## Installation

1. Ouvrez **Plugins** dans DeepSeek Harness.
2. Installez le bundle `dsh-open-code-workspace@0.2.0`.
3. **Rechargez une fois la page Web** après l’installation pour charger la partie cliente.

Pour le développement local, indiquez au programme d’installation le chemin absolu de cette
copie du dépôt plutôt que le nom du paquet npm.

## Utilisation

1. Dans la barre latérale, repérez l’en-tête des espaces de travail et cliquez sur l’icône de
   dossier située entre le titre et l’icône de recherche.
2. Choisissez un fichier `.code-workspace`.
3. Les dossiers indiqués apparaissent dans un seul espace de travail et une nouvelle session
   vide s’y ouvre.

Les modifications sont toujours enregistrées dans les vrais dossiers du dépôt : le dossier
agrégé ne contient que des liens (**jonctions** sous Windows, **liens symboliques** sous
macOS et Linux). Le bouton est masqué tant que le champ de recherche de la barre latérale
est déployé.

## Emplacement des fichiers

Le dossier agrégé est créé sous
`$DSH_HOME/multiroot/<titre-du-fichier>-<hash-de-la-liste-des-dossiers>/`. Définissez
`DSH_OPEN_CODE_WORKSPACE_ROOT` pour utiliser une autre racine. Si la liste des dossiers
change, un nouveau dossier agrégé est créé. Vous pouvez supprimer
`$DSH_HOME/multiroot` dès que vous n’avez plus besoin des liens générés.

## En cas de problème

- **Aucun bouton :** rechargez la page, repliez le champ de recherche de la barre latérale et
  élargissez la barre latérale pour afficher les boutons de l’en-tête.
- **`picker-unavailable` :** vérifiez que l’utilitaire de dialogue de votre plateforme est
  installé et disponible.
- **`farm-failed` / `EPERM` :** le volume de destination n’autorise pas les jonctions ni les
  liens symboliques.

Pour l’architecture et les notes de sécurité, consultez les
[détails techniques](https://github.com/SLZ2025/dsh-open-code-workspace/blob/main/docs/DETAIL.md)
et le [README anglais](https://github.com/SLZ2025/dsh-open-code-workspace/blob/main/README.md).
