# State of MCP migration — 2026-12-21

The MCP revision dated **2026-07-28** removed protocol-level sessions, formalized OAuth 2.1 and deprecated several capabilities. This is a snapshot of how many public servers have followed it.

**41.2% of the 54943 graded endpoints serve the legacy protocol only** — they answer the removed `initialize` handshake and no modern surface responded. A further 20.0% are dual-era: they serve 2026-07-28 *and* keep answering the old handshake, which the revision explicitly permits and this report does not count against them.

**Narrowed to servers that could have migrated** — the 51310 whose repository or registry entry has been touched since 2026-07-28 — 40.3% are still legacy-only. That is the number worth arguing about. The rest of the sample has not been edited since the revision shipped, so it is not evidence of anyone declining to move.

Those two words, "or registry entry", carry a lot. Split by which date the row rests on: of the 4896 dated by a repository push, 24.9% are legacy-only; of the 46414 resting on a registry timestamp, 41.9% are. Some of that gap is composition rather than substance — the registry-dated group has 32.5% whose era could not be determined at all, against 47.1% among the repository-dated — but the stronger signal is also the less flattering one, and it is the half to trust.

## Sample

| | Count |
| --- | --- |
| Registry entries scanned (latest version each) | 101179 |
| …addressable over HTTP (unique endpoints) | 71259 |
| …stdio/local only, not probeable | 28374 |

Of the endpoints probed:

| Outcome | Endpoints | Share |
| --- | --- | --- |
| graded | 54943 | 77.1% |
| answered, but showed no MCP behaviour | 5937 | 8.3% |
| unreachable | 10378 | 14.6% |
| blocked by the SSRF guard | 1 | 0.0% |

Only the graded row is scored below. An endpoint that answers but exposes neither MCP protocol behaviour nor an authentication challenge told us nothing, and counting it as clean is how a snapshot like this ends up claiming the opposite of the truth.

## Which protocol era each server serves

This is the split that matters, and the reason an earlier version of this report overstated the problem. Accepting the legacy handshake is a compatibility choice, not a compliance failure: the revision says a server that wants to serve both kinds of client **MAY** implement both behaviours, and plenty of maintained servers do exactly that because v1 clients are still out there. Only the third row has actually been left behind.

| Era | Servers | Share |
| --- | --- | --- |
| serves 2026-07-28, no legacy handshake | 2570 | 4.7% |
| dual-era: current **and** backwards compatible | 10988 | 20.0% |
| legacy only: no modern surface answered | 22640 | 41.2% |
| answered, but neither era could be confirmed | 18745 | 34.1% |

For reference: 24763 of 54943 graded endpoints (45.1%) carry at least one critical finding, counting the OAuth posture rule alongside the era rules.

## Maintained, or just still listed?

A dead endpoint that returns 200 is indistinguishable from a maintained one that chose not to migrate — unless you can date it. The registry skews heavily toward servers listed once and never touched again, so an aggregate percentage charges the whole ecosystem for what is largely a graveyard. Where a registry entry links a GitHub repository, the table below uses that repository's last push; otherwise it falls back to the date the registry entry itself was last updated. The line is the day the revision shipped, 2026-07-28, rather than a rolling window: a 180-day window was the first attempt and it separated nothing, because 98.6% of the rows carrying a real commit date fell inside it. Both the registry and this revision are too young for that question to mean anything.

| | modern | dual | legacy | unknown | All |
| --- | --- | --- | --- | --- | --- |
| last activity on or after 2026-07-28 | 2536 | 10704 | 20682 | 17388 | 51310 |
| last activity before 2026-07-28 | 32 | 165 | 1421 | 1152 | 2770 |
| repository archived, disabled or gone | 2 | 119 | 537 | 205 | 863 |
| no date could be obtained | 0 | 0 | 0 | 0 | 0 |

Dates came from a repository for 5011 of the graded endpoints (9.1%), from the registry entry for 49932, and could not be had at all for 0.

25336 graded endpoints link a repository, so that is the ceiling on the stronger signal. 20325 of them are counted on the registry timestamp anyway, because the GitHub rate limit was reached mid-run. Nothing went undated — the registry date always fills in — but that many rows rest on the weaker of the two signals. Re-running the dating pass after the limit resets moves them across.

The two dates are not the same claim. A repository push is evidence about the code; a registry `updatedAt` only says when someone last published an entry, which for a server listed once and forgotten is its original publication date. Rows resting on the weaker signal are counted, but the split above is how you can tell how much of the table they hold up.

## Grades

| Grade | Servers | Share |
| --- | --- | --- |
| A | 29550 | 53.8% |
| B | 630 | 1.1% |
| C | 24064 | 43.8% |
| D | 621 | 1.1% |
| F | 78 | 0.1% |

## What is firing

| Rule | Severity | Signal | Servers | Share |
| --- | --- | --- | --- | --- |
| [MCP001](https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning) | critical | Legacy-only: the current revision is not served | 22640 | 41.2% |
| [MCP002](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http) | critical | Session state on the modern surface | 518 | 0.9% |
| [MCP003](https://modelcontextprotocol.io/specification/2026-07-28/server/utilities/logging) | warning | Deprecated logging capability | 895 | 1.6% |
| [MCP004](https://modelcontextprotocol.io/specification/2026-07-28/client/sampling) | warning | Deprecated sampling capability | 3 | 0.0% |
| [MCP005](https://modelcontextprotocol.io/specification/2026-07-28/client/roots) | warning | Deprecated roots capability | 1 | 0.0% |
| [MCP006](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization) | critical | Missing OAuth 2.1 resource-server posture | 2061 | 3.8% |
| [MCP007](https://blog.modelcontextprotocol.io/posts/sdk-betas-2026-07-28/) | warning | TypeScript SDK still on the v1 line | 0 | 0.0% |
| [MCP008](https://modelcontextprotocol.io/specification/2026-07-28/server/discover) | warning | `server/discover` not implemented | 65 | 0.1% |
| [MCP009](https://py.sdk.modelcontextprotocol.io/migration/) | warning | Python SDK still on the v1 line | 0 | 0.0% |
| [MCP010](https://github.com/modelcontextprotocol/rust-sdk) | warning | Rust MCP SDK on a pre-2026-07-28 line | 0 | 0.0% |
| [MCP011](https://blog.modelcontextprotocol.io/posts/sdk-betas-2026-07-28/) | warning | Go MCP SDK not serving the 2026-07-28 revision | 0 | 0.0% |
| [MCP012](https://blog.modelcontextprotocol.io/posts/sdk-betas-2026-07-28/) | warning | C# MCP SDK on a pre-2026-07-28 line | 0 | 0.0% |
| [MCP101](https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning) | info | Dual-era: still accepts the legacy handshake | 10988 | 20.0% |
| [MCP102](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http) | info | Session ids issued to legacy clients only | 664 | 1.2% |

## Method, and what this does not say

Each endpoint got one live probe from [mcp-migration-check](https://github.com/AlpayC/mcp-migration-check). The probe opens as a **modern** client — `server/discover` carrying `io.modelcontextprotocol/protocolVersion` in `_meta` and the required `MCP-Protocol-Version` header — falls back to a modern `tools/list` if that is inconclusive, and only then sends a legacy `initialize` to see whether the old door is still open. Plus a best-effort look for OAuth protected-resource metadata. Nothing destructive, no authentication attempted, 8000 ms timeout, 6 at a time.

- **The registry is not the ecosystem.** It lists servers that registered, and only the ones publishing a remote endpoint appear above at all.
- **Dating uses a labelled fallback.** Where a GitHub repository date is available, the report uses its last push. Otherwise it falls back to the registry entry's `updatedAt`; only a row with neither source is undated. The source split above shows how much of the report rests on each signal.
- **A push is not a release.** A repository touched last week may have had a typo fixed in its README; one untouched for a year may be finished software that works. The date separates *abandoned* from *maintained*, which is a coarser question than *cared for*.
- **A live probe cannot see SDK dependency rules.** MCP007 reads a `package.json`; MCP009 reads Python project metadata or source; MCP010 reads a `Cargo.toml`; MCP011 reads a `go.mod`; MCP012 reads MSBuild project files. A probe has none of them.
- **These rules are not the whole revision.** A server can pass every rule here and still be broken — `resultType`, `subscriptions/listen`, the removal of `ping` and `logging/setLevel`, and the required `Mcp-Method` / `Mcp-Name` headers are not covered.
- **Legacy-only is a claim about what answered, not about what exists.** MCP001 fires when the legacy handshake answers and *no* modern signal did. A server that fails the modern probe for an unrelated reason — a WAF eating an unfamiliar method, a gateway that only routes known paths — lands in that row wrongly. The dual-era row cannot be wrong in the same direction: it needs a positive modern answer.
- **`initialize` support is never counted as drift.** An earlier revision of this report did count it, which inflated the headline: it graded current servers as broken for staying compatible with clients still in the field. MCP101 records that compatibility as an observation worth zero points.
- **Authentication is evidence, not proof of MCP behaviour.** A registered endpoint that returns `401` or `WWW-Authenticate` is graded so its OAuth posture can be inspected, but an unauthenticated probe sees little else. A generic protected endpoint can look the same from the outside.

Rules last verified against the spec: 2026-08-01. Probed 2026-12-21T15:19:13.692Z.
