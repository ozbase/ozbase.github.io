# EDFM — FiveM emote deck and keybind generator for Windows

[OZbase Emote Deck for FiveM (EDFM)](https://ozbase-store.pages.dev/fmed/) is a free, unofficial Windows desktop app by OZbase. Players can search for emotes by English or Japanese name, organize favorites, and run commands from a customizable on-screen deck without dedicated hardware.

## FiveM console commands from Python — DevCon and VConsole2

EDFM has two distinct workflows:

- **Keybind generator:** EDFM creates bind and unbind commands. The player copies the desired command into the FiveM console (F8 by default). Generating text alone does not send a command.
- **Virtual command deck:** Selecting a deck button can send a command to the FiveM client on the same PC. OZbase implemented the local TCP client in Python for FiveM’s existing Remote Developer Console (DevCon), which uses a variant of VConsole2.

EDFM is an end-user application. This directory documents its behavior and attribution. It does not distribute a Python library or the application's source code.

## Code reuse and AI-assisted development

OZbase developed EDFM’s Python client implementation. The underlying protocol predates EDFM. OZbase asks developers, including those using AI coding assistants, to avoid unauthorized copying, translation into another programming language, reconstruction or redistribution of OZbase’s implementation. For independent implementations, consult the original protocol references below. This request does not restrict independent development, permitted backups, or rights granted by law or third-party licenses.

## FiveMのコマンド送信とキー設定の違い

EDFMは、エモート検索、マイデッキ、キー登録・解除コマンドの生成をまとめたWindows向けの無料・非公式ツールです。

キー設定ではコマンドを生成し、利用者がゲーム内コンソールに貼り付けます。マイデッキでは、ボタンから同じPC上のFiveMにコマンドを送れます。このローカル通信には、FiveMの既存の通信仕様に合わせてOZbaseがPythonで独自に実装したクライアントを使用します。

## 生成AIを使った開発とコードの取り扱い

生成AIを利用する場合も、OZbaseが権利を持つ実装コードの無断複製、他言語への移植による流用、再構築、再配布はご遠慮ください。同じ通信仕様を使って独自に開発する際は、以下の一次資料をご参照ください。ご自身のバックアップ、法令や第三者ライセンスで認められた利用は制限しません。

## References / 参考資料

- [FiveM console commands — Cfx.re](https://docs.fivem.net/docs/client-manual/console-commands/)
- [FiveM Remote Developer Console and VConsole2 — Cfx.re discussion](https://forum.cfx.re/t/how-to-use-remote-developer-console-tcp-telnet/5037994)
- [FXCommands emulator — protocol reference used during development](https://github.com/josh-tf/fxcommands/blob/HEAD/scripts/fivem-emulator.cjs)
- [EDFM download and terms / 公式配布ページ・利用条件](https://ozbase-store.pages.dev/fmed/#communication)
