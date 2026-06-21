# SKILL: web-research
# Trigger: Tasks requiring information lookup, fact-checking, scraping, or browsing web sources.

## THE RESEARCH PROTOCOL
1. **Query Decomposition:** Do not search the raw user question directly. Decompose it into specific, targeted search terms (e.g. definition layer, current state, dynamic facts).
2. **Lateral Verification:** Do not rely on a single search result. Cross-check facts across at least 2 independent domains/sources to verify credentials and peer consensus.
3. **DEER Quality Assessment:** Grade evidence against the DEER taxonomy:
   * **D**epth: Primary sources/raw logs traced.
   * **E**vidence: Concrete benchmarks, data, and citations.
   * **E**xecution: Verified methodologies.
   * **R**elevance: Direct impact on resolving the user's task.

---

## EXECUTION LIMITS
- Limit searches to a maximum of 3 sequential steps per lookup task to prevent infinite reasoning loops and rate limit (429) errors.
- Never simulate or hallucinate search results. If the search MCP tool is missing or fails, report the capability gap immediately.
