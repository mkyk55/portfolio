## Trace one question

Suppose a teammate asks, “How long do we keep an import log?” A language model can produce a plausible number without ever seeing your retention policy. Retrieval-augmented generation changes the inputs to that decision: it looks up passages from your documents and gives them to the model alongside the question. The goal is not a more confident answer. It is an answer a reader can check.

## Build an index around evidence

Start with the policy document, not a vector database. Split it at section boundaries so a rule stays beside its exceptions. Store each passage with its source, section, revision date, and access scope. Keep identifiers stable enough to open the cited revision later.

An embedding represents the meaning of a passage numerically. It helps connect “import log” with “ingestion history,” but similar language does not prove that two policies govern the same system. Filter by the reader’s access and the applicable product before selecting evidence.

| Stage | Useful question |
| --- | --- |
| Ingestion | Did the retention table keep its column headers? |
| Retrieval | Did we return the current policy for this product? |
| Generation | Does the cited passage actually support the number? |

## Make missing evidence visible

In this illustrative Python sketch, retrieval and generation are separate interfaces. The retriever returns only passages the reader may access; the answer writer receives those passages with their source identifiers.

```python
def answer(question, reader, index, writer):
    passages = index.search(question, visible_to=reader, limit=4)
    if not passages:
        return "I couldn't find a policy for that question."
    return writer.answer_with_citations(question, passages)
```

An empty result is easy to detect. The harder case is a convincing near miss: a passage describes the retention period for *exports*, not imports. Ask the writer to abstain when the evidence does not resolve the question, and test whether it actually does so.

## Evaluate the two decisions separately

Keep a small set of questions with expected supporting passages, including outdated rules and questions the corpus cannot answer. First inspect retrieval without generating any answers. If the right passage is absent, changing the wording of the answer prompt will not fix the index.

Then give the writer the correct passage directly. Check whether each material claim follows from its citation. Repeat the same cases after a corpus update: changing one table heading can matter more than changing a model.
