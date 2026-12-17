---
okf_version: "0.2"
---

# AI Audit Prompts Knowledge Bundle

この `docs/` は、tool非依存の監査promptとその運用契約を収録したOpen Knowledge Format v0.2 Bundleです。通常のMarkdownとして直接使えます。

推奨導線は、このindex → [起動・routing規約](README_activation.md) → 対象別の正典prompt → app/serverのinvariantsです。

## 起動と規約

- [共通監査prompt起動ルール](README_activation.md): `target → DB/profile → capability` で正典を選ぶ。
- [docs命名・metadata規則](README_naming.md): 正典filenameとmetadata値域を定義する。
- [app監査の共通契約](README_invariants.md): scope、approval、profile、evidence、検証、summaryの正本。
- [server診断の共通契約](README_invariants_server.md): 完全read-only、接続先照合、診断、evidence、summaryの正本。
- [HTMLレポート・評価の共通契約](README_html-report.md): 既定HTML出力、明示要求時の点数表示、保存と判断下書き。
- [共通HTML雛形](../templates/audit-report.html) / [全て合成の公開デモ](../examples/audit-report.example.html)。正典数には含めない。
- doc-vs-implの非変更契約は、正典prompt内に自己完結している。
- 監査を受け取った側のtriage / 修正フェーズ契約は、[`audit_app.md`](audit_app.md) 末尾の2節に3 family共通で置く。

## 推奨する正典prompt

自動選択と新規利用の対象は次の3本だけです。実行tool/provider/modelではなく監査対象から選びます。

- [アプリ／source code監査](audit_app.md): DB区分とWeb/API、AI/agent、platform、CI/CD、supply chain、cloud/IaC等のprofileを実装証拠から選ぶ。
- [管理下server診断（完全read-only）](audit_server.md): 所有・管理下のLinux / Unix系serverの実効状態を変更せず調べ、対策を提言する。Windows Serverは現版の対象外。
- [資料と実装の差異監査（完全非変更）](audit_doc_vs_impl.md): 必須指定された資料のclaimを、現行実装・設定・UI・正典と突合する。

## 削除した旧path

統合前のtool別14 path（`codex_audit_*`・`claude_ultracode_audit_*`・`claude_fable_audit_*`・`generic_audit_*`）は削除しました。旧pathから後継正典と引数への対応は [CHANGELOG](../CHANGELOG.md) のRemovedにあります。
