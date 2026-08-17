---
name: capture-note
description: Save, organize, update, and promote developer notes in AMINE's existing Notion Developer Hub. Use when the user asks to add, save, capture, document, remember, or organize a technical note, AI conversation, concept, command, code snippet, source, debugging session, decision, experiment, study session, or project update in Notion. Also use for requests such as "save this for later," "add this to my knowledge," "log this bug," or "turn this chat into a note."
---

# Capture Note

Use the connected Notion workspace to capture the user's material without requiring a long prompt from them. Work only inside the existing **Developer Hub** system.

## Load the contract

Read [references/developer-hub.md](references/developer-hub.md) before any Notion write. Fetch the live **AI & MCP Guide** and the destination data source before creating or updating a record. Treat the live schema as authoritative if it differs from the reference.

If the Notion tools are unavailable, ask the user to connect Notion and stop before claiming a capture succeeded.

## Interpret the request

Use the current conversation, selected text, supplied link, error output, or attached material as the content to capture. Do not make the user restate material that is already present.

Follow an explicit destination when the user gives one. Otherwise choose automatically:

- Route raw ideas, questions, links, and unfinished material to **Inbox**.
- Route reusable concepts, how-tos, patterns, commands, snippets, references, and FAQs to **Knowledge**.
- Route debugging, experiments, decisions, study sessions, work sessions, and retrospectives to **Engineering Log**.
- Route concrete applications, repositories, outcomes, and project status to **Projects**.
- Create or reuse a **Source** when the capture depends on documentation, a repository, course, book, article, video, community post, or AI conversation.
- Use **Areas** only to classify and relate records. Do not store ordinary notes directly in Areas.

If the request is genuinely ambiguous between a raw capture and permanent knowledge, prefer **Inbox**. Ask a question only when there is no meaningful content to capture or when the answer would materially change or overwrite trusted information.

## Capture workflow

1. Search the likely destination for the topic, claim, command, error signature, project, and source. Use one literal query per search.
2. Fetch promising matches before deciding whether to update or create.
3. Fetch the destination data source and use its exact current property names, relation formats, and allowed select values.
4. Prefer updating or relating the canonical record over creating a duplicate. Never merge unrelated concepts merely because they share a technology.
5. Create one main concept per Knowledge note. Use a searchable, claim-like title such as `Python input() always returns a string`.
6. Link the relevant Area, Technologies, Project, Source, and related records when the evidence supports them. Search for relation targets; do not invent them.
7. Preserve provenance. Reuse an existing Source when it represents the same URL or conversation; otherwise create a Source and link it.
8. Use **Unverified** for knowledge that was not checked against a reliable source. Use **Verified** only after current evidence was actually checked. Set **Needs refresh** for material that may be outdated or contradicted.
9. Protect records marked **Verified** or **Evergreen**. Do not silently replace their claims; propose the change or mark them for refresh.
10. When promoting an Inbox record, link its **Canonical Note** and set the Inbox status to **Promoted** only after the Knowledge note exists.
11. Fetch the created or updated record to confirm its title, properties, relations, and content.
12. Tell the user which database was used, whether a record was created or updated, its review status, and provide its Notion link.

## Content structures

Choose only the sections useful for the material.

### Knowledge

- Summary
- Explanation
- Example or code
- Important behavior and pitfalls
- Related notes and sources

### Inbox

- Raw capture
- Context
- Open questions
- Suggested next step

### Engineering Log

- Context and environment
- Error or decision
- Attempts and observations
- Root cause or rationale
- Fix, outcome, and follow-up

### Project

- Intended outcome
- Scope and repository
- Current status
- Decisions, related knowledge, and next step

## Guardrails

- Never create a new workspace, top-level hub, database, Area, technology option, or schema property unless the user explicitly requests that structural change.
- Never delete or archive records without explicit confirmation.
- Never overwrite unrelated content or strip a page's child pages.
- Keep code, commands, errors, and URLs exact. Summarize surrounding discussion instead of copying noise.
- If a capture would expose secrets, credentials, tokens, or private personal data, omit the sensitive value and warn the user.
- Do not report success until the Notion write and verification fetch succeed.
