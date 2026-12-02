# RecNite

新しいVR SNSの企画書と調査資料。企画段階のため、記載された機能は実装済みではありません。

## 資料

- [メニューUIモック](menu/index.html)：ワールド参加、コンタクト、アイテムの取り出しをブラウザで試せるローカルデモ。

- [新メタバース企画](新メタバース企画.html)：現在の企画書。
- [企画メモ](企画書に満たないモノ.txt)：要望や検討事項。
- [企画レビュー](新メタバース企画レビュー.html)：仕様照合時点のレビュー。
- [Second Lifeクライアント調査](SecondLifeクライアント調査.html)：クライアント設計の参考資料。
- `reports/`：調査レポート。
- `research_notes/`：調査記録・生成スクリプト・原文バックアップ。

## ローカルでの閲覧

`index.html` をブラウザで開くと企画書へ移動します。HTMLの閲覧にビルドや依存パッケージのインストールは不要です。

## Resoniteでダッシュメニューの遷移を確認する

`E:\programing\新メタバース\RecNite-Dash.resonitepackage` をResoniteにインポートし、`RecNite Dash Preview` を開きます。画面・ボタン・サンプル画像はパッケージに含まれています。Web版と見比べるときは `E:\programing\新メタバース\menu\index.html` を開きます。

- コンタクトの「ユーザー検索」でAoiを選び、「戻る」を押すとユーザー検索に戻ります。
- ワールドの「フレンドのセッション」で「雲の上の待ち合わせ」を選ぶと、そのセッションのホストと参加者が表示されます。「戻る」で同じカテゴリを再表示します。
- ファイルで `D:` → `Models` → `SkyGarden.glb` と選ぶと、「取り込む」が選べます。パスの `D:` を押すとドライブのフォルダ一覧に戻ります。

## GitHub Pagesでの公開

リポジトリの **Settings → Pages** で、次の設定を保存します。

- Source：**Deploy from a branch**
- Branch：**main**
- Folder：**/(root)**

公開後のURL：<https://ginjake.github.io/RecNite/>

以降は `main` へのpushで更新されます。企画書の編集先は `新メタバース企画.html` です。`index.html` はそのファイルへの転送に使います。
