# AI Agent First Framework

[中文](./README.zh-CN.md) | [English](./README.en.md) | [日本語](./README.ja.md) | [한국어](./README.ko.md)

- 프로젝트 사이트: [GitHub Pages](https://shiyuzi-ship-it.github.io/AI-Agent-First-Framework/?lang=ko)
- 저장소: [GitHub Repository](https://github.com/shiyuzi-ship-it/AI-Agent-First-Framework)

> AI를 유일한 실행 주체로 두고, 인간을 구조화된 입력 제공자로 제한하는 자기학습형 시스템 설계 패러다임.

## 개요

AI Agent First Framework는 하나의 Agent 제품, SDK, workflow 엔진이 아니다. AI 네이티브 시스템을 위한 설계 패러다임이다.

이 프레임워크가 답하려는 핵심 질문은 다음과 같다.

**시스템의 기본 실행자가 인간이 아니라 AI Agent가 될 때, 시스템은 어떻게 설계되고, 통제되고, 학습하고, 진화해야 하는가?**

이 패러다임에서:

- 모든 대외 출력은 AI Agent가 생성한다.
- 인간은 직접 실행자가 아니라 정보 제공자로 참여한다.
- 인간 개입은 일회성 보정에 머무르지 않고 지식, 규칙, 재사용 가능한 workflow로 전환되어야 한다.

## 1. 정의

**AI Agent First**는 다음과 같은 시스템 설계 패러다임이다.

> 시스템의 모든 출력은 AI Agent가 생성해야 하며, 인간은 정보 제공자로만 참여하고 작업을 직접 수행하지 않는다.

핵심은 “AI가 인간을 보조한다”가 아니라 “AI가 기본 실행 주체가 되고, 인간은 구조화된 보정과 맥락의 공급원이 된다”는 점이다.

## 2. 핵심 원칙

| ID | 원칙 | 설명 |
| --- | --- | --- |
| P1 | Execution Monopoly | 모든 대외 출력은 AI가 수행해야 한다. |
| P2 | Human as Sensor | 인간은 정보만 제공하며 직접 실행하거나 결정하지 않는다. |
| P3 | No Bypass | 인간이 AI를 우회해 시스템을 직접 조작해서는 안 된다. |
| P4 | Learning Closure | 모든 인간 개입은 재사용 가능한 지식으로 전환되어야 한다. |

이 네 가지 원칙은 다음을 의미한다.

- AI는 제안 계층이 아니라 실행 주체다.
- 인간은 프로세스 노드가 아니라 정보 원천이다.
- 개입은 workflow의 끝이 아니라 학습의 시작이다.

## 3. 시스템 구조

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

중요한 것은 인간이 개입하느냐가 아니다. 중요한 것은 다음 한 가지다.

**인간은 구조화된 정보만 제공하고, 실행 경로는 반드시 AI로 되돌아간다.**

## 4. 핵심 구성 요소

| 구성 요소 | 역할 |
| --- | --- |
| Task Layer | 요청 해석, 작업 구조화, 문맥 조립 |
| Agent Execution Layer | LLM 추론, 도구 사용, workflow 실행 |
| Decision Layer | 신뢰도 평가, 완료 가능성 판단, 인간 질의 필요 여부 판단 |
| Human Query Layer | AI가 부족한 정보를 묻고 인간이 구조화된 입력을 반환 |
| Knowledge Layer | 규칙, 사실, 정책, RAG 자료, 프로세스 지식 저장 |
| Learning Layer | 지식 갱신, workflow 추상화, pipeline 재사용 |

## 5. 메커니즘

### M1: 신뢰도 라우팅

```python
if confidence >= threshold:
    execute()
else:
    request_human_input()
```

- 신뢰도가 높으면 바로 실행한다.
- 신뢰도가 낮으면 실행을 넘기는 것이 아니라 정보를 요청해야 한다.

### M2: 인간 입력의 구조화

```json
{
  "intent": "",
  "missing_info": [],
  "decision_rule": "",
  "recommended_action": ""
}
```

- 인간은 AI 대신 일을 하지 않는다.
- AI가 계속 실행하기 위해 필요한 정보를 제공한다.

### M3: 정보 표준화

```text
Raw Input -> Parser -> Structured Knowledge
```

### M4: 지식 환류

```text
Human Input -> Knowledge Base / Policy Layer -> Future Decisions
```

### M5: Workflow 고정화

```text
Successful Execution -> Abstract Workflow -> Reusable Pipeline
```

## 6. 데이터 스키마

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

이 스키마는 단순 표시용이 아니라 다음 세 가지를 가능하게 한다.

- 작업 추적 가능성
- 인간 입력의 재사용 가능성
- 기계가 소비할 수 있는 지식화

## 7. 평가 지표

### 핵심 지표

- AI Completion Rate
- Human Intervention Rate
- First Contact Resolution (FCR)
- Knowledge Reuse Rate
- Response Latency
- Knowledge Coverage

### 최적화 목표

```text
maximize(AI Completion Rate)
minimize(Human Intervention)
maximize(Knowledge Reuse)
minimize(Response Time)
```

중요한 것은 한 번의 작업 완료가 아니라, 시간이 지날수록 인간 의존도를 줄일 수 있는가이다.

## 8. 활용 시나리오

### 고객 지원

- AI가 사용자에게 응답한다.
- 규칙이 없으면 티켓을 넘기지 않고 규칙 자체를 인간에게 요청한다.
- 인간이 준 규칙을 구조화한다.
- 지식 기반을 갱신하고 다시 실행한다.

### 콘텐츠 제작

- AI가 콘텐츠를 생성한다.
- 전략이나 톤이 불명확하면 운영 담당자에게 구조화된 지침을 요청한다.
- 그 입력은 파라미터, 템플릿, workflow가 된다.
- 이후 작업에 재사용된다.

### 커머스 운영

- AI가 상품, 카피, 운영 전략을 관리한다.
- 인간은 정책과 제약만 제공한다.
- 직접 수동으로 상품을 조작하는 것은 금지한다.
- 모든 작업은 AI를 통해 실행되고 기록된다.

## 9. 인지 모델

### 세 개의 층

**Layer 1: Task Layer**  
사용자가 무엇을 달성하려는가?

**Layer 2: Decision Layer**  
AI가 완료할 수 있는가? 어떤 정보가 부족한가?

**Layer 3: Learning Layer**  
인간 입력이 미래 의사결정에 재사용될 수 있는가?

### 두 가지 핵심 질문

> 이 행동을 AI가 학습 가능한 구조로 변환할 수 있는가?

> 이 행동이 AI 실행 경로를 우회하고 있는가?

## 10. 검증 조건

다음을 모두 만족할 때 이 프레임워크는 유효하다.

1. 여러 도메인에서 재사용 가능하다
2. 시스템 설계를 안내할 수 있다
3. 문제 발생 양상을 예측할 수 있다
4. 인간 의존도를 지속적으로 낮출 수 있다

만약 어떤 시스템이 “Agent를 도입했다” 하더라도 핵심 실행을 여전히 인간에게 의존한다면, 그것은 AI Agent First가 아니다.

## 11. 한 줄 정의

> AI를 유일한 실행 주체로 두고, 인간을 구조화된 입력 제공자로 제한하는 자기학습형 시스템 설계 패러다임.
