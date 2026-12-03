# Google Chat Code Shortcuts

Extensão independente para Google Chrome que adiciona atalhos de formatação de código no Google Chat.

| Atalho | Formatação |
| --- | --- |
| Alt + M | Código em linha |
| Alt + N | Bloco de código |

Selecione o texto no editor de mensagens e pressione o atalho. A extensão aciona os controles nativos do Google Chat e tenta abrir a barra de formatação automaticamente.

## Instalação

1. [Baixe o ZIP da branch main](https://github.com/gilvanhenriqued/google-chat-code-shortcuts/archive/refs/heads/main.zip).
2. Extraia o ZIP em uma pasta permanente.
3. Acesse `chrome://extensions/` no Chrome.
4. Ative o **Modo do desenvolvedor**.
5. Clique em **Carregar sem compactação** e selecione a pasta que contém `manifest.json`.
6. Recarregue o Google Chat.

## Atualização

Baixe novamente o ZIP, substitua os arquivos na pasta instalada, recarregue a extensão em `chrome://extensions/` e atualize o Google Chat.

## Privacidade

JavaScript puro, Manifest V3, sem dependências externas, coleta de dados ou telemetria. A extensão atua apenas em `https://chat.google.com/*`. Consulte a [política de privacidade](PRIVACY.md).

## Limitações

Não funciona no Chat incorporado ao Gmail. Se o atalho não localizar o controle, abra a barra de formatação manualmente. Mudanças na interface do Google Chat podem exigir ajustes nos seletores.

Projeto independente, sem vínculo oficial com o Google.

## Licença

[MIT](LICENSE).
