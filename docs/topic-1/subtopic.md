# Subtopic

A subpage inside Topic 1.

## Code with tabs

=== "Python"

    ```python
    def greet(name: str) -> str:
        return f"hello, {name}"
    ```

=== "JavaScript"

    ```javascript
    const greet = (name) => `hello, ${name}`;
    ```

=== "Rust"

    ```rust
    fn greet(name: &str) -> String {
        format!("hello, {name}")
    }
    ```

## A small diagram

```mermaid
flowchart LR
    A[Input] --> B{Decision}
    B -- Yes --> C[Process A]
    B -- No  --> D[Process B]
    C --> E[Output]
    D --> E
```
