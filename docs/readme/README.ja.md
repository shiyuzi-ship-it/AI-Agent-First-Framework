# AI Agent First Framework

[中文](./README.zh-CN.md) | [English](./README.en.md) | [日本語](./README.ja.md) | [한국어](./README.ko.md)

- プロジェクトサイト: [GitHub Pages](https://shiyuzi-ship-it.github.io/AI-Agent-First-Framework/?lang=ja)
- リポジトリ: [GitHub Repository](https://github.com/shiyuzi-ship-it/AI-Agent-First-Framework)

> AI を唯一の実行主体とし、人間を構造化入力の提供者に限定する自己学習型システム設計パラダイム。

## 概要

AI Agent First Framework は、単一の Agent 製品、SDK、workflow エンジンではありません。AI ネイティブなシステムのための設計パラダイムです。

このフレームワークが答えようとする中心的な問いは次のとおりです。

**システムの既定の実行者が人間ではなく AI Agent になるとき、システムはどのように設計され、統治され、学習し、進化すべきか。**

このパラダイムでは、

- 外部への出力はすべて AI Agent が生成する。
- 人間は主に情報提供者として関与し、直接の実行者にはならない。
- 人間の介入は一度きりの補修で終わらず、知識、ルール、再利用可能な workflow へ変換される。

## 1. 定義

**AI Agent First** とは、次のようなシステム設計パラダイムです。

> システムのすべての出力は AI Agent が生成し、人間は情報提供者としてのみ参加し、タスクを直接実行しない。

重要なのは「AI が人間を補助する」ことではなく、「AI が既定の実行主体となり、人間は構造化された補足情報の供給源になる」ことです。

## 2. コア原則

| ID | 原則 | 説明 |
| --- | --- | --- |
| P1 | Execution Monopoly | 外部への出力はすべて AI が担う。 |
| P2 | Human as Sensor | 人間は情報のみを提供し、直接実行や意思決定を行わない。 |
| P3 | No Bypass | 人間が AI を迂回して直接システムを操作してはならない。 |
| P4 | Learning Closure | すべての人間介入は再利用可能な知識に変換されなければならない。 |

この四原則は次のことを意味します。

- AI は提案レイヤーではなく実行主体である。
- 人間はプロセスノードではなく情報源である。
- 介入は workflow の終点ではなく、学習の起点である。

## 3. システム構造

```mermaid
flowchart TD
    A["Input (Task / Query)"] --> B["AI Agent Execution"]
    B --> C["Decision Gate"]
    C -->|YES| D["Output"]
    D --> E["Feedback"]
    E --> F["Learning Loop"]
    C -->|NO| G["Human Query"]
    G --> H["Structured Input"]
    H --> I["Re-execution"]
    I --> F
```

重要なのは「人間が関与するかどうか」ではありません。重要なのは次の一点です。

**人間は構造化情報だけを返し、実行経路は必ず AI に戻る。**

## 4. コアコンポーネント

| コンポーネント | 役割 |
| --- | --- |
| Task Layer | 要求解析、タスク構造化、文脈組み立て |
| Agent Execution Layer | LLM 推論、ツール利用、workflow 実行 |
| Decision Layer | 信頼度評価、完了可能性判断、人間問い合わせの要否判断 |
| Human Query Layer | AI が不足情報を質問し、人間が構造化入力を返す |
| Knowledge Layer | ルール、事実、ポリシー、RAG 素材、プロセス知識の保存 |
| Learning Layer | 知識更新、workflow 抽象化、pipeline 再利用 |

## 5. メカニズム

### M1: 信頼度ルーティング

```python
if confidence >= threshold:
    execute()
else:
    request_human_input()
```

- 信頼度が高ければ直接実行する。
- 信頼度が低い場合は実行委譲ではなく、情報要求を行う。

### M2: 人間入力の構造化

```json
{
  "intent": "",
  "missing_info": [],
  "decision_rule": "",
  "recommended_action": ""
}
```

- 人間は AI の代わりに仕事をするのではなく、AI が続行するための情報を提供する。

### M3: 情報の標準化

```text
Raw Input -> Parser -> Structured Knowledge
```

### M4: 知識フィードバック

```text
Human Input -> Knowledge Base / Policy Layer -> Future Decisions
```

### M5: Workflow 固化

```text
Successful Execution -> Abstract Workflow -> Reusable Pipeline
```

## 6. データスキーマ

### 6.1 Task Schema

```json
{
  "task_id": "",
  "input": "",
  "context": {},
  "status": ""
}
```

### 6.2 Human Input Schema

```json
{
  "task_id": "",
  "intent": "",
  "structured_data": {},
  "timestamp": ""
}
```

### 6.3 Knowledge Schema

```json
{
  "knowledge_id": "",
  "type": "rule | fact | workflow",
  "content": {},
  "source": "human | system",
  "confidence": 0.0
}
```

これらのスキーマは表示のためではなく、次の三つを成立させるためにあります。

- タスク追跡性
- 人間入力の再利用性
- 機械可読な知識化

## 7. 評価指標

### コア指標

- AI Completion Rate
- Human Intervention Rate
- First Contact Resolution（FCR）
- Knowledge Reuse Rate
- Response Latency
- Knowledge Coverage

### 最適化目標

```text
maximize(AI Completion Rate)
minimize(Human Intervention)
maximize(Knowledge Reuse)
minimize(Response Time)
```

重要なのは、一回のタスク完了ではありません。時間とともに人間依存を減らせるかです。

## 8. 適用シーン

### カスタマーサポート

- AI がユーザーへ返信する。
- ルール不足時は人間へ規則を問い合わせるが、チケット自体は渡さない。
- 人間ルールを構造化する。
- 知識ベースへ反映し、再実行する。

### コンテンツ制作

- AI がコンテンツを生成する。
- 戦略やトーンが不明なときは運用担当に構造化入力を求める。
- その回答はパラメータ、テンプレート、workflow へ変換される。
- 以後のタスクで再利用される。

### EC 運用

- AI が商品、コピー、運用戦略を管理する。
- 人間は方針と制約のみを提供する。
- 人間による直接操作は禁止する。
- すべての操作は AI 経由で実行・記録される。

## 9. 認知モデル

### 三層構造

**Layer 1: Task Layer**  
ユーザーは何を達成したいのか。

**Layer 2: Decision Layer**  
AI は完了できるか。何の情報が足りないか。

**Layer 3: Learning Layer**  
人間入力は将来の判断に再利用できるか。

### 二つの問い

> この行為は AI が学習できる構造へ変換できるか。

> この振る舞いは AI 実行経路を迂回していないか。

## 10. 妥当性条件

次の条件をすべて満たすとき、このフレームワークは有効です。

1. 複数領域で再利用できる
2. システム設計を導ける
3. 問題発生パターンを予測できる
4. 人間依存を継続的に下げられる

もしシステムが「Agent を載せている」だけで、重要な実行を依然として人間に頼っているなら、それは AI Agent First ではありません。

## 11. 一行定義

> AI を唯一の実行主体とし、人間を構造化入力の提供者に限定する自己学習型システム設計パラダイム。
