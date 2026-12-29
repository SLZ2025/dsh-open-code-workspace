# Abrir um workspace do VS Code a partir do DSH

`dsh-open-code-workspace` adiciona um botão de pasta ao cabeçalho de workspaces da barra
lateral do DeepSeek Harness. Escolha um arquivo `.code-workspace` do VS Code e o plugin
transforma todas as pastas listadas em um único workspace multi-raiz; em seguida, abre uma
sessão em branco nele.

## Requisitos

- DeepSeek Harness com o cliente Web (o aplicativo para desktop o inclui) e o gerenciador de
  plugins integrado.
- Um auxiliar de diálogo do sistema: PowerShell no Windows, `osascript` no macOS ou
  `zenity` / `kdialog` no Linux.

## Instalação

1. Abra **Plugins** no DeepSeek Harness.
2. Instale o pacote `dsh-open-code-workspace@0.2.0`.
3. **Recarregue a página Web uma vez** após a instalação para que a parte cliente seja carregada.

Para desenvolvimento local, informe ao instalador o caminho absoluto desta cópia do
repositório em vez do nome do pacote npm.

## Uso

1. Na barra lateral, localize o cabeçalho de workspaces e clique no ícone de pasta entre o
   título e o ícone de pesquisa.
2. Escolha um arquivo `.code-workspace`.
3. As pastas listadas aparecem como um único workspace e uma nova sessão em branco é aberta nele.

As edições continuam sendo salvas nas pastas reais dos repositórios: o diretório agregado
contém apenas links (**junctions** no Windows e **links simbólicos** no macOS e Linux). O
botão fica oculto enquanto o campo de pesquisa da barra lateral está expandido.

## Onde os arquivos ficam

O diretório agregado é criado em
`$DSH_HOME/multiroot/<título-do-arquivo>-<hash-da-lista-de-pastas>/`. Defina
`DSH_OPEN_CODE_WORKSPACE_ROOT` para usar outra raiz. Se a lista de pastas mudar, um novo
diretório agregado será criado. Você pode excluir `$DSH_HOME/multiroot` quando não precisar
mais dos links gerados.

## Se algo der errado

- **O botão não aparece:** recarregue a página, recolha o campo de pesquisa da barra lateral e
  amplie a barra lateral para que os botões do cabeçalho fiquem visíveis.
- **`picker-unavailable`:** verifique se o auxiliar de diálogo da sua plataforma está
  instalado e disponível.
- **`farm-failed` / `EPERM`:** o volume de destino não permite junctions nem links simbólicos.

Para saber mais sobre a arquitetura e as notas de segurança, consulte os
[detalhes técnicos](https://github.com/SLZ2025/dsh-open-code-workspace/blob/main/docs/DETAIL.md)
e o [README em inglês](https://github.com/SLZ2025/dsh-open-code-workspace/blob/main/README.md).
