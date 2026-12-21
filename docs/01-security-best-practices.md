# DevOps Security Best Practices

A practical checklist of security practices to follow across the whole software delivery lifecycle: plan, code, build, test, release, deploy, operate, and monitor.

> **Core idea:** security is everyone's job, it is automated, and it is applied as early as possible ("shift left") while still being enforced at runtime ("shield right").

---

## Table of Contents

1. [Culture and Governance](#1-culture-and-governance)
2. [Planning and Threat Modeling](#2-planning-and-threat-modeling)
3. [Secure Coding](#3-secure-coding)
4. [Source Control Security](#4-source-control-security)
5. [Secrets Management](#5-secrets-management)
6. [CI/CD Pipeline Security](#6-cicd-pipeline-security)
7. [Software Supply Chain Security](#7-software-supply-chain-security)
8. [Security Testing in the Pipeline](#8-security-testing-in-the-pipeline)
9. [Container Security](#9-container-security)
10. [Kubernetes Security](#10-kubernetes-security)
11. [Infrastructure as Code (IaC) Security](#11-infrastructure-as-code-iac-security)
12. [Cloud Security](#12-cloud-security)
13. [Identity and Access Management](#13-identity-and-access-management)
14. [Network Security](#14-network-security)
15. [Data Protection](#15-data-protection)
16. [Logging, Monitoring, and Incident Response](#16-logging-monitoring-and-incident-response)
17. [Compliance and Policy as Code](#17-compliance-and-policy-as-code)
18. [Security Metrics](#18-security-metrics)
19. [Quick Checklist](#19-quick-checklist)

---

## 1. Culture and Governance

- **Shared responsibility:** developers, operations, and security own security together. No "throw it over the wall to security at the end".
- **Security Champions program:** one trained person per team who acts as the first point of contact for security questions.
- **Regular training:** OWASP Top 10, secure coding for your language, cloud security basics, phishing awareness.
- **Written policies:** secure coding standard, vulnerability management SLA, access policy, incident response plan, data classification.
- **Blameless post-mortems** for security incidents so people report problems early.
- **Define vulnerability SLAs**, for example:

| Severity | Fix within |
|----------|-----------|
| Critical | 24–72 hours |
| High | 7 days |
| Medium | 30 days |
| Low | 90 days / next planned release |

## 2. Planning and Threat Modeling

- Add **security requirements** to user stories ("as an attacker I should not be able to…", abuse cases).
- Do **threat modeling** for every new feature or architecture change. Common methods:
  - **STRIDE** — Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege.
  - **PASTA**, **LINDDUN** (privacy), **attack trees**.
- Draw a **data flow diagram** and mark trust boundaries.
- Keep a **risk register** and track mitigations as backlog items.
- Classify data (public, internal, confidential, restricted) and design controls accordingly.

## 3. Secure Coding

- Follow **OWASP Top 10** and **OWASP ASVS** (Application Security Verification Standard).
- **Validate all input** at trust boundaries (allow-lists, type, length, format).
- **Encode output** to prevent XSS; use parameterized queries / ORM to prevent SQL injection.
- **Never roll your own crypto**; use well-known libraries and current algorithms (AES-GCM, SHA-256+, Argon2/bcrypt/scrypt for passwords, TLS 1.2+).
- **Authentication:** MFA, secure session handling, short-lived tokens, account lockout / rate limiting.
- **Authorization:** check on the server for every request; deny by default.
- **Error handling:** no stack traces or internal details shown to users.
- **Least functionality:** remove debug endpoints, sample apps, and unused features before release.
- **Dependency hygiene:** pin versions, remove unused packages, update regularly.
- Use **IDE security plugins** (e.g., SonarLint, Snyk IDE plugin, Semgrep) for instant feedback.

## 4. Source Control Security

- Enforce **SSO + MFA** on GitHub / GitLab / Bitbucket.
- **Branch protection** on `main` / release branches:
  - required pull request reviews (at least 1–2 reviewers)
  - required status checks (tests, SAST, SCA, secret scan) before merge
  - no force push, no direct push
  - **CODEOWNERS** for sensitive paths (auth, crypto, infra, pipelines)
- **Signed commits and tags** (GPG, SSH, or Sigstore gitsign).
- **Pre-commit hooks** for secret scanning and linting (e.g., `gitleaks`, `detect-secrets`, `pre-commit`).
- Enable **push protection / secret scanning** on the platform.
- Review repository access every quarter; remove inactive users and old deploy keys.
- Keep `.gitignore` up to date (`.env`, `*.pem`, `*.key`, `terraform.tfstate`, credentials files).

## 5. Secrets Management

- **Never hard-code secrets** in code, Dockerfiles, IaC, pipeline files, or images.
- Store secrets in a **secrets manager**: HashiCorp Vault, AWS Secrets Manager, Azure Key Vault, GCP Secret Manager, CyberArk Conjur, Doppler, 1Password Secrets Automation.
- In Kubernetes, use **External Secrets Operator**, **Sealed Secrets**, or the **Secrets Store CSI Driver**; enable encryption at rest for etcd.
- Prefer **short-lived, dynamic credentials** (Vault dynamic secrets, cloud IAM roles, OIDC federation from CI to the cloud) over static keys.
- **Rotate** secrets automatically and immediately after any suspected leak.
- **Scan** for leaked secrets in repos, history, images, and logs (Gitleaks, TruffleHog, GitHub secret scanning).
- Mask secrets in CI logs; never `echo` them.

## 6. CI/CD Pipeline Security

The pipeline has the keys to production, so treat it as a production system.

- **Least privilege** for pipeline service accounts and tokens; separate credentials per environment.
- Use **OIDC federation** (GitHub Actions → AWS/Azure/GCP) instead of long-lived cloud keys.
- **Pin third-party actions / plugins** to a full commit SHA, not a mutable tag.
- Use **ephemeral, isolated build runners**; don't run untrusted PR builds on runners that hold secrets.
- Do not expose secrets to builds triggered from forks (`pull_request_target` misuse is a common GitHub Actions hole).
- Protect pipeline definitions with CODEOWNERS and review.
- **Manual approval gates** for production deployments; separation of duties (author ≠ approver).
- **Security gates** that fail the build on critical/high findings (with an exception process).
- **Immutable artifacts:** build once, promote the same artifact (by digest) through dev → staging → prod.
- Keep an **audit log** of who ran/approved which pipeline.
- Harden the CI server itself (Jenkins plugins up to date, no anonymous access, script approval on).

## 7. Software Supply Chain Security

- Generate an **SBOM** (Software Bill of Materials) for every build — formats: **SPDX**, **CycloneDX**. Tools: Syft, CycloneDX tools, Trivy.
- **Sign artifacts and images** (Sigstore **Cosign**, Notary v2 / Notation) and **verify signatures** at deploy time (admission controller).
- Produce **build provenance / attestations** and target **SLSA** levels (Supply-chain Levels for Software Artifacts).
- Use **trusted, private registries / proxies** (Artifactory, Nexus, Harbor, ECR/ACR/GAR) instead of pulling directly from the internet.
- Protect against **dependency confusion and typosquatting**: scoped packages, private registry priority, lockfiles.
- Commit **lockfiles** (`package-lock.json`, `poetry.lock`, `go.sum`, etc.) and verify checksums.
- Automate dependency updates (**Dependabot**, **Renovate**) with tests.
- Watch the **OpenSSF Scorecard** of critical open-source dependencies.

## 8. Security Testing in the Pipeline

| Stage | Test type | What it finds | Example tools |
|-------|-----------|---------------|---------------|
| IDE / pre-commit | Secret scan, lint | Leaked keys, risky patterns | Gitleaks, Semgrep, SonarLint |
| Commit / PR | **SAST** | Bugs in your own code (SQLi, XSS, etc.) | SonarQube, Semgrep, CodeQL, Checkmarx, Fortify |
| Commit / PR | **SCA** | Vulnerable / badly licensed dependencies | Snyk, OWASP Dependency-Check, Dependabot, Mend, Trivy |
| Build | **IaC scan** | Cloud/K8s misconfigurations | Checkov, tfsec/Trivy, KICS, Terrascan |
| Build | **Container image scan** | OS & library CVEs, bad Dockerfile practices | Trivy, Grype, Clair, Docker Scout, Hadolint |
| Test / staging | **DAST** | Runtime web vulnerabilities | OWASP ZAP, Burp Suite, Nuclei |
| Test / staging | **IAST** | Vulnerabilities from inside the running app | Contrast Security, Seeker |
| Test / staging | API security testing | Broken auth, BOLA, mass assignment | ZAP API scan, 42Crunch, StackHawk |
| Periodic | Fuzzing | Crashes, edge-case bugs | OSS-Fuzz, AFL++, libFuzzer, RESTler |
| Periodic | **Penetration test** | Complex / business logic flaws | Manual + Burp, Metasploit |
| Production | **RASP** / runtime | Attacks in progress | Contrast Protect, Falco (infra level) |

Best practices:
- Run fast scans (secrets, SAST incremental, SCA) on every PR; run slow scans (full DAST, fuzzing) nightly.
- **Tune rules** to reduce false positives; developers ignore noisy tools.
- Send all findings to one place (**ASPM** / vulnerability management: DefectDojo, ArmorCode, Snyk, GitHub Advanced Security) and de-duplicate.
- Track findings as tickets with SLA.

## 9. Container Security

- Use **minimal, trusted base images** (distroless, Alpine, Chainguard/Wolfi, UBI-minimal); pin by **digest**.
- **Multi-stage builds** so compilers and build tools don't ship to production.
- Run as a **non-root user** (`USER 10001`); drop all Linux capabilities and add back only what is needed.
- **Read-only root filesystem** where possible.
- No secrets in image layers or `ENV`; check with `docker history`.
- Lint Dockerfiles (**Hadolint**) and scan images (**Trivy**, **Grype**) in CI and continuously in the registry.
- Rebuild images regularly to pick up base-image patches.
- Sign images and only deploy signed images.
- Follow the **CIS Docker Benchmark** (check with `docker-bench-security`).

Example hardened Dockerfile:

```dockerfile
FROM golang:1.23 AS build
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -o /app ./cmd/server

FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=build /app /app
USER nonroot:nonroot
ENTRYPOINT ["/app"]
```

## 10. Kubernetes Security

- **RBAC** with least privilege; avoid `cluster-admin`; no wildcard (`*`) verbs/resources.
- One **service account per workload**; disable token automount when not needed (`automountServiceAccountToken: false`).
- **Pod Security Standards** (`restricted` profile) via Pod Security Admission.
- **SecurityContext:** `runAsNonRoot: true`, `allowPrivilegeEscalation: false`, `readOnlyRootFilesystem: true`, `capabilities: drop: ["ALL"]`, `seccompProfile: RuntimeDefault`.
- **Network Policies**: default deny, then allow only required traffic.
- **Admission control / policy as code**: OPA Gatekeeper or **Kyverno** (block privileged pods, `latest` tags, unsigned images, missing limits).
- **Resource requests and limits** to prevent noisy-neighbour / DoS.
- Encrypt **etcd** and Secrets at rest; restrict access to the API server (private endpoint, authorized networks).
- Keep the cluster and nodes **patched**; use managed services (EKS/AKS/GKE) where possible.
- **Runtime threat detection**: Falco, Sysdig Secure, Aqua, Prisma Cloud, Tetragon.
- Scan the cluster against **CIS Kubernetes Benchmark** (`kube-bench`) and for misconfig (`kubescape`, Trivy operator).
- Enable **audit logging** on the API server.
- Consider a **service mesh** (Istio, Linkerd) for mTLS between services.

Example pod security context:

```yaml
securityContext:
  runAsNonRoot: true
  runAsUser: 10001
  allowPrivilegeEscalation: false
  readOnlyRootFilesystem: true
  capabilities:
    drop: ["ALL"]
  seccompProfile:
    type: RuntimeDefault
```

## 11. Infrastructure as Code (IaC) Security

- Everything (network, IAM, clusters, databases) is defined in code: **Terraform/OpenTofu, CloudFormation, Bicep, Pulumi, Ansible, Helm**.
- IaC goes through the **same PR review and scanning** as application code (Checkov, Trivy/tfsec, KICS, Terrascan).
- **Remote state** with encryption and locking (S3 + DynamoDB, Terraform Cloud, Azure Storage); state files contain secrets — restrict access.
- Use **approved, versioned modules** with secure defaults (encryption on, public access off, logging on).
- Enforce guardrails with **policy as code** (OPA/Conftest, Sentinel, Checkov custom policies).
- Detect **drift** between code and real infrastructure (`terraform plan` on schedule, driftctl-style tools, cloud config rules).
- Prefer **immutable infrastructure**: replace servers rather than patching them by hand.

## 12. Cloud Security

- Understand the **shared responsibility model** of your cloud provider.
- **Organization / account structure**: separate accounts/subscriptions/projects for prod, non-prod, security, logging.
- **Guardrails**: AWS SCPs, Azure Policy, GCP Organization Policies.
- **CSPM** (Cloud Security Posture Management) to continuously find misconfigurations: AWS Security Hub, Microsoft Defender for Cloud, GCP Security Command Center, Wiz, Prisma Cloud, Orca.
- **CNAPP** (Cloud-Native Application Protection Platform) combines CSPM + CWPP + CIEM + IaC scanning.
- Block **public storage buckets** by default; enable encryption everywhere.
- Turn on **CloudTrail / Activity Log / Cloud Audit Logs** in all regions and send to a locked-down log account.
- Enable threat detection: GuardDuty, Defender, Security Command Center threat detection.
- Follow **CIS Benchmarks** for AWS/Azure/GCP and the provider's **Well-Architected security pillar**.

## 13. Identity and Access Management

- **Least privilege** and **role-based / attribute-based access** (RBAC / ABAC).
- **MFA everywhere**, phishing-resistant (FIDO2/WebAuthn) for admins.
- **SSO** via a central identity provider (Okta, Entra ID, Google Workspace, Keycloak).
- **No shared accounts**; no long-lived personal access keys.
- **Just-in-time (JIT) / privileged access management (PAM)** for production access, with approval and session recording.
- **Break-glass accounts** that are monitored and tested.
- **Workload identity** (IRSA / EKS Pod Identity, Azure Workload Identity, GKE Workload Identity, SPIFFE/SPIRE) instead of static keys for services.
- **Access reviews** every quarter; automatic offboarding (joiner-mover-leaver process).

## 14. Network Security

- **Zero Trust**: never trust by network location; authenticate and authorize every request.
- **Segmentation**: separate VPCs/subnets for public, app, and data tiers; private subnets for databases.
- **Security groups / firewalls** with least-open rules; no `0.0.0.0/0` on SSH/RDP — use a bastion, SSM Session Manager, or Identity-Aware Proxy.
- **WAF** in front of web apps and APIs (AWS WAF, Azure WAF, Cloudflare, ModSecurity/Coraza).
- **DDoS protection** (AWS Shield, Azure DDoS Protection, Cloudflare).
- **TLS everywhere**, including internal traffic (mTLS via service mesh).
- **API gateway** with authentication, rate limiting, and schema validation.
- **Egress control**: restrict outbound traffic to known destinations to limit data exfiltration.

## 15. Data Protection

- **Encrypt at rest** (KMS-managed keys, customer-managed keys for sensitive data) and **in transit** (TLS 1.2+).
- **Key management**: central KMS/HSM, key rotation, separation of key admins from data users.
- **Data minimization**: collect and keep only what you need; define retention periods.
- **Mask / tokenize** PII in non-production environments; never copy raw prod data to dev.
- **Backups**: encrypted, tested restores, immutable / offsite copies (ransomware protection), follow 3-2-1 rule.
- **DLP** (Data Loss Prevention) tools for sensitive data detection.

## 16. Logging, Monitoring, and Incident Response

- **Centralized logging** (ELK/OpenSearch, Splunk, Loki, Datadog, cloud-native) with retention that meets compliance.
- Log **security events**: logins, failed logins, permission changes, admin actions, deployments, config changes.
- **Never log secrets or sensitive personal data.**
- Protect logs from tampering (write-once storage, separate account).
- **SIEM** for correlation and alerting (Splunk, Microsoft Sentinel, Elastic Security, Google SecOps, Wazuh).
- **SOAR** for automated response playbooks.
- **Runtime detection** for containers/hosts (Falco, EDR/XDR such as CrowdStrike, SentinelOne, Defender).
- **Incident response plan**: roles, contacts, communication, evidence preservation; run **tabletop exercises** and **game days**.
- Track **MTTD** (mean time to detect) and **MTTR** (mean time to respond/remediate).

## 17. Compliance and Policy as Code

- Map controls to frameworks you need: **ISO 27001, SOC 2, PCI DSS, HIPAA, GDPR, NIST SP 800-53, NIST CSF 2.0, NIST SSDF (SP 800-218), CIS Controls**.
- Automate evidence collection (pipeline logs, scan reports, approvals) — "**compliance as code**".
- Use **policy as code** tools: OPA/Rego, Conftest, Kyverno, HashiCorp Sentinel, Cloud Custodian, AWS Config rules, Azure Policy.
- Continuous compliance dashboards instead of once-a-year audits.

## 18. Security Metrics

Measure to improve:

- Number of open vulnerabilities by severity and age
- **Mean time to remediate (MTTR)** per severity, and % within SLA
- % of repos with SAST/SCA/secret scanning enabled
- % of images signed and scanned before deploy
- Number of secrets detected / leaked
- Deployment frequency and change failure rate (DORA) — security should not kill speed
- % of builds blocked by security gates and false-positive rate
- Patch latency for critical CVEs

## 19. Quick Checklist

- [ ] SSO + MFA on all tools (SCM, CI, cloud, registry)
- [ ] Branch protection + required reviews + CODEOWNERS
- [ ] Pre-commit and server-side secret scanning
- [ ] Secrets in a vault, no static cloud keys in CI (use OIDC)
- [ ] SAST + SCA on every PR
- [ ] IaC scanning on every PR
- [ ] Container image scanning + Dockerfile linting
- [ ] SBOM generated and stored for every build
- [ ] Images/artifacts signed and verified at deploy
- [ ] DAST against staging
- [ ] Kubernetes: RBAC, Pod Security `restricted`, NetworkPolicies, admission policies
- [ ] CSPM enabled on all cloud accounts
- [ ] Centralized logs + SIEM alerts + runtime detection
- [ ] Incident response plan tested in the last 6 months
- [ ] Vulnerability SLAs defined and tracked
- [ ] Quarterly access reviews
- [ ] Annual penetration test + threat model per major feature
