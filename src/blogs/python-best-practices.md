## Start with an import job

A nightly job reads a supplier file, normalizes its rows, and writes them to a database. It works with a thousand rows. At a million, it consumes too much memory and occasionally stops halfway through. Before adding workers, draw a boundary around each responsibility: reading input, validating a record, and committing a batch.

## Stream across boundaries

Accept an iterable instead of requiring a list. This lets production code read a file incrementally while tests pass a handful of plain dictionaries. A generator only saves memory if the consumer is incremental too; converting the entire generator to a list at the database boundary undoes the benefit.

```python
def batches(rows, size=250):
    if size < 1:
        raise ValueError("size must be positive")
    batch = []
    for row in rows:
        batch.append(row)
        if len(batch) == size:
            yield batch
            batch = []
    if batch:
        yield batch
```

The final partial batch matters. A test with exactly 250 records would never catch a version that silently dropped the tail. Include empty input, one record, an exact boundary, and a row just past it.

## Choose the commit boundary

A single transaction for the entire file makes recovery simple but may hold locks for too long. Per-row commits keep transactions short but spend most of their time on round trips. A batch gives you a unit to measure, retry, and report.

| Observation | First experiment |
| --- | --- |
| Memory grows with file length | Inspect callers for eager collection |
| Database waits dominate | Measure time per commit at two batch sizes |
| Retries create duplicates | Add a stable source identifier and enforce uniqueness |

Record progress only after the corresponding write succeeds. If progress and records share a database, commit them in the same transaction. Otherwise, design the write to be safe to repeat after a crash.

## Measure before adding concurrency

Run the same representative file for every comparison. Record elapsed time, peak memory, rows accepted, and rows rejected. A faster job that quietly imports fewer records is a regression.

Try one change at a time. If validation dominates, profile the transformation rather than increasing the database connection pool. If commit latency dominates, start with batch size. The point of separating these boundaries is that a measurement now suggests a specific next experiment.
