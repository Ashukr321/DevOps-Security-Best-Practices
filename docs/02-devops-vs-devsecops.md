# DevOps vs DevSecOps

## What is DevOps?

**DevOps** is a culture and set of practices that brings **Development** and **Operations** together to deliver software **faster and more reliably**. It focuses on:

- Collaboration between dev and ops teams
- Automation (build, test, deploy, infrastructure)
- **CI/CD** — Continuous Integration and Continuous Delivery/Deployment
- Infrastructure as Code
- Monitoring and fast feedback
- Small, frequent releases

**Goal:** speed + stability.

DevOps lifecycle (the "infinity loop"):

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/svg/devops-loop-dark.svg">
  <img src="../diagrams/svg/devops-loop-light.svg" alt="DevOps lifecycle loop: Plan, Code, Build, Test, Release, Deploy, Operate, Monitor, then back to Plan.">
</picture>

<details>
<summary>Text version</summary>

```
Plan → Code → Build → Test → Release → Deploy → Operate → Monitor → (back to Plan)
```

</details>

## What is DevSecOps?

**DevSecOps** = **Development + Security + Operations**. It is DevOps with **security built into every stage** of the lifecycle, automated, and owned by everyone — not a separate gate at the end.

Key ideas:

- **Shift left:** find and fix security problems as early as possible (design and code), where they are cheapest to fix.
- **Shield right:** keep protecting and monitoring in production (runtime security, WAF, detection).
- **Security as code:** security checks, policies, and compliance are written as code and run automatically in pipelines.
- **Shared responsibility:** developers, ops, and security share ownership of security.

**Goal:** speed + stability + **security**.

DevSecOps lifecycle (same loop, security in every stage):

| Stage | Security activity |
|-------|-------------------|
| Plan | Threat modeling, security requirements, risk assessment |
| Code | Secure coding, IDE plugins, pre-commit secret scanning, peer review |
| Build | SAST, SCA, SBOM generation, artifact signing |
| Test | DAST, IAST, API security tests, fuzzing |
| Release | Security gates, image scanning, signature verification, approvals |
| Deploy | IaC scanning, policy as code, admission control, secrets injection |
| Operate | Hardening, patching, least privilege, CSPM, WAF |
| Monitor | Logging, SIEM, runtime detection, incident response, feedback to Plan |

## Key Differences

| Aspect | DevOps | DevSecOps |
|--------|--------|-----------|
| **Full form** | Development + Operations | Development + Security + Operations |
| **Main goal** | Fast, reliable delivery | Fast, reliable, **and secure** delivery |
| **Who owns security** | Usually a separate security team | Everyone (shared responsibility) |
| **When security happens** | Often at the end (before release) or after incidents | Continuously, from planning through production |
| **Approach** | "Ship fast, secure later" risk | "Secure by design", shift left + shield right |
| **Pipeline** | Build → test → deploy | Build → test → **security scans/gates** → deploy |
| **Testing** | Unit, integration, performance tests | Plus SAST, SCA, DAST, IaC scan, container scan, secret scan |
| **Infrastructure as Code** | Used for automation and consistency | Also scanned for misconfigurations, guarded by policy as code |
| **Compliance** | Manual audits, periodic | Automated, continuous ("compliance as code") |
| **Vulnerability cost** | Found late → expensive to fix | Found early → cheap to fix |
| **Feedback** | Performance / availability focused | Also security findings, sent to developers in their tools |
| **Skills needed** | Automation, CI/CD, cloud, scripting | All of DevOps + AppSec, threat modeling, cloud security, compliance |
| **Metrics** | DORA: deployment frequency, lead time, change failure rate, MTTR | DORA + vulnerability count/age, MTTR for vulns, % coverage of scans, SLA compliance |
| **Tools** | Git, Jenkins, Docker, Kubernetes, Terraform, Prometheus | Same + SonarQube, Snyk, Trivy, OWASP ZAP, Vault, Checkov, Falco, OPA |

## Similarities

- Both are **culture-first**, not just tools.
- Both rely heavily on **automation** and **CI/CD**.
- Both use **Infrastructure as Code**, containers, and cloud.
- Both value **collaboration**, fast feedback, and continuous improvement.
- DevSecOps is **not a replacement** for DevOps — it is DevOps done with security included.

## Why move from DevOps to DevSecOps?

1. **Cost of fixing bugs grows** the later they are found — a flaw found in design is far cheaper than one found in production.
2. **Faster releases need faster security** — manual security reviews can't keep up with daily deploys.
3. **Supply chain attacks** (e.g., SolarWinds, Codecov, Log4Shell, xz-utils backdoor) showed that pipelines and dependencies are attack targets.
4. **Cloud misconfigurations** are a leading cause of breaches; IaC scanning and CSPM catch them early.
5. **Compliance** (SOC 2, PCI DSS, ISO 27001, GDPR, HIPAA) is easier with automated evidence.
6. **Reduced risk and better trust** from customers.

## Challenges in adopting DevSecOps

| Challenge | How to handle it |
|-----------|------------------|
| Culture resistance ("security slows us down") | Security champions, training, show quick wins |
| Too many false positives | Tune rules, start with high-confidence checks, triage centrally |
| Tool sprawl | Consolidate into a platform / ASPM, single dashboard |
| Skills gap | Training, pairing with AppSec team, secure templates ("golden paths") |
| Slower pipelines | Run fast scans on PR, heavy scans nightly, incremental scanning |
| Legacy applications | Start with SCA and secrets scanning; add more gradually |

## How to move from DevOps to DevSecOps (roadmap)

1. **Assess** current state (maturity models: OWASP SAMM, BSIMM, OWASP DSOMM).
2. **Quick wins:** MFA, branch protection, secret scanning, dependency scanning.
3. **Add SAST and container scanning** to CI with non-blocking mode first, then block on critical/high.
4. **Secrets management** with a vault and OIDC for CI.
5. **IaC scanning and policy as code.**
6. **DAST** against staging.
7. **Supply chain:** SBOM, signing, provenance (SLSA).
8. **Runtime security:** CSPM, Kubernetes admission control, runtime detection, SIEM.
9. **Measure and improve** with metrics and regular threat modeling.

## One-line summary

> **DevOps** makes delivery fast. **DevSecOps** makes fast delivery **safe** by building automated security into every step and making it everyone's job.
