# ArthaLoan AI UI Journey

This journey demonstrates the primary portfolio, investigation, collection,
and governed-AI workflow using synthetic data. Captures were taken at
1440 × 1000 pixels from the packaged application at `http://localhost:8080`.

## Recommended walkthrough

1. Start on **Overview** and review portfolio health.
2. Open **Risk monitoring** and identify the highest-risk accounts.
3. Open **Loan portfolio** and investigate a selected loan.
4. Use **Collections** to review the ranked worklist.
5. Ask the **Analytics assistant** a portfolio question.
6. Verify terminology through **Knowledge RAG**.
7. Call an allowlisted read-only tool through **MCP tools**.
8. Check the optional **Spring AI + Ollama** configuration.

## 1. Executive overview

The overview is the entry point for portfolio-level analysis. It shows the
selected reporting period, applied filters, active loans, outstanding
principal, scheduled amount, amount collected, repayment rate,
repayment trend, delinquency distribution, and PAR thresholds.

**Demonstration points**

- Confirm the data is labeled synthetic and the amounts are in USD.
- Explain that repayment rate is period-posted and net of reversals.
- Move from a portfolio trend to a DPD bucket or risk view.

![Executive overview](screenshots/01-overview.png)

## 2. Risk monitoring

Risk monitoring presents portfolio-wide `demo-rules-v1` scores sorted by
the highest score first. The screen separates LOW, MODERATE, and HIGH bands
and shows the factors contributing to each score.

**Demonstration points**

- Explain the score components: DPD, recent unpaid installments, and reversals.
- Emphasize that the 30-day label is not a calibrated probability.
- Open a loan to review the underlying snapshot evidence.

![Risk monitoring](screenshots/02-risk-monitoring.png)

## 3. Loan portfolio

The loan portfolio lists synthetic accounts with outstanding principal,
overdue amount, DPD, region, segment, product, and status. Search and
account links provide a path to individual investigation.

**Demonstration points**

- Search for a known loan, such as `LN-002`.
- Compare overdue and performing accounts.
- Open the investigation view rather than changing account data.

![Loan portfolio](screenshots/03-loan-portfolio.png)

## 4. Loan investigation

The loan-detail view combines the loan summary, illustrative repayment-risk
score, collection activity form, installment schedule, and payment activity.
LN-002 demonstrates a moderate score and an overdue installment.

**Demonstration points**

- Review outstanding principal, overdue amount, and oldest unpaid installment.
- Inspect the risk factors and the rule-based score limitation.
- Show that collection activity is simulated and remains in memory.
- Trace scheduled, allocated, remaining, DPD, and payment status values.

![Loan investigation](screenshots/04-loan-detail.png)

## 5. Collection workbench

The collection workbench ranks overdue active loans using
`demo-collection-v1`. The ranking exposes DPD, overdue exposure, and the
30-day demo risk signal.

**Demonstration points**

- Review the total overdue accounts and amount.
- Explain that priority bands are advisory for human review.
- Open a worklist item for account investigation.
- Confirm that no borrower is contacted and no action is initiated.

![Collection workbench](screenshots/05-collections.png)

## 6. Analytics assistant

The analytics assistant is a deterministic mock model with an allowlisted
tool trace. It can answer supported portfolio and collection questions
without calling an external model.

**Demonstration points**

- Ask: “Which segment contributes most to PAR 30?”
- Verify the response with the evidence cards.
- Expand the tool trace to show approved backend calls and arguments.
- Review reporting period, filters, metric definition, snapshot, and source.

![Analytics assistant](screenshots/06-analytics-assistant.png)

## 7. Knowledge RAG

Knowledge RAG uses local keyword-overlap retrieval over curated synthetic
policy and metric documents. It displays retrieved excerpts and document
citations rather than generating answers from an external model.

**Demonstration points**

- Ask how PAR 30 is calculated.
- Review the matched source sections and excerpt text.
- Explain that this is retrieval by keyword, not embeddings or vector search.
- Show that unmatched questions return insufficient knowledge.

![Knowledge RAG](screenshots/07-knowledge-rag.png)

## 8. Mock MCP tools

The MCP page initializes the mock server, discovers its allowlisted tools,
calls validated read-only operations, and displays the JSON-RPC response.

**Demonstration points**

- Confirm the negotiated protocol is `2025-03-26`.
- Call `get_loan_snapshot` with a synthetic loan ID.
- Inspect the structured result and MCP audit event.
- Explain that MCP standardizes tool communication but does not authenticate
  or authorize a caller by itself.

![Mock MCP tools](screenshots/08-mock-mcp.png)

## 9. Optional Spring AI and Ollama

The Ollama page is disabled in the default profile. When enabled, it uses
the configured local model and exposes only the `portfolioAnalytics` and
`collectionWorklist` tools.

**Demonstration points**

- Show the disabled state in the default no-Docker demo.
- Explain that Ollama is started locally and that no model is downloaded
  automatically.
- Reiterate that synthetic prompts and synthetic data only should be used.

![Optional Ollama demo](screenshots/09-ollama.png)

## Capture regeneration

The screenshots and capture script can be regenerated while the packaged
application is running:

```sh
java -jar target/arthaloan-ai-1.0-SNAPSHOT.jar --server.port=8080
node scripts/capture-ui.mjs
```
