## Decide whether you need a decision

Imagine an assistant that locates onboarding instructions. If every request follows the same steps—search the handbook, return the first matching section—a regular workflow is enough. An agent earns its complexity when the *next* step depends on what the previous one discovered. A handbook search might reveal two teams with different policies, making a clarification more useful than a second search.

## Define a narrow tool

Give the assistant a read-only handbook search rather than a general service account. Its inputs can be a team and a query; its outputs can be document identifiers, short passages, and revision dates. Apply access checks inside the tool. A request invented by the model should not grant access that the reader lacks.

| Situation | Allowed next step |
| --- | --- |
| Team is ambiguous | Ask the reader which team they mean |
| A current passage answers the question | Respond with a citation |
| No useful passage after the search budget | Explain the gap and stop |

## Put the stopping rule outside the model

Think of each iteration as a state transition. The controller owns the allowed actions and budget. The following sketch shows the boundary: an unsupported action ends the run instead of being interpreted as a new tool.

```python
def locate_policy(question, choose, search):
    notes = []
    for _ in range(3):
        action = choose(question, notes)
        if action.kind == "clarify":
            return action.question
        if action.kind == "cite" and action.source in notes:
            return action.source
        if action.kind != "search":
            break
        notes.extend(search(action.query))
    return "I couldn't locate a reliable policy. Please ask the handbook owner."
```

Here `search` is already scoped to the current reader. Returning a previously seen source avoids inventing a citation; it still does not guarantee that the source answers the question. That calls for a separate quality check.

## Review the path, not just the answer

Record action types, elapsed time, and document identifiers. Avoid logging private queries or document contents unless the application genuinely needs them and has a retention policy. A short trace can distinguish “the assistant chose the wrong team” from “the index has no onboarding page.”

Test an ambiguous request, an unavailable tool, and an empty handbook. A successful run is not always one that returns an answer: asking a precise question or handing off to a person can be the correct outcome.
