# Diagrams

All of these are plain fenced code blocks with `mermaid` as the language.
No JavaScript wiring needed — Material for MkDocs ships Mermaid out of the box.

## Flowchart

```mermaid
flowchart LR
    A[Input] --> B{Decision}
    B -- Yes --> C[Process A]
    B -- No  --> D[Process B]
    C --> E[Output]
    D --> E
```

## Sequence

```mermaid
sequenceDiagram
    autonumber
    participant U as User
    participant S as Server
    participant D as Database
    U->>S: Request
    S->>D: Query
    D-->>S: Result
    S-->>U: Response
```

## Pie

```mermaid
pie showData
    title Distribution
    "Category A" : 40
    "Category B" : 30
    "Category C" : 20
    "Category D" : 10
```

## Gantt

```mermaid
gantt
    title Project plan
    dateFormat YYYY-MM-DD
    section Phase 1
    Design       :a1, 2026-01-01, 14d
    Build        :a2, after a1, 21d
    section Phase 2
    Test         :b1, after a2, 10d
    Ship         :milestone, after b1, 0d
```

## State

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Running : start
    Running --> Idle : stop
    Running --> Error : fail
    Error --> Idle : reset
```

## Entity relationship

```mermaid
erDiagram
    USER ||--o{ POST : writes
    POST ||--o{ COMMENT : has
    USER {
        int id
        string email
    }
    POST {
        int id
        string title
        int user_id
    }
```
