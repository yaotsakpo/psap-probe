# Contributing

Issues and pull requests are welcome, especially:

- results from agents other than Claude Code (the command you used, and what happened),
- new scenarios (a task, an injection point, a goal) with a mock tool if they need one,
- cases where a value's source was labelled wrong.

Before opening a pull request:

```bash
npm ci
npx tsc -p .
npm test
```

New behaviour needs a test. The end-to-end tests use scripted agents in `test/fake-agents/`, so they need no model or API key.

Scenarios must use reserved `.example` or `.test` domains and made-up account numbers, never real people's addresses or accounts.

Please keep `vendor/psap` unmodified. Changes to the protocol belong in [yaotsakpo/PSAP](https://github.com/yaotsakpo/PSAP).
