# Abrir un workspace de VS Code desde DSH

`dsh-open-code-workspace` añade un botón de carpeta al encabezado de espacios de trabajo
de la barra lateral de DeepSeek Harness. Elige un archivo `.code-workspace` de VS Code y
el plugin convierte todas sus carpetas en un único workspace multi-raíz; después abre
una sesión vacía en él.

## Requisitos

- DeepSeek Harness con el cliente Web (la aplicación de escritorio lo incluye) y el gestor
  de plugins integrado.
- Un ayudante de diálogo del sistema: PowerShell en Windows, `osascript` en macOS, o
  `zenity` / `kdialog` en Linux.

## Instalación

1. Abre **Plugins** en DeepSeek Harness.
2. Instala el paquete `dsh-open-code-workspace@0.2.0`.
3. **Recarga la página Web una vez** después de instalar para que se cargue la parte cliente.

Para desarrollo local, entrega al instalador la ruta absoluta de esta copia del repositorio
en lugar del nombre del paquete npm.

## Uso

1. En la barra lateral, busca el encabezado de espacios de trabajo y haz clic en el icono de
   carpeta situado entre el título y el icono de búsqueda.
2. Elige un archivo `.code-workspace`.
3. Las carpetas indicadas aparecen como un solo workspace y se abre una sesión vacía en él.

Las ediciones siguen guardándose en las carpetas reales del repositorio: el directorio
agregado solo contiene enlaces (**junctions** en Windows, **enlaces simbólicos** en macOS
y Linux). El botón se oculta mientras el campo de búsqueda de la barra lateral está desplegado.

## Dónde se guardan los archivos

El directorio agregado se crea en
`$DSH_HOME/multiroot/<título-del-archivo>-<hash-de-la-lista-de-carpetas>/`. Define
`DSH_OPEN_CODE_WORKSPACE_ROOT` para usar otra raíz. Si cambia la lista de carpetas, se crea
otro directorio agregado. Puedes eliminar `$DSH_HOME/multiroot` cuando ya no necesites
los enlaces generados.

## Si algo falla

- **No aparece el botón:** recarga la página, contrae el campo de búsqueda y ensancha la
  barra lateral para que se vean los botones del encabezado.
- **`picker-unavailable`:** comprueba que el ayudante de diálogo de tu plataforma esté
  instalado y disponible.
- **`farm-failed` / `EPERM`:** el volumen de destino no permite junctions ni enlaces simbólicos.

Para consultar la arquitectura y las notas de seguridad, mira los
[detalles técnicos](https://github.com/SLZ2025/dsh-open-code-workspace/blob/main/docs/DETAIL.md)
y el [README en inglés](https://github.com/SLZ2025/dsh-open-code-workspace/blob/main/README.md).
