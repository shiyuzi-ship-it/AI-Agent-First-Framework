window.AAF_CONTENT = {
  zh: {
    htmlLang: "zh-CN",
    title: "AI Agent First Framework",
    description:
      "AI Agent First Framework 是一套系统设计范式：AI 是唯一执行主体，人类只提供结构化输入。",
    hero: {
      kicker: "System Design Paradigm",
      title: "让 AI 成为唯一执行主体。",
      body:
        "AI Agent First Framework 将系统默认执行者从人切换为 AI Agent。人工不再直接执行任务，而是仅在 AI 缺失信息时提供结构化输入，并把这些输入沉淀为知识、规则与可复用 workflow。",
      primary: "查看原则",
      secondary: "阅读文档",
      manifesto: [
        "所有对外输出都必须由 AI 完成。",
        "人类是信息源，不是执行节点。",
        "每一次人工介入都必须进入学习闭环。"
      ]
    },
    principles: {
      kicker: "Core Principles",
      title: "四条原则定义系统边界。",
      items: [
        {
          label: "P1",
          title: "Execution Monopoly",
          body: "所有对外输出必须由 AI 完成。AI 不是建议生成器，而是默认执行主体。"
        },
        {
          label: "P2",
          title: "Human as Sensor",
          body: "人类只负责补充上下文、规则和约束条件，不直接执行任务，也不成为流程兜底。"
        },
        {
          label: "P3",
          title: "No Bypass",
          body: "禁止人工绕过 AI 直接操作系统。任何例外都必须被显式记录、解释并回流。"
        },
        {
          label: "P4",
          title: "Learning Closure",
          body: "人工介入不能停留在一次性补洞，而必须转化为规则、事实或 workflow。"
        }
      ]
    },
    structure: {
      kicker: "System Structure",
      title: "人工只提供信息，执行路径始终回到 AI。",
      mainLabel: "YES PATH",
      mainPath: [
        "Input / Task",
        "AI Agent Execution",
        "Decision Gate",
        "Output",
        "Feedback",
        "Learning Loop"
      ],
      sideLabel: "NO PATH",
      sidePath: [
        "Input / Task",
        "AI Agent Execution",
        "Decision Gate",
        "Human Query",
        "Structured Input",
        "Re-execution",
        "Learning Loop"
      ],
      note:
        "AI Agent First 不是“AI 处理不了就转人工”，而是“AI 处理不了就向人工取信息，再回到 AI 继续执行”。"
    },
    modules: {
      kicker: "Core Modules",
      title: "六层结构构成一个可学习系统。",
      items: [
        {
          title: "Task Layer",
          body: "解析请求、装配上下文、把模糊任务转换为可执行对象。"
        },
        {
          title: "Agent Execution Layer",
          body: "负责 LLM 推理、工具调用和 workflow 执行。"
        },
        {
          title: "Decision Layer",
          body: "评估置信度、完成性与信息缺口，决定是否发起人工信息请求。"
        },
        {
          title: "Human Query Layer",
          body: "由 AI 主动发起问题，人类返回结构化输入，而不是直接代办。"
        },
        {
          title: "Knowledge Layer",
          body: "沉淀规则、事实、策略、RAG 素材和流程知识。"
        },
        {
          title: "Learning Layer",
          body: "把成功执行抽象为可复用 pipeline，并持续更新知识库。"
        }
      ]
    },
    mechanisms: {
      kicker: "Mechanisms",
      title: "关键机制决定它是否真的能降低人工依赖。",
      items: [
        {
          label: "M1",
          title: "置信度路由",
          code: "if confidence >= threshold:\n    execute()\nelse:\n    request_human_input()",
          body: "低置信度并不意味着人工接管，而意味着 AI 先索取信息。"
        },
        {
          label: "M2",
          title: "人类输入结构化",
          code:
            '{\n  "intent": "",\n  "missing_info": [],\n  "decision_rule": "",\n  "recommended_action": ""\n}',
          body: "人类提供的是 AI 继续执行所需的数据，而不是直接完成任务。"
        },
        {
          label: "M3",
          title: "知识回流",
          code: "Human Input -> Knowledge Base / Policy Layer -> Future Decisions",
          body: "人工输入必须影响未来任务，否则系统无法形成真正的学习闭环。"
        }
      ]
    },
    metrics: {
      kicker: "Evaluation",
      title: "评价重点不是完成一次，而是逐步减少人类依赖。",
      coreTitle: "Core Metrics",
      core: [
        "AI Completion Rate",
        "Human Intervention Rate",
        "First Contact Resolution",
        "Knowledge Reuse Rate",
        "Response Latency",
        "Knowledge Coverage"
      ],
      goalTitle: "Optimization Target",
      goal:
        "maximize(AI Completion Rate)\nminimize(Human Intervention)\nmaximize(Knowledge Reuse)\nminimize(Response Time)",
      validationTitle: "Validation",
      validation: [
        "可跨场景复用",
        "可指导系统设计",
        "可预测系统问题",
        "可持续降低人类依赖"
      ]
    },
    docs: {
      kicker: "Documentation",
      title: "继续阅读完整说明。",
      links: [
        {
          label: "中文文档",
          href: "https://github.com/shiyuzi-ship-it/AI-Agent-First-Framework/blob/main/docs/readme/README.zh-CN.md",
          body: "定义、原则、结构、机制、数据结构、评估指标与适用场景。"
        },
        {
          label: "English",
          href: "https://github.com/shiyuzi-ship-it/AI-Agent-First-Framework/blob/main/docs/readme/README.en.md",
          body: "Definition, principles, structure, mechanisms, schemas, metrics, and use cases."
        },
        {
          label: "日本語",
          href: "https://github.com/shiyuzi-ship-it/AI-Agent-First-Framework/blob/main/docs/readme/README.ja.md",
          body: "定義、原則、構造、メカニズム、スキーマ、評価指標、適用シーン。"
        },
        {
          label: "한국어",
          href: "https://github.com/shiyuzi-ship-it/AI-Agent-First-Framework/blob/main/docs/readme/README.ko.md",
          body: "정의, 원칙, 구조, 메커니즘, 스키마, 평가 지표, 활용 시나리오."
        }
      ]
    },
    footer:
      "AI Agent First Framework 将 AI 视为唯一执行主体，将人类限定为结构化输入源，并要求所有人工介入都进入学习闭环。"
  },
  en: {
    htmlLang: "en",
    title: "AI Agent First Framework",
    description:
      "AI Agent First Framework is a system design paradigm in which AI is the only execution subject and humans provide structured input.",
    hero: {
      kicker: "System Design Paradigm",
      title: "Make AI the only execution subject.",
      body:
        "AI Agent First Framework shifts the default executor of a system from humans to AI agents. Humans do not complete the task directly. They only provide structured information when the agent lacks context, then that information is absorbed as knowledge, policy, or reusable workflow.",
      primary: "View Principles",
      secondary: "Read Docs",
      manifesto: [
        "Every external output must be generated by AI.",
        "Humans are information sources, not execution nodes.",
        "Every intervention must enter the learning loop."
      ]
    },
    principles: {
      kicker: "Core Principles",
      title: "Four principles define the boundary of the system.",
      items: [
        {
          label: "P1",
          title: "Execution Monopoly",
          body: "All external outputs must be completed by AI. AI is not an assistant layer. It is the default executor."
        },
        {
          label: "P2",
          title: "Human as Sensor",
          body: "Humans provide missing context, rules, and constraints, but do not execute the task directly."
        },
        {
          label: "P3",
          title: "No Bypass",
          body: "Humans must not bypass AI and operate the system directly. Exceptions have to be explicit and auditable."
        },
        {
          label: "P4",
          title: "Learning Closure",
          body: "Human intervention cannot remain a one-off fix. It must become reusable knowledge, policy, or workflow."
        }
      ]
    },
    structure: {
      kicker: "System Structure",
      title: "Humans provide information only. The execution path always returns to AI.",
      mainLabel: "YES PATH",
      mainPath: [
        "Input / Task",
        "AI Agent Execution",
        "Decision Gate",
        "Output",
        "Feedback",
        "Learning Loop"
      ],
      sideLabel: "NO PATH",
      sidePath: [
        "Input / Task",
        "AI Agent Execution",
        "Decision Gate",
        "Human Query",
        "Structured Input",
        "Re-execution",
        "Learning Loop"
      ],
      note:
        "AI Agent First is not 'AI fails, then hand it to a human'. It is 'AI fails, asks a human for information, and returns to execution itself'."
    },
    modules: {
      kicker: "Core Modules",
      title: "Six layers turn the system into a learning organism.",
      items: [
        {
          title: "Task Layer",
          body: "Parse the request, assemble context, and convert ambiguity into an executable task object."
        },
        {
          title: "Agent Execution Layer",
          body: "Handle LLM reasoning, tool use, and workflow execution."
        },
        {
          title: "Decision Layer",
          body: "Estimate confidence, completion status, and information gaps before deciding whether to query a human."
        },
        {
          title: "Human Query Layer",
          body: "The agent asks for information. The human returns structured input instead of taking over."
        },
        {
          title: "Knowledge Layer",
          body: "Store rules, facts, strategies, retrieval material, and process knowledge."
        },
        {
          title: "Learning Layer",
          body: "Abstract successful execution into reusable pipelines and continuously update the knowledge base."
        }
      ]
    },
    mechanisms: {
      kicker: "Mechanisms",
      title: "These mechanisms decide whether the system can actually reduce human dependence.",
      items: [
        {
          label: "M1",
          title: "Confidence Routing",
          code: "if confidence >= threshold:\n    execute()\nelse:\n    request_human_input()",
          body: "Low confidence should trigger an information request, not a handoff of execution."
        },
        {
          label: "M2",
          title: "Structured Human Input",
          code:
            '{\n  "intent": "",\n  "missing_info": [],\n  "decision_rule": "",\n  "recommended_action": ""\n}',
          body: "The human provides what AI needs to continue, not the final result itself."
        },
        {
          label: "M3",
          title: "Knowledge Feedback",
          code: "Human Input -> Knowledge Base / Policy Layer -> Future Decisions",
          body: "Human input must change future execution quality, otherwise the loop never learns."
        }
      ]
    },
    metrics: {
      kicker: "Evaluation",
      title: "The goal is not to finish once. The goal is to need humans less over time.",
      coreTitle: "Core Metrics",
      core: [
        "AI Completion Rate",
        "Human Intervention Rate",
        "First Contact Resolution",
        "Knowledge Reuse Rate",
        "Response Latency",
        "Knowledge Coverage"
      ],
      goalTitle: "Optimization Target",
      goal:
        "maximize(AI Completion Rate)\nminimize(Human Intervention)\nmaximize(Knowledge Reuse)\nminimize(Response Time)",
      validationTitle: "Validation",
      validation: [
        "Reusable across domains",
        "Able to guide system design",
        "Able to predict system failure modes",
        "Able to reduce human dependence over time"
      ]
    },
    docs: {
      kicker: "Documentation",
      title: "Read the complete explanation.",
      links: [
        {
          label: "中文",
          href: "https://github.com/shiyuzi-ship-it/AI-Agent-First-Framework/blob/main/docs/readme/README.zh-CN.md",
          body: "Definition, principles, structures, mechanisms, schemas, metrics, and scenarios."
        },
        {
          label: "English",
          href: "https://github.com/shiyuzi-ship-it/AI-Agent-First-Framework/blob/main/docs/readme/README.en.md",
          body: "Definition, principles, structures, mechanisms, schemas, metrics, and scenarios."
        },
        {
          label: "日本語",
          href: "https://github.com/shiyuzi-ship-it/AI-Agent-First-Framework/blob/main/docs/readme/README.ja.md",
          body: "Definition, principles, structures, mechanisms, schemas, metrics, and scenarios."
        },
        {
          label: "한국어",
          href: "https://github.com/shiyuzi-ship-it/AI-Agent-First-Framework/blob/main/docs/readme/README.ko.md",
          body: "Definition, principles, structures, mechanisms, schemas, metrics, and scenarios."
        }
      ]
    },
    footer:
      "AI Agent First Framework treats AI as the only execution subject, constrains humans to structured input, and requires every intervention to feed the learning loop."
  },
  ja: {
    htmlLang: "ja",
    title: "AI Agent First Framework",
    description:
      "AI Agent First Framework は、AI を唯一の実行主体とし、人間を構造化入力の提供者に限定するシステム設計パラダイムです。",
    hero: {
      kicker: "System Design Paradigm",
      title: "AI を唯一の実行主体にする。",
      body:
        "AI Agent First Framework は、システムの既定の実行者を人間から AI Agent へ移します。人間はタスクを直接実行せず、AI が不足情報を持つときだけ構造化された入力を提供し、その入力は知識、ポリシー、再利用可能な workflow に変換されます。",
      primary: "原則を見る",
      secondary: "文書を読む",
      manifesto: [
        "外部への出力はすべて AI が行う。",
        "人間は実行ノードではなく情報源である。",
        "すべての介入は学習ループに戻されなければならない。"
      ]
    },
    principles: {
      kicker: "Core Principles",
      title: "四つの原則がシステム境界を定義する。",
      items: [
        {
          label: "P1",
          title: "Execution Monopoly",
          body: "外部への出力はすべて AI が担う。AI は補助ではなく、既定の実行主体である。"
        },
        {
          label: "P2",
          title: "Human as Sensor",
          body: "人間は不足している文脈、ルール、制約を提供するだけで、タスクを直接実行しない。"
        },
        {
          label: "P3",
          title: "No Bypass",
          body: "人間が AI を迂回して直接システムを操作してはならない。例外は明示的かつ監査可能である必要がある。"
        },
        {
          label: "P4",
          title: "Learning Closure",
          body: "人間の介入は一度きりの補修で終わらず、再利用可能な知識、ポリシー、workflow へ変換されなければならない。"
        }
      ]
    },
    structure: {
      kicker: "System Structure",
      title: "人間は情報だけを提供し、実行経路は必ず AI に戻る。",
      mainLabel: "YES PATH",
      mainPath: [
        "Input / Task",
        "AI Agent Execution",
        "Decision Gate",
        "Output",
        "Feedback",
        "Learning Loop"
      ],
      sideLabel: "NO PATH",
      sidePath: [
        "Input / Task",
        "AI Agent Execution",
        "Decision Gate",
        "Human Query",
        "Structured Input",
        "Re-execution",
        "Learning Loop"
      ],
      note:
        "AI Agent First は「AI が失敗したら人間へ渡す」ではなく、「AI が失敗したら人間に情報を求め、その後も AI が実行を続ける」という構造である。"
    },
    modules: {
      kicker: "Core Modules",
      title: "六つの層がシステムを学習する存在に変える。",
      items: [
        {
          title: "Task Layer",
          body: "要求を解析し、文脈を組み立て、曖昧さを実行可能なタスクへ変換する。"
        },
        {
          title: "Agent Execution Layer",
          body: "LLM 推論、ツール利用、workflow 実行を担当する。"
        },
        {
          title: "Decision Layer",
          body: "信頼度、完了可能性、情報欠落を評価し、人間への問い合わせが必要かを判断する。"
        },
        {
          title: "Human Query Layer",
          body: "AI が質問を出し、人間は代行せずに構造化入力を返す。"
        },
        {
          title: "Knowledge Layer",
          body: "ルール、事実、戦略、RAG 素材、プロセス知識を蓄積する。"
        },
        {
          title: "Learning Layer",
          body: "成功した実行を再利用可能な pipeline に抽象化し、知識基盤を更新し続ける。"
        }
      ]
    },
    mechanisms: {
      kicker: "Mechanisms",
      title: "この仕組みが本当に人間依存を減らせるかを決める。",
      items: [
        {
          label: "M1",
          title: "信頼度ルーティング",
          code: "if confidence >= threshold:\n    execute()\nelse:\n    request_human_input()",
          body: "信頼度が低いときに必要なのは実行の委譲ではなく、情報の要求である。"
        },
        {
          label: "M2",
          title: "人間入力の構造化",
          code:
            '{\n  "intent": "",\n  "missing_info": [],\n  "decision_rule": "",\n  "recommended_action": ""\n}',
          body: "人間は最終成果物ではなく、AI が実行を続けるための入力を提供する。"
        },
        {
          label: "M3",
          title: "知識のフィードバック",
          code: "Human Input -> Knowledge Base / Policy Layer -> Future Decisions",
          body: "人間入力が将来の判断品質を変えなければ、学習ループは成立しない。"
        }
      ]
    },
    metrics: {
      kicker: "Evaluation",
      title: "一度の完了ではなく、人間依存を時間とともに減らせるかが重要である。",
      coreTitle: "Core Metrics",
      core: [
        "AI Completion Rate",
        "Human Intervention Rate",
        "First Contact Resolution",
        "Knowledge Reuse Rate",
        "Response Latency",
        "Knowledge Coverage"
      ],
      goalTitle: "Optimization Target",
      goal:
        "maximize(AI Completion Rate)\nminimize(Human Intervention)\nmaximize(Knowledge Reuse)\nminimize(Response Time)",
      validationTitle: "Validation",
      validation: [
        "複数の領域で再利用できる",
        "システム設計を導ける",
        "失敗パターンを予測できる",
        "人間依存を継続的に下げられる"
      ]
    },
    docs: {
      kicker: "Documentation",
      title: "完全な説明を読む。",
      links: [
        {
          label: "中文",
          href: "https://github.com/shiyuzi-ship-it/AI-Agent-First-Framework/blob/main/docs/readme/README.zh-CN.md",
          body: "定義、原則、構造、メカニズム、スキーマ、評価指標、適用シーン。"
        },
        {
          label: "English",
          href: "https://github.com/shiyuzi-ship-it/AI-Agent-First-Framework/blob/main/docs/readme/README.en.md",
          body: "Definition, principles, structures, mechanisms, schemas, metrics, and scenarios."
        },
        {
          label: "日本語",
          href: "https://github.com/shiyuzi-ship-it/AI-Agent-First-Framework/blob/main/docs/readme/README.ja.md",
          body: "定義、原則、構造、メカニズム、スキーマ、評価指標、適用シーン。"
        },
        {
          label: "한국어",
          href: "https://github.com/shiyuzi-ship-it/AI-Agent-First-Framework/blob/main/docs/readme/README.ko.md",
          body: "정의, 원칙, 구조, 메커니즘, 스키마, 평가 지표, 활용 시나리오."
        }
      ]
    },
    footer:
      "AI Agent First Framework は、AI を唯一の実行主体と見なし、人間を構造化入力の提供者に限定し、すべての介入を学習ループへ戻すことを要求する。"
  },
  ko: {
    htmlLang: "ko",
    title: "AI Agent First Framework",
    description:
      "AI Agent First Framework는 AI를 유일한 실행 주체로 두고, 인간을 구조화된 입력 제공자로 제한하는 시스템 설계 패러다임입니다.",
    hero: {
      kicker: "System Design Paradigm",
      title: "AI를 유일한 실행 주체로 둔다.",
      body:
        "AI Agent First Framework는 시스템의 기본 실행자를 인간에서 AI Agent로 전환한다. 인간은 작업을 직접 수행하지 않고, AI가 정보가 부족할 때만 구조화된 입력을 제공하며, 그 입력은 지식, 정책, 재사용 가능한 workflow로 전환된다.",
      primary: "원칙 보기",
      secondary: "문서 읽기",
      manifesto: [
        "모든 대외 출력은 AI가 생성해야 한다.",
        "인간은 실행 노드가 아니라 정보 원천이다.",
        "모든 개입은 학습 루프로 돌아가야 한다."
      ]
    },
    principles: {
      kicker: "Core Principles",
      title: "네 가지 원칙이 시스템의 경계를 정의한다.",
      items: [
        {
          label: "P1",
          title: "Execution Monopoly",
          body: "모든 대외 출력은 AI가 수행해야 한다. AI는 보조 계층이 아니라 기본 실행 주체다."
        },
        {
          label: "P2",
          title: "Human as Sensor",
          body: "인간은 부족한 맥락, 규칙, 제약만 제공하며 작업을 직접 수행하지 않는다."
        },
        {
          label: "P3",
          title: "No Bypass",
          body: "인간이 AI를 우회해 시스템을 직접 조작해서는 안 된다. 예외는 명시적이고 감사 가능해야 한다."
        },
        {
          label: "P4",
          title: "Learning Closure",
          body: "인간 개입은 일회성 보정으로 끝나면 안 되며, 재사용 가능한 지식, 정책, workflow로 전환되어야 한다."
        }
      ]
    },
    structure: {
      kicker: "System Structure",
      title: "인간은 정보만 제공하고, 실행 경로는 항상 AI로 되돌아간다.",
      mainLabel: "YES PATH",
      mainPath: [
        "Input / Task",
        "AI Agent Execution",
        "Decision Gate",
        "Output",
        "Feedback",
        "Learning Loop"
      ],
      sideLabel: "NO PATH",
      sidePath: [
        "Input / Task",
        "AI Agent Execution",
        "Decision Gate",
        "Human Query",
        "Structured Input",
        "Re-execution",
        "Learning Loop"
      ],
      note:
        "AI Agent First는 'AI가 실패하면 사람에게 넘긴다'가 아니라 'AI가 실패하면 사람에게 정보를 요청하고, 다시 AI가 실행을 계속한다'는 구조다."
    },
    modules: {
      kicker: "Core Modules",
      title: "여섯 개의 층이 시스템을 학습하는 유기체로 만든다.",
      items: [
        {
          title: "Task Layer",
          body: "요청을 해석하고, 문맥을 조합하며, 모호한 문제를 실행 가능한 작업 객체로 바꾼다."
        },
        {
          title: "Agent Execution Layer",
          body: "LLM 추론, 도구 호출, workflow 실행을 담당한다."
        },
        {
          title: "Decision Layer",
          body: "신뢰도, 완료 가능성, 정보 공백을 평가해 인간에게 물어볼지 결정한다."
        },
        {
          title: "Human Query Layer",
          body: "AI가 질문하고, 인간은 대행하지 않고 구조화된 입력만 반환한다."
        },
        {
          title: "Knowledge Layer",
          body: "규칙, 사실, 전략, RAG 자료, 프로세스 지식을 저장한다."
        },
        {
          title: "Learning Layer",
          body: "성공한 실행을 재사용 가능한 pipeline으로 추상화하고 지식 기반을 계속 갱신한다."
        }
      ]
    },
    mechanisms: {
      kicker: "Mechanisms",
      title: "이 메커니즘이 실제로 인간 의존도를 줄일 수 있는지를 결정한다.",
      items: [
        {
          label: "M1",
          title: "신뢰도 라우팅",
          code: "if confidence >= threshold:\n    execute()\nelse:\n    request_human_input()",
          body: "신뢰도가 낮을 때 필요한 것은 실행 이관이 아니라 정보 요청이다."
        },
        {
          label: "M2",
          title: "인간 입력의 구조화",
          code:
            '{\n  "intent": "",\n  "missing_info": [],\n  "decision_rule": "",\n  "recommended_action": ""\n}',
          body: "인간은 결과물을 대신 만드는 것이 아니라, AI가 계속 실행할 수 있는 데이터를 제공한다."
        },
        {
          label: "M3",
          title: "지식 환류",
          code: "Human Input -> Knowledge Base / Policy Layer -> Future Decisions",
          body: "인간 입력이 미래 작업의 품질을 바꾸지 못하면 학습 루프는 성립하지 않는다."
        }
      ]
    },
    metrics: {
      kicker: "Evaluation",
      title: "한 번 끝내는 것이 아니라, 시간이 갈수록 인간 의존도를 줄이는 것이 목표다.",
      coreTitle: "Core Metrics",
      core: [
        "AI Completion Rate",
        "Human Intervention Rate",
        "First Contact Resolution",
        "Knowledge Reuse Rate",
        "Response Latency",
        "Knowledge Coverage"
      ],
      goalTitle: "Optimization Target",
      goal:
        "maximize(AI Completion Rate)\nminimize(Human Intervention)\nmaximize(Knowledge Reuse)\nminimize(Response Time)",
      validationTitle: "Validation",
      validation: [
        "다양한 도메인에 재사용 가능",
        "시스템 설계를 안내할 수 있음",
        "시스템 실패 문제를 예측할 수 있음",
        "인간 의존도를 지속적으로 낮출 수 있음"
      ]
    },
    docs: {
      kicker: "Documentation",
      title: "전체 설명 읽기.",
      links: [
        {
          label: "中文",
          href: "https://github.com/shiyuzi-ship-it/AI-Agent-First-Framework/blob/main/docs/readme/README.zh-CN.md",
          body: "정의, 원칙, 구조, 메커니즘, 스키마, 평가 지표, 활용 시나리오."
        },
        {
          label: "English",
          href: "https://github.com/shiyuzi-ship-it/AI-Agent-First-Framework/blob/main/docs/readme/README.en.md",
          body: "Definition, principles, structures, mechanisms, schemas, metrics, and scenarios."
        },
        {
          label: "日本語",
          href: "https://github.com/shiyuzi-ship-it/AI-Agent-First-Framework/blob/main/docs/readme/README.ja.md",
          body: "定義、原則、構造、メカニズム、スキーマ、評価指標、適用シーン。"
        },
        {
          label: "한국어",
          href: "https://github.com/shiyuzi-ship-it/AI-Agent-First-Framework/blob/main/docs/readme/README.ko.md",
          body: "정의, 원칙, 구조, 메커니즘, 스키마, 평가 지표, 활용 시나리오."
        }
      ]
    },
    footer:
      "AI Agent First Framework는 AI를 유일한 실행 주체로 보고, 인간을 구조화된 입력 제공자로 제한하며, 모든 개입이 학습 루프로 환류되도록 요구한다."
  }
};
