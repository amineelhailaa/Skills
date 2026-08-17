# Developer Hub reference

Use these IDs as stable locators. Fetch each destination before writing because schemas can change.

## Core pages

| Item | Notion ID |
|---|---|
| Developer Hub | `3bf3690d93c581c4aadcfbdd9d12f3d2` |
| AI & MCP Guide | `3bf3690d93c58181ac59cc6ea2593b79` |

The AI & MCP Guide is the live operating contract. Its rules override this snapshot when they differ.

## Data sources

| Destination | Data source | Current title property |
|---|---|---|
| Areas | `collection://9f64aed8-d230-40c7-a51c-205c0f39005c` | `Name` |
| Inbox | `collection://9c007ffb-327f-4395-86e4-a850992c191b` | `Title` |
| Knowledge | `collection://e5734be5-22ec-41f9-93c2-c6998db6dee1` | `Title` |
| Projects | `collection://124cda4d-849d-4338-b92a-2af2c4a07c9b` | `Name` |
| Sources | `collection://7fc59b66-01e1-4790-91d9-04ffad723fb8` | `Title` |
| Engineering Log | `collection://8c2e8336-b75f-4835-a5a2-7a3ca359a3bc` | `Title` |

Do not create records in Notion's built-in Home or My Tasks views as a substitute for these databases.

## Existing Areas

- Software Engineering
- Backend Development
- ServiceNow
- Machine Learning
- DevOps & Tooling
- Career & Portfolio

Search Areas by name and link the matching page. Prefer:

- General language concepts: Software Engineering
- APIs, Spring, Laravel, and server-side systems: Backend Development
- ServiceNow and CSA material: ServiceNow
- Python used for ML, data, or models: Machine Learning
- Docker, Git, Jupyter environments, and tooling: DevOps & Tooling
- Portfolio and career evidence: Career & Portfolio

Use judgment when several Areas apply, and link multiple only when each relation is meaningful.

## Current Knowledge defaults

- New useful but incomplete notes: `Maturity = Seed`
- Reusable and partly tested notes: `Maturity = Growing`
- Unchecked claims: `Review Status = Unverified`
- Currently supported Knowledge types: Concept, How-To, Pattern, Command, Snippet, Reference, FAQ

Always fetch Knowledge before writing instead of relying only on these values.

## Technology vocabulary

Current shared options are Python, Java, PHP, JavaScript, Docker, Git, Jupyter, Laravel, ServiceNow, Notion, and AI & MCP. Use only options returned by the live destination schema. Do not add a new option automatically.
