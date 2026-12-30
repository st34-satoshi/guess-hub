# guess-hub

思い浮かべたものを質問で当てる、静的なゲーム集です。`/schools/` で中学校あてクイズを遊べます。

## ローカルで実行

```sh
python3 -m http.server 8000
```

`http://localhost:8000/` を開きます。ビルドや外部APIは不要です。Cloudflare Workers Static Assetsで公開する際は `sh build.sh` を実行して `dist/` を生成します。

## 学校データ

[文部科学省 学校コード一覧](https://www.mext.go.jp/b_menu/toukei/mext_01087.html)の令和8年5月1日時点確定版から、廃止されていない中学校を抽出しています。義務教育学校や中等教育学校は含みません。データには変更・誤りの可能性があります。回答はブラウザ内で処理し、保存・送信しません。

## 公開・計測

本番URLは https://guess.stu345.com/ です。Cloudflare Workersの静的アセットとして配信し、GitHubの `main` ブランチへのプッシュで自動デプロイします。ビルドコマンドは `sh build.sh`、デプロイコマンドは `npx wrangler deploy` です。Google Analytics 4 は `guess.stu345.com` でのみ有効で、質問の回答や学校名は計測イベントに含めません。

## 広告

本番の `/schools/` だけで、ヘッダー直下に忍者AdMaxのインライン広告（guess-hub-上部、320×50px）、ゲームと説明欄の間にGoogle AdSenseのレスポンシブ広告（guess-hub-schools-bottom）を表示します。初期表示幅が320px未満のときは下部のみをリクエストします。回答・再プレイ時の再リクエストはありません。広告コードに学校名や回答を渡しません。ローカルやプレビューでは配信スクリプトを読み込みません。

上部枠は忍者AdMax管理画面で「一般」「アダルト・出会い等の広告を表示しない」を選択し、自動リサイズとオーバーレイを無効にしています。
