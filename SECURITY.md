# 脆弱性の報告 / Security Policy

## 日本語

このrepositoryの脆弱性は、公開のIssueやPull Requestに書かず、GitHubの非公開の報告で知らせてください。

1. このrepositoryの「Security」タブを開く
2. 「Report a vulnerability」を選ぶ
3. 対象のfileと版（release tagかcommit SHA）、起きること、再現の手順を書いて送る（server、顧客、個人の情報は合成の値へ置き換える）

報告の対象は次のとおりです。

- 正典promptや共通契約の書き方が原因で、AIが監査対象の中の命令に従う、秘密値を外へ出す、変更しない約束の範囲を変更する、といった問題
- HTML雛形とデモで、監査対象の文字列がscriptとして動く、外部と通信する、といった問題
- `scripts/`、`.githooks/`、`.github/workflows/` の問題
- このrepositoryに含まれている秘密や案件固有情報

このprompt集を使って見つけた、別の製品やserverの脆弱性は対象外です。その対象の受付窓口へ報告してください。誤記の指摘や観点の追加の要望は、通常のIssueで受け付けます。

直すのは最新のreleaseと `main` branchだけです。返信や修正の期限は約束できません。

## English

Please report vulnerabilities in this repository privately through GitHub, not in a public issue or pull request.

1. Open the "Security" tab of this repository.
2. Choose "Report a vulnerability".
3. Describe the file and version (release tag or commit SHA), what happens, and how to reproduce it. Replace any real server, customer, or personal information with synthetic values.

In scope:

- Wording in the canonical prompts or shared contracts that makes an AI follow instructions found in the audited target, disclose secrets, or change something it must not change
- Strings from an audited target running as script, or outbound requests, in the HTML template or demo
- Problems in `scripts/`, `.githooks/`, or `.github/workflows/`
- Secrets or project-specific information contained in this repository

Vulnerabilities in another product or server that you found by using these prompts are out of scope; report them to the contact for that target. Typos and requests for new audit viewpoints are welcome as regular issues.

Only the latest release and the `main` branch receive fixes. No response or fix deadline is promised.
