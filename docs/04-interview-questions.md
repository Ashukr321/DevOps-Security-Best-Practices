# DevSecOps Interview Questions

Questions grouped by topic and level (🟢 Beginner · 🟡 Intermediate · 🔴 Advanced). Short model answers are given for the key questions; use them as a starting point and add your own real-world examples.

---

## Table of Contents

1. [Fundamentals](#1-fundamentals)
2. [Secure SDLC and Threat Modeling](#2-secure-sdlc-and-threat-modeling)
3. [Application Security (OWASP)](#3-application-security-owasp)
4. [Security Testing: SAST, DAST, SCA, IAST](#4-security-testing-sast-dast-sca-iast)
5. [CI/CD Pipeline Security](#5-cicd-pipeline-security)
6. [Secrets Management](#6-secrets-management)
7. [Software Supply Chain](#7-software-supply-chain)
8. [Containers and Docker](#8-containers-and-docker)
9. [Kubernetes Security](#9-kubernetes-security)
10. [Infrastructure as Code and Policy as Code](#10-infrastructure-as-code-and-policy-as-code)
11. [Cloud Security](#11-cloud-security)
12. [IAM, Network, and Zero Trust](#12-iam-network-and-zero-trust)
13. [Cryptography and Data Protection](#13-cryptography-and-data-protection)
14. [Monitoring, Logging, and Incident Response](#14-monitoring-logging-and-incident-response)
15. [Compliance and Governance](#15-compliance-and-governance)
16. [Scenario-Based Questions](#16-scenario-based-questions)
17. [Behavioral Questions](#17-behavioral-questions)

---

## 1. Fundamentals

1. 🟢 **What is DevSecOps?**
   > Integrating security into every stage of the DevOps lifecycle, automated in pipelines, with security as a shared responsibility of dev, ops, and security teams.
2. 🟢 **What is the difference between DevOps and DevSecOps?**
   > DevOps focuses on speed and reliability of delivery. DevSecOps adds security continuously (shift left + shield right) instead of a security review at the end. See [02-devops-vs-devsecops.md](02-devops-vs-devsecops.md).
3. 🟢 **What does "shift left" mean? What is "shift right" / "shield right"?**
   > Shift left: move security checks earlier (design, code, build) where fixes are cheaper. Shift/shield right: keep testing and protecting in production (monitoring, runtime protection, chaos/security game days).
4. 🟢 What are the main benefits of DevSecOps?
5. 🟢 What is the CIA triad?
   > Confidentiality, Integrity, Availability — the three core goals of information security.
6. 🟢 What is the principle of least privilege?
7. 🟢 What is defense in depth?
8. 🟡 What are the biggest challenges when adopting DevSecOps in an organization, and how would you solve them?
9. 🟡 What is a Security Champions program?
10. 🟡 Which metrics would you use to measure DevSecOps success?
    > Vulnerability MTTR by severity, % within SLA, scan coverage, open vulns by age, secrets leaked, false-positive rate, plus DORA metrics to show security doesn't slow delivery.
11. 🔴 How would you measure the security maturity of an organization? (OWASP SAMM, BSIMM, OWASP DSOMM)

## 2. Secure SDLC and Threat Modeling

1. 🟢 What is a Secure SDLC?
2. 🟢 **What is threat modeling and when do you do it?**
   > A structured way to find what can go wrong in a design (assets, entry points, trust boundaries, threats, mitigations). Do it during design and whenever architecture changes significantly.
3. 🟡 **Explain STRIDE.**
   > Spoofing (authentication), Tampering (integrity), Repudiation (non-repudiation/logging), Information disclosure (confidentiality), Denial of service (availability), Elevation of privilege (authorization).
4. 🟡 What is the difference between STRIDE, PASTA, and DREAD?
5. 🟡 What are abuse cases / misuse cases?
6. 🟡 What is a trust boundary in a data flow diagram?
7. 🔴 How do you integrate threat modeling into an agile sprint without slowing the team?
8. 🔴 What is NIST SSDF (SP 800-218)?

## 3. Application Security (OWASP)

1. 🟢 **What is the OWASP Top 10? Name some items.**
   > A ranked list of the most critical web app risks. 2021 list: Broken Access Control, Cryptographic Failures, Injection, Insecure Design, Security Misconfiguration, Vulnerable and Outdated Components, Identification and Authentication Failures, Software and Data Integrity Failures, Security Logging and Monitoring Failures, SSRF. (Check the latest edition before interviews — OWASP updates it every few years.)
2. 🟢 What is SQL injection and how do you prevent it?
   > Untrusted input changes a SQL query. Prevent with parameterized queries / prepared statements, ORM, input validation, and least-privileged DB accounts.
3. 🟢 What is XSS? Types? Prevention?
   > Stored, reflected, DOM-based. Prevent with context-aware output encoding, frameworks that auto-escape, Content Security Policy, input validation.
4. 🟢 What is CSRF and how do you prevent it?
5. 🟡 What is SSRF and why is it dangerous in the cloud?
   > Server is tricked into requesting internal URLs, e.g. cloud metadata endpoint (169.254.169.254) to steal credentials. Mitigate with allow-lists, blocking metadata access, IMDSv2 on AWS, egress controls.
6. 🟡 What is the difference between authentication and authorization?
7. 🟡 What is broken object level authorization (BOLA / IDOR)?
8. 🟡 What is the OWASP API Security Top 10?
9. 🟡 What is OWASP ASVS?
10. 🟡 How do JWTs work, and what are common JWT security mistakes? (`alg: none`, weak secrets, no expiry, storing in localStorage, not validating audience/issuer)
11. 🔴 What is insecure deserialization?
12. 🔴 Explain OAuth 2.0 vs OpenID Connect. What is PKCE?

## 4. Security Testing: SAST, DAST, SCA, IAST

1. 🟢 **What is SAST? Give examples.**
   > Static analysis of source/bytecode without running it. SonarQube, Semgrep, CodeQL, Checkmarx, Fortify.
2. 🟢 **What is DAST? Give examples.**
   > Black-box testing of a running app by sending attacks. OWASP ZAP, Burp Suite, Nuclei.
3. 🟢 **What is SCA?**
   > Finds known-vulnerable and badly licensed open-source dependencies. Snyk, OWASP Dependency-Check, Trivy, Dependabot.
4. 🟡 **Compare SAST vs DAST vs IAST vs RASP.**

   | | SAST | DAST | IAST | RASP |
   |---|---|---|---|---|
   | Needs running app | No | Yes | Yes (with agent) | Yes (prod) |
   | View | White-box | Black-box | Grey-box | Inside app |
   | Stage | Code/build | Test/staging | Test | Production |
   | Pros | Early, exact line | Real exploitable issues, language-agnostic | Low false positives | Blocks attacks live |
   | Cons | False positives | Late, no code location | Agent/language dependent | Performance, vendor lock-in |

5. 🟡 How do you handle false positives from security scanners?
6. 🟡 Where in the pipeline do you run each scan, and should they block the build?
   > Fast scans (secrets, SAST, SCA) on every PR; image/IaC scans at build; DAST on staging; block on critical/high with an exception/waiver process, start in report-only mode.
7. 🟡 What is the difference between a vulnerability scan and a penetration test?
8. 🟡 What is fuzzing?
9. 🔴 How do you prioritize thousands of vulnerabilities? (CVSS + EPSS + CISA KEV + reachability + exposure + asset criticality)
10. 🔴 What is reachability analysis in SCA?

## 5. CI/CD Pipeline Security

1. 🟢 What is CI/CD?
2. 🟡 **How do you secure a CI/CD pipeline?**
   > Least-privilege pipeline credentials, OIDC instead of static keys, secrets from a vault, pinned third-party actions/plugins by SHA, ephemeral isolated runners, protected branches and pipeline files, approval gates for prod, signed artifacts, audit logs, harden the CI server.
3. 🟡 Why should you pin GitHub Actions to a commit SHA instead of a tag?
   > Tags are mutable; a compromised action author can move a tag to malicious code (e.g., the tj-actions/changed-files incident in 2025).
4. 🟡 What is the risk of `pull_request_target` in GitHub Actions?
5. 🟡 What are security gates / quality gates?
6. 🟡 What is OIDC federation in CI and why is it better than access keys?
   > CI gets a short-lived signed token, exchanges it for temporary cloud credentials scoped to that repo/branch. No long-lived secret to leak or rotate.
7. 🟡 What is "build once, deploy many"?
8. 🔴 What is the OWASP Top 10 CI/CD Security Risks list? Name a few. (Insufficient flow control, inadequate IAM, dependency chain abuse, poisoned pipeline execution, insufficient credential hygiene…)
9. 🔴 What is Poisoned Pipeline Execution (PPE)?
10. 🔴 How do you secure self-hosted runners?

## 6. Secrets Management

1. 🟢 Why should secrets not be stored in Git?
2. 🟢 **A developer pushed an AWS key to a public repo. What do you do?**
   > 1) Revoke/rotate the key immediately (deleting the commit is not enough — bots scan GitHub in seconds). 2) Check CloudTrail for misuse. 3) Remove from history (git filter-repo / BFG) and force push if needed. 4) Root-cause: add pre-commit + push protection, move to vault/OIDC. 5) Post-mortem.
3. 🟡 What tools do you use for secrets management? (Vault, AWS Secrets Manager, Azure Key Vault, GCP Secret Manager, SOPS)
4. 🟡 What are dynamic secrets in Vault?
5. 🟡 How do you manage secrets in Kubernetes? Are Kubernetes Secrets secure by default?
   > No — they are base64-encoded, not encrypted, unless etcd encryption at rest is enabled. Use RBAC, encryption at rest, and External Secrets Operator / Sealed Secrets / CSI driver.
6. 🟡 How do you rotate secrets without downtime?
7. 🔴 How does Vault authenticate a Kubernetes pod? (Kubernetes auth method using service account token)

## 7. Software Supply Chain

1. 🟢 **What is an SBOM?**
   > A machine-readable inventory of all components and versions in software. Formats: SPDX, CycloneDX. Helps answer "are we affected?" fast (e.g., Log4Shell).
2. 🟡 What is SLSA? Describe its levels.
3. 🟡 How do you sign and verify container images? (Cosign / Sigstore, verify with Kyverno or Gatekeeper at admission)
4. 🟡 What is dependency confusion? Typosquatting?
5. 🟡 What is the difference between SBOM and VEX?
6. 🔴 Explain the SolarWinds, Codecov, Log4Shell, or xz-utils incidents and what controls would have helped.
7. 🔴 What is build provenance / in-toto attestation?
8. 🔴 What is keyless signing in Sigstore (Fulcio, Rekor)?

## 8. Containers and Docker

1. 🟢 What is the difference between a container and a VM from a security point of view?
2. 🟢 **How do you secure a Docker image?**
   > Minimal/distroless base pinned by digest, multi-stage builds, non-root user, no secrets in layers, scan with Trivy/Grype, lint with Hadolint, sign, rebuild regularly.
3. 🟢 Why should containers not run as root?
4. 🟡 What is the difference between `COPY` and `ADD`? Which is safer?
5. 🟡 What are Linux capabilities, namespaces, and cgroups?
6. 🟡 What is a container escape? How do you reduce the risk?
7. 🟡 What is the danger of mounting `/var/run/docker.sock` into a container?
8. 🟡 What are seccomp, AppArmor, and SELinux?
9. 🔴 What are rootless containers? What are gVisor and Kata Containers?

## 9. Kubernetes Security

1. 🟢 What is RBAC in Kubernetes? Role vs ClusterRole?
2. 🟡 **How do you secure a Kubernetes cluster?**
   > RBAC least privilege, Pod Security Standards (restricted), NetworkPolicies default-deny, admission control (Kyverno/Gatekeeper), etcd encryption, private API server, image signing + scanning, resource limits, audit logs, runtime detection (Falco), CIS benchmark (kube-bench), regular upgrades.
3. 🟡 What are Pod Security Standards (privileged, baseline, restricted)? What replaced PodSecurityPolicy?
4. 🟡 What is a NetworkPolicy? What happens if none exist?
   > Without policies, all pods can talk to all pods. Start with default-deny ingress/egress and allow only what's needed (needs a CNI that enforces them, e.g., Calico, Cilium).
5. 🟡 What is an admission controller? Validating vs mutating?
6. 🟡 Kyverno vs OPA Gatekeeper?
7. 🟡 What is a ServiceAccount and why disable automount of its token?
8. 🔴 How does Falco detect threats?
9. 🔴 How would you detect and respond to a compromised pod?
10. 🔴 What is a service mesh and how does it provide mTLS?

## 10. Infrastructure as Code and Policy as Code

1. 🟢 What is Infrastructure as Code?
2. 🟡 How do you secure Terraform? (remote encrypted state with locking, no secrets in code, scanning with Checkov/Trivy, approved modules, plan review, least-privileged provider credentials)
3. 🟡 Why is the Terraform state file sensitive?
4. 🟡 What is configuration drift and how do you detect it?
5. 🟡 **What is policy as code? Give examples.**
   > Security/compliance rules written as code and enforced automatically: OPA/Rego, Conftest, Kyverno, Sentinel, Cloud Custodian, Azure Policy.
6. 🔴 Write (or describe) an OPA/Kyverno policy that blocks images with the `latest` tag.
7. 🔴 What is immutable infrastructure and why is it more secure?

## 11. Cloud Security

1. 🟢 **What is the shared responsibility model?**
   > Provider secures the cloud (hardware, hypervisor, facilities); the customer secures what's in the cloud (data, IAM, configuration, OS/apps depending on IaaS/PaaS/SaaS).
2. 🟡 What are the most common cloud misconfigurations? (public buckets, over-permissive IAM, open security groups, no logging, unencrypted storage, exposed metadata)
3. 🟡 What is CSPM, CWPP, CIEM, CNAPP?
4. 🟡 How do you secure an S3 bucket / Azure Blob / GCS bucket?
5. 🟡 What are AWS SCPs / Azure Policy / GCP Org Policies used for?
6. 🟡 What is IMDSv2 and why does it matter?
7. 🔴 How do you design a multi-account landing zone with security in mind?
8. 🔴 How would you investigate suspicious API activity in AWS? (CloudTrail, GuardDuty, Athena queries, Detective)

## 12. IAM, Network, and Zero Trust

1. 🟢 What is MFA and why is phishing-resistant MFA better?
2. 🟡 RBAC vs ABAC?
3. 🟡 What is Just-in-Time access / PAM?
4. 🟡 **What is Zero Trust?**
   > "Never trust, always verify": every request is authenticated, authorized, and encrypted regardless of network location; least privilege; assume breach; continuous verification.
5. 🟡 What is workload identity (IRSA, Workload Identity, SPIFFE)?
6. 🟡 What is a WAF and what can't it protect against?
7. 🟡 Security groups vs NACLs (AWS)?
8. 🔴 What is mTLS and how is it used between microservices?

## 13. Cryptography and Data Protection

1. 🟢 Symmetric vs asymmetric encryption?
2. 🟢 Hashing vs encryption vs encoding?
3. 🟡 How should passwords be stored? (salted slow hashes: Argon2id, bcrypt, scrypt — never MD5/SHA1 or plain SHA-256)
4. 🟡 What is envelope encryption (KMS)?
5. 🟡 How does TLS work at a high level?
6. 🟡 How do you protect PII in non-production environments?
7. 🔴 What is an HSM? When do you need customer-managed keys?

## 14. Monitoring, Logging, and Incident Response

1. 🟢 What should be logged for security, and what should never be logged?
2. 🟡 What is a SIEM? SOAR? EDR/XDR?
3. 🟡 What are MTTD and MTTR?
4. 🟡 **What are the phases of incident response?**
   > NIST SP 800-61: Preparation → Detection & Analysis → Containment, Eradication & Recovery → Post-Incident Activity (lessons learned).
5. 🟡 How do you make logs tamper-proof?
6. 🔴 How would you design alerting to avoid alert fatigue?

## 15. Compliance and Governance

1. 🟢 Name some compliance frameworks. (SOC 2, ISO 27001, PCI DSS, HIPAA, GDPR, NIST CSF, CIS Controls)
2. 🟡 What is "compliance as code"?
3. 🟡 How does DevSecOps help pass a SOC 2 or ISO 27001 audit?
4. 🟡 What are CIS Benchmarks?
5. 🔴 How do you handle a security exception / risk acceptance process?

## 16. Scenario-Based Questions

1. 🟡 **The SAST tool reports 2,000 findings on a legacy app. What do you do?**
   > Don't block everything. Baseline existing findings, block only new critical/high issues in PRs, triage top risks (internet-facing, reachable, exploitable), fix in batches, tune rules for false positives, track burn-down.
2. 🟡 **A critical CVE (like Log4Shell) is announced. How do you respond?**
   > Use SBOMs/SCA to find affected services fast; check exposure and exploitability (KEV/EPSS); apply mitigations (WAF rules, config flags) immediately; patch and redeploy via pipeline; hunt for signs of exploitation in logs; communicate status; post-mortem.
3. 🟡 Developers complain security scans make the pipeline too slow. What do you do?
4. 🟡 You find a container running as root with `privileged: true` in production. What do you do?
5. 🔴 Design a DevSecOps pipeline for a microservices app on Kubernetes from scratch.
6. 🔴 An attacker got access to a CI runner. What could they do and how do you contain it?
7. 🔴 How would you secure a GitOps (Argo CD / Flux) setup?
8. 🔴 A third-party GitHub Action you use was compromised. How do you find impact and respond?
9. 🔴 How do you onboard 200 repositories to security scanning with minimal developer friction?
10. 🔴 How would you secure an application that uses an LLM (prompt injection, data leakage, model supply chain)? (OWASP Top 10 for LLM Applications)

## 17. Behavioral Questions

1. Tell me about a time you found a serious vulnerability. How did you handle it?
2. How do you convince developers to fix security issues when they are under deadline pressure?
3. Describe a time you had to balance security with delivery speed.
4. Tell me about a security incident you were part of. What did you learn?
5. How do you keep up with new threats and tools?
6. Describe a security automation you built and the impact it had.

---

## Preparation Tips

- Build a **hands-on demo pipeline** (GitHub Actions + Semgrep + Trivy + Checkov + ZAP + Cosign) and be ready to explain each step.
- Know **one tool deeply** in each category, and why you'd pick it.
- Practice explaining **trade-offs** (blocking vs non-blocking gates, OSS vs commercial, speed vs coverage).
- Prepare **2–3 STAR stories** (Situation, Task, Action, Result) from real work.
- Review OWASP Top 10, CIS Benchmarks, and recent major supply chain incidents.
