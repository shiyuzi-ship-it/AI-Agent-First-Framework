# AI Agent First Framework

> 一个以 AI 为唯一执行主体、人类仅作为结构化信息输入源的自学习系统设计范式。

## 概述

AI Agent First Framework 不是某个单一的 Agent 产品、SDK 或工作流引擎，而是一套面向 AI 原生系统的设计范式。

它回答的核心问题是：

**当系统的默认执行者不再是人，而是 AI Agent 时，系统应该如何被设计、治理、学习与演化？**

在这个范式里：

- 所有系统输出必须由 AI Agent 生成。
- 人类主要承担信息提供者角色，而不是直接执行者。
- 人类介入不应停留在一次性补洞，而应沉淀为知识、规则或可复用工作流。

---

## 1. 定义（Definition）

**AI Agent First** 是一种系统设计范式：

> 所有系统输出必须由 AI Agent 生成；人类仅作为信息提供者参与，不直接参与任务执行。

这一定义强调的不是“AI 辅助人”，而是“AI 成为默认执行主体，人类成为输入与校正来源”。

---

## 2. 核心原则（Principles）

| 编号 | 原则 | 说明 |
| --- | --- | --- |
| P1 | Execution Monopoly（执行垄断） | 所有对外输出必须由 AI 完成。 |
| P2 | Human as Sensor（人类 = 传感器） | 人类仅提供信息，不直接执行或决策。 |
| P3 | No Bypass（禁止绕过） | 禁止人工绕过 AI 直接操作系统。 |
| P4 | Learning Closure（学习闭环） | 所有人工介入都必须转化为可复用知识。 |

这四条原则共同约束系统形态：

- AI 不是建议生成器，而是执行主体。
- 人类不是流程节点，而是信息源。
- 人工介入不是例外终点，而是学习起点。

---

## 3. 系统结构（System Structure）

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

系统的关键不是“是否调用人工”，而是：

**人工只提供结构化信息，执行路径始终回到 AI。**

---

## 4. 核心模块（Core Components）

| 模块 | 职责 |
| --- | --- |
| Task Layer | 用户请求解析、任务结构化、上下文装配 |
| Agent Execution Layer | LLM 推理、工具调用、Workflow 执行 |
| Decision Layer | 置信度评估、完成性判断、是否发起人工信息请求 |
| Human Query Layer | AI 主动发起问题、人类返回结构化输入 |
| Knowledge Layer | 存储规则、事实、策略、RAG 素材与流程知识 |
| Learning Layer | 更新知识、抽象成功流程、形成可复用 Pipeline |

可以把这六层理解为一个闭环系统：

`任务进入 -> AI 执行 -> 判断缺口 -> 请求信息 -> 再执行 -> 沉淀知识`

---

## 5. 关键机制（Mechanisms）

### M1：置信度决策机制（Routing）

```python
if confidence >= threshold:
    execute()
else:
    request_human_input()
```

核心含义：

- 高置信度任务直接执行。
- 低置信度任务不转交人工执行，而是转为向人工请求信息。

### M2：人类输入结构化机制

```json
{
  "intent": "",
  "missing_info": [],
  "decision_rule": "",
  "recommended_action": ""
}
```

核心含义：

- 人类提供的不是“替 AI 干活”，而是给 AI 提供继续执行所需的信息。

### M3：信息标准化机制

```text
Raw Input -> Parser -> Structured Knowledge
```

核心含义：

- 所有补充输入都要被解析、标准化、归档，避免一次性消费。

### M4：知识回流机制

```text
Human Input -> Knowledge Base / Policy Layer -> Future Decisions
```

核心含义：

- 人工输入必须影响未来决策，否则系统无法真正降低人工依赖。

### M5：Workflow 固化机制

```text
Successful Execution -> Abstract Workflow -> Reusable Pipeline
```

核心含义：

- 一次成功执行不应只是结果，更应成为下一次自动化执行的模板。

---

## 6. 数据结构（Data Schema）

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

这些 Schema 的作用不是做“字段展示”，而是为三个能力提供基础：

- 任务可追踪
- 人工输入可复用
- 知识可被机器消费

---

## 7. 评估指标（Evaluation Metrics）

### 核心指标

- AI Completion Rate
- Human Intervention Rate
- First Contact Resolution（FCR）
- Knowledge Reuse Rate
- Response Latency
- Knowledge Coverage

### 优化目标

```text
maximize(AI Completion Rate)
minimize(Human Intervention)
maximize(Knowledge Reuse)
minimize(Response Time)
```

从框架视角看，最重要的不是单次任务是否完成，而是：

**系统是否随着运行逐步减少对人工的依赖。**

---

## 8. 场景适配（Use Cases）

### 8.1 客服系统

- AI 回复用户。
- 遇到规则缺失时，向人工请求规则而不是转人工代办。
- 将人工规则结构化。
- 回流知识库并触发再执行。

### 8.2 内容生产

- AI 生成内容。
- 对品牌、风格、策略不确定时请求运营输入。
- 将输入转化为参数、模板或工作流。
- 在后续内容任务中持续复用。

### 8.3 电商运营

- AI 管理商品、文案、策略与操作流程。
- 人类只提供策略输入和约束条件。
- 禁止人工直接绕过系统操作商品。
- 所有动作均通过 AI 执行并被记录。

---

## 9. 思维框架（Cognitive Model）

### 三层结构

**Layer 1：任务层**

用户目标是什么？

**Layer 2：决策层**

AI 是否能完成？缺什么信息？

**Layer 3：学习层**

人类输入是否能够沉淀为未来可复用的知识？

### 两个核心判断

**正向判断：**

> 该操作是否可转化为 AI 可学习结构？

**反向判断：**

> 该行为是否绕过 AI 执行路径？

---

## 10. 框架成立条件（Validation）

满足以下条件，即可视为一个有效的 AI Agent First 框架：

1. 可跨场景复用
2. 可指导系统设计
3. 可预测系统问题
4. 可持续降低人类依赖

如果一个系统只是“加了 Agent”，但仍然依赖人工执行关键动作，它并不满足 AI Agent First。

---

## 11. 压缩定义（One-line）

> 一个以 AI 为唯一执行主体、人类仅作为结构化信息输入源的自学习系统设计范式。

---

## 设计边界（What This Framework Is Not）

为了避免误解，这个框架不等同于：

- 一个单独的 Agent 产品
- 一个固定的工作流编排工具
- 一个只强调“减少人力”的自动化口号
- 一个允许人工兜底但不沉淀知识的半自动系统

它强调的是一条更严格的系统约束：

**AI 必须是执行默认值，人工必须被限制为信息输入，并且所有例外都必须进入学习闭环。**

---

## 研究问题（Research Questions）

这个框架适合继续向下展开为以下研究方向：

- 如何定义可操作的“置信度阈值”？
- 人类输入如何标准化为稳定的策略对象？
- 哪些人工介入可以被抽象为 Workflow，哪些只能沉淀为 Policy？
- 如何衡量“知识回流”对完成率的真实提升？
- 如何设计真正可审计的 “No Bypass” 机制？

---

## 仓库定位（Repository Scope）

当前仓库用于沉淀 AI Agent First Framework 的研究与文档。后续可以逐步扩展为：

- 概念文档与理论阐述
- 数据结构与接口草案
- 决策路由与学习闭环样例
- 跨场景案例分析
- 参考实现或实验性原型

如果你准备继续完善这个仓库，下一步最自然的扩展通常是：

1. 增加 `docs/`，拆分原则、机制、指标与案例。
2. 增加 `schemas/`，固化 Task / Human Input / Knowledge 的结构定义。
3. 增加 `examples/`，给出客服、内容、电商三个场景的最小样例。

