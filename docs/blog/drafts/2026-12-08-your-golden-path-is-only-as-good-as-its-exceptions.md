# Your Golden Path Is Only as Good as Its Exceptions

> Draft date: 2026-12-08
> Domain: Platform Engineering
> Status: Draft
> LinkedIn URL: [to fill after posting]
> Medium URL: [to fill after posting]

---

We built the Rusha platform so teams could deploy to Kubernetes without rebuilding the same delivery plumbing. Golden-path templates, base images, GitOps workflows, secrets management. The standard pattern for secrets was Vault, then External Secrets Operator, then a Kubernetes Secret. It worked for 95% of the services on the platform. Then we added multi-tenant messaging, and the standard pattern put the root of trust for every tenant's messaging plane into a Kubernetes Secret where anyone with namespace read could grab it.

## The problem with golden paths

A golden path is a set of templates and conventions that teams inherit instead of making their own choices. Rusha ships starter templates across data and web stacks, vulnerability-scanned base images that get rebuilt weekly, and a GitOps delivery workflow with drift detection and zero-downtime rollouts. The idea is that a new service gets a working CI/CD pipeline, ingress, TLS, secrets management, and environment isolation without anyone writing the same Helm chart for the tenth time.

This works. Once teams inherited templates and a GitOps workflow instead of assembling delivery plumbing per service, they shipped smaller changes more often and stopped arguing about infrastructure choices. The specific numbers vary by team and I am not going to invent them here; the change in rhythm was visible without a dashboard.

The problem is that golden paths encode the 95% case. They encode the pattern that works for most services most of the time. The 5% case, the exception, is where the standard pattern is not just suboptimal but actively dangerous. And the golden path does not come with an exceptions document.

## The signing key

We added NATS JetStream to the platform for inter-service messaging. Each tenant gets its own NATS account, scoped to its own subject namespace. The operator signing key is what creates and manages those accounts. It is the root of trust for the entire messaging plane. Compromise it and you can impersonate any tenant, read any message, issue credentials for accounts that do not exist.

The standard secret flow on Rusha is this:

```yaml
apiVersion: external-secrets.io/v1beta1
kind: ExternalSecret
metadata:
  name: some-service-secret
spec:
  secretStoreRef:
    name: vault-backend
    kind: SecretStore
  target:
    name: some-service-secret
  data:
    - secretKey: apiKey
      remoteRef:
        key: secrets/some-service/apiKey
```

Vault stores the secret. External Secrets Operator syncs it into a Kubernetes Secret. The pod mounts the Kubernetes Secret. Clean, auditable, automated. This is what every service on the platform does.

When we needed the operator signing key, the standard flow produced this:

```yaml
apiVersion: external-secrets.io/v1beta1
kind: ExternalSecret
metadata:
  name: nats-operator-signing-key
spec:
  secretStoreRef:
    name: vault-backend
    kind: SecretStore
  target:
    name: nats-operator-signing-key
  data:
    - secretKey: signingKey
      remoteRef:
        key: secrets/nats/operator-signing-key
```

Now the signing key sits in a Kubernetes Secret. Anyone with `kubectl get secret` in that namespace owns the messaging plane. It is in etcd backups. It is in log aggregators that scrape Kubernetes API events. It is in disaster recovery snapshots. We followed our own standard and created a security hole.

## Why the standard is wrong here

The standard secret flow is designed for application credentials: API keys, database passwords, service tokens. These secrets are consumed by application code running in a pod. The pod needs them at startup, reads them from the mounted Secret, and uses them for the lifetime of the process. If the Secret is compromised, the blast radius is that one service.

The signing key is different. It is not consumed by application code. It is consumed by the NATS account controller, which runs in a separate process and uses the key to sign JWTs for tenant accounts. The key never needs to be in the pod's filesystem. The controller can read it from Vault directly via the Vault API, use it to sign, and never persist it to disk.

The standard flow optimizes for convenience: every secret follows the same path, every pod mounts the same way, every rotation happens through External Secrets Operator. The exception requires a different path: the controller authenticates to Vault, reads the key, signs, and the key stays in memory.

## What we did instead

We wrote a contract. In the contract-driven engineering protocol we use on Rusha, a contract is a YAML file in the repo that says what we decided, what you cannot do, and how we check. The contract for the signing key looks like this:

```yaml
contract: nats-operator-signing-key
version: 1
rules:
  - id: operator-key-in-vault-only
    statement: >
      The operator signing key is the root of trust for the tenant
      messaging plane. It is stored in Vault and read via the Vault API
      by the account controller. It is never synced to a Kubernetes
      Secret, never written to disk, and never logged.
  - id: operator-key-rotation
    statement: >
      Rotation requires generating a new key in Vault, updating the
      controller, and re-signing all tenant account JWTs. The old key
      is revoked only after all accounts are re-signed.
```

The controller authenticates to Vault using its service account token. Vault's Kubernetes auth backend verifies the token, checks the bound service account and namespace, and returns the signing key. The controller uses it in memory. When the process exits, the key is gone.

No Kubernetes Secret. No etcd backup exposure. No log aggregator scraping. The standard flow is bypassed, and the contract documents exactly why and how.

## What went wrong later

The exception worked. But it created a new operational burden.

Rotation became manual. Every other secret on the platform rotates through External Secrets Operator: you update the value in Vault, ESO syncs it, pods restart, done. The signing key requires a coordinated rotation: generate a new key, update the controller, re-sign every tenant account JWT, distribute the new JWTs, then revoke the old key. Get the order wrong and tenants lose messaging access until you fix it.

We documented the rotation procedure in the contract file, not in a wiki. The contract already has a `rotation` field that names the steps and their order. When a new engineer joins and asks why the signing key does not rotate like everything else, the contract answers. When an AI prompt generates an ExternalSecret for the signing key, the contract is what tells the reviewer to reject it.

The second thing that went wrong: we found a second exception. The TLS certificate authority for the internal ingress controller also should not live in a Kubernetes Secret, for similar reasons. A compromised CA means any attacker can mint valid certificates for any internal service. We added a second contract with the same structure.

Two exceptions out of roughly forty secrets on the platform. Five percent. Exactly the case the golden path does not cover.

## The principle

A golden path that does not document its exceptions is a trap. The standard works for most services, and the 5% case looks exactly like the 95% case until you understand the blast radius. The exceptions need to be written down in the same place the standard is defined, with the same specificity: not "be careful with sensitive secrets" but "this key is stored in Vault and read via the Vault API, never synced to a Kubernetes Secret, never written to disk, never logged." The contract is the exceptions document. Without it, the next engineer, or the next AI prompt, follows the standard and creates a hole.

---

## Diagram

![Standard vs. exception secret flow](./2026-12-08-your-golden-path-is-only-as-good-as-its-exceptions.svg)

---

## LinkedIn version

We built a golden path for secrets on the Rusha platform: Vault, External Secrets Operator, Kubernetes Secret. It worked for 95% of services. Then we added multi-tenant messaging, and the standard pattern put the root of trust for every tenant's messaging plane into a Kubernetes Secret where anyone with namespace read could grab it.

The golden path was correct. It was also wrong for this one key. The fix was not a new tool. It was a contract: a YAML file that says exactly which secrets bypass the standard, why, and what happens instead.

Read the full article: [Medium URL placeholder]

---

## Revision checklist (from docs/writing.md)

- [x] Opening states the stakes within the first 2-3 sentences
- [x] No sentence could move unchanged into an article on another topic
- [x] Every claim of importance carries a fact
- [x] Contrast constructions, groups of three, and signpost phrases are rare and deliberate
- [x] Sentence rhythm is varied; at least one paragraph commits to a view
- [x] Ending adds something; it does not repeat
- [x] Every fact, number, and code example traces to the repos or data.ts
- [x] Would the intended reader say it this way?
- [x] No invented metrics, experiences, or quotes
