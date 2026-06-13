# Task Management

Tasks are managed in `brain/tasks/` using markdown files with a simple format.

## File Structure

```
brain/tasks/
├── inbox.md          # New, unprocessed tasks
├── projects.md       # Tasks organized by project
├── reading.md        # Books, articles, courses to consume
└── archive.md        # Completed tasks (move here periodically)
```

## Task Format

Each task is a markdown checkbox with indented metadata:

```markdown
- [ ] Build a new feature
  - status: todo
  - priority: high
  - project: my-brain
  - due: 2026-06-20
  - tags: [feature, important]
```

### Fields

| Field | Values | Description |
|-------|--------|-------------|
| `status` | `inbox`, `todo`, `in-progress`, `done` | Current state |
| `priority` | `high`, `medium`, `low` | Importance level |
| `project` | Any string | Associated project |
| `due` | YYYY-MM-DD | Deadline |
| `tags` | [tag1, tag2] | Classification tags |
| `done` | YYYY-MM-DD | Completion date (for done tasks) |

## Querying Tasks

Use the query script to filter and view tasks:

```bash
# List all pending tasks
node scripts/query-tasks.mjs

# High priority only
node scripts/query-tasks.mjs --priority high

# Filter by project
node scripts/query-tasks.mjs --project my-brain

# Show completed tasks
node scripts/query-tasks.mjs --status done

# Include all tasks (including completed)
node scripts/query-tasks.mjs --all
```

## Workflow

1. **Capture**: Add new tasks to `brain/tasks/inbox.md`
2. **Process**: Move tasks to appropriate files (projects.md, reading.md)
3. **Execute**: Work on tasks, update status to `in-progress`
4. **Complete**: Mark as done, move to `archive.md` periodically

### Example: Adding a Task

```bash
# Add to inbox
echo '- [ ] Research new framework
  - status: inbox
  - priority: medium
  - project: learning
  - tags: [research]' >> brain/tasks/inbox.md
```

### Example: Completing a Task

Change the checkbox and add done date:

```markdown
- [x] Research new framework
  - status: done
  - done: 2026-06-13
  - priority: medium
  - project: learning
  - tags: [research]
```

## Integration with AI

AI agents can read and manage your tasks. Use the `brain` agent in OpenCode:

```
@brain list my high priority tasks
@brain add a task to review PR #123
@brain mark "Research new framework" as done
```
