# 自律航行システム ANS

**他船を避けながら、目的地まで自動で航行します。**

[ANS公式サイト](https://yhmtmt.github.io/ans/ja.html) · [導入相談・技術コンサルティング](https://yhmtmt.github.io/ans/ja.html#contact) · [English](README.md)

ANSは舶用レーダーとAISで周囲の船の動きを捉え、進路を予測します。他船との接近が見込まれると、針路を変えたり、減速して通過を待ったりします。舵とスロットルはANSが制御します。

## 東京湾での実証

**[前方から来る2艇をどうかわす？（12月19日・02:10から再生）](https://youtu.be/NpLwj9APvVQ?t=130)**

試験艇AWS-1で木更津マリーナ前から海ほたる沖までを往復したノーカット映像です。両日とも乗船者の監督下で、自律航行中に人が舵やスロットルを操作することはありませんでした。

| 試験日 | 全編 | 主な場面 |
| --- | --- | --- |
| 2026年12月19日 | [最初から再生](https://youtu.be/NpLwj9APvVQ?t=0) | [16:08 左からの横切り船](https://youtu.be/NpLwj9APvVQ?t=968) · [34:02 大型船と並走](https://youtu.be/NpLwj9APvVQ?t=2042) · [43:49 木更津港に進入](https://youtu.be/NpLwj9APvVQ?t=2629) |
| 2026年12月8日 | [最初から再生](https://youtu.be/pEAPCfjvsyc?t=0) | [12:02 網を引く漁船と距離を取る](https://youtu.be/pEAPCfjvsyc?t=722) · [52:34 目的地にガット船が錨泊](https://youtu.be/pEAPCfjvsyc?t=3154) · [58:43 錨泊船と距離を保って待機・航行終了](https://youtu.be/pEAPCfjvsyc?t=3523) |

[全場面のタイムテーブル](https://yhmtmt.github.io/ans/ja.html#recordings) · [実証映像の一覧](https://www.youtube.com/playlist?list=PLmt7IKop3Vn_k6nfOrm4hjKfZACWg9uIl)

### なぜ港の出入口で試すのか

これまでの試験では、開けた海域で現行のANSが人の介入を必要とする場面はほとんどありませんでした。そこで、船が行き交い、避ける余地も限られる木更津港の出入口を中心に、港の内外それぞれ約10分の区間を繰り返し往復しています。

レーダーは至近距離の物標を捉えにくく、プッシャーバージのように形状が不規則な船は位置や方位の推定が難しくなります。試験結果はAWS-1での記録であり、あらゆる船舶や気象条件での性能を保証するものではありません。

## 導入相談・技術コンサルティング

小型船から大型船まで、ANSの導入、既存船への艤装、有償実証、技術協業についてご相談いただけます。適用の可否は、船ごとに搭載機器や運用条件を確認して検討します。

船種、全長、航行海域、ご希望の用途をお知らせください。

**松本洋平** · [yhmtmt@gmail.com](mailto:yhmtmt@gmail.com) · [相談内容別のメール窓口](https://yhmtmt.github.io/ans/ja.html#contact)

## 試験艇 AWS-1 の構成

AWS-1はヤマハ YF-24にANSを後付けした試験艇です。Raspberry Pi 5（8 GB）で自律航行ソフトウェアを実行し、Renesas RA8E1を介して船上のセンサーや操舵・スロットル制御機器と接続しています。操舵・スロットル制御にはマロールのヘルムポンプとアクチュエータを使用しています。360°カメラは記録用で、航行には使用していません。

```mermaid
graph TD;
    classDef hardware fill:#cccccc,stroke:#333,stroke-width:2px,color:#000;
    classDef software fill:#a0c0e0,stroke:#333,stroke-width:2px,color:#000;

    subgraph "センサー"
        Radar[レーダー]
        AIS[AIS受信機]
        GPS[GPSコンパス]
        EngineStatus[エンジンステータス]
    end

    subgraph "ナビゲーションシステム"
        Microcontroller[ルネサス RA8E1]
            ANS[ラズベリーパイ 5]
    end

    subgraph "アクチュエータ"
        HelmPump[ヘルムポンプ]
        Actuator[アクチュエータ]
        Rudder[舵]
        Engine[エンジン]
    end

    Radar -- Ethernet --> ANS;
    AIS -- NMEA0183 --> Microcontroller;
    GPS -- NMEA0183 --> Microcontroller;
    EngineStatus -- NMEA2000 --> Microcontroller;
    Microcontroller -- Sensor Data --> ANS;
    ANS -- Control Commands --> Microcontroller;
    Microcontroller -- Analog Signal --> HelmPump;
    Microcontroller -- Analog Signal --> Actuator;
    HelmPump --> Rudder;
    Actuator --> Engine;

    class ANS,Radar,AIS,GPS,EngineStatus,Microcontroller,HelmPump,Actuator,Rudder,Engine hardware;
```

### 航行ログとソフトウェア更新

航行ログはセッションごとにチェックサムを付けて保存し、船上PC経由でクラウドに転送できます。航行後の再生や不具合の調査、アルゴリズムの検証に使います。

OTA更新では、更新・復旧を担うエージェントを自律航行ソフトウェアから分離しています。署名付きパッケージの検証、更新後の動作確認、問題発生時のロールバックに対応しています。

## 開発の経緯

*   **2015年7月:** 浦安マリーナでプロジェクト開始
*   **2016年2月:** 舵とエンジン（Jetson TK1とZedboardを使用）の電気制御を実装
*   **2016年5月:** エンジン制御によるウェイポイントナビゲーションを達成
*   **2018年4月:** オートパイロットを更新し、Android Watchまたは電話（Jetson TX1とZybo Z7を使用）によるリモートコントロールを追加
*   **2021年11月:** レーダーベースの衝突回避（Jetson AGX XavierとZybo Z7を使用）を実装
*   **2022年11月:** 経路計画機能を備えた統一された衝突回避アルゴリズムを開発
*   **2023年8月:** プロジェクトを木更津マリーナ（非常に密集したボート交通のあるエリア）に移転
*   **2023-2025年:** アルゴリズムを改良し、木更津港での無介入航行のノーカット映像をYouTubeで公開
*   **2025年3月:** システムをよりコスト効率の高いセットアップ（ラズベリーパイ5とルネサスRA8E1を使用）に移行
*   **2025年7月:** 東京海洋大学が本システムの開発を私的研究と認定。
*   **2026年:** クラウドへのログアップロードとOTAアップデート基盤を追加。実海域データの継続的な蓄積、遠隔でのランタイム更新、更新失敗時の復旧が可能になりました。

## ソースコード

このプロジェクトのソースコードは現在公開されていません。2020年頃に最終更新された古いバージョンが私のGitHubプロフィールにありますが、現在のシステムの能力を反映したものではありません。将来のリリースに向けてコードベースを準備中です。

## リンク

*   **YouTubeチャンネル:** [https://www.youtube.com/@yhmtmt/featured](https://www.youtube.com/@yhmtmt/featured)
*   **GitHub:** [https://github.com/yhmtmt/](https://github.com/yhmtmt/)
*   **ブログ（2010-2018）:** [http://blog.livedoor.jp/yhmtmt/](http://blog.livedoor.jp/yhmtmt/)

## 過去の実証映像

- [60分間の航行記録](https://youtu.be/ZNDjxMICE9A)
- [開けた海域での避航](https://youtu.be/K0jlUjXqyp0)
- [港口のタグボートとAIS](https://youtu.be/Kf-5UJ2-694)
- [港口での漁船への対応](https://youtu.be/Uqsw_XnjuP8)
- [プッシャーバージの追跡](https://youtu.be/0gb-SchXd7Q)

## 開発者

松本洋平。2005年に岡山大学で博士号を取得し、産業技術総合研究所でFPGAの配線アーキテクチャとCADアルゴリズムを研究。2009年に東京海洋大学へ移り、2015年に自艇AWS-1でANSの開発を開始しました。
