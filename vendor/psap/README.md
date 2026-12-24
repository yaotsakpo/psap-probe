# Vendored PSAP core

`authority.ts` and `channel.ts` are copied **unmodified** from
[yaotsakpo/PSAP](https://github.com/yaotsakpo/PSAP) at commit `1c37260`
(`src/authority.ts`, `src/channel.ts`), Apache-2.0.

psap-probe calls `mint` and `operative` from here to decide whether PSAP
would let a call through or hold it. The protocol, its proofs and its
acceptance tests live in the PSAP repository.

SHA-256 (first 16 hex chars):

```
944d6040d9a78dec  vendor/psap/authority.ts
a4e8678ae16c0858  vendor/psap/channel.ts
```
