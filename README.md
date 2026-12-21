# DevOps Security Best Practices

A practical guide to DevSecOps: the security practices to follow, how DevSecOps differs from DevOps, the tools used at each stage, key terminology, and interview questions.

## Contents

| # | Document | What's inside |
|---|----------|---------------|
| 1 | [Security Best Practices](docs/01-security-best-practices.md) | Practices across the lifecycle: culture, threat modeling, secure coding, SCM, secrets, CI/CD, supply chain, containers, Kubernetes, IaC, cloud, IAM, network, data, monitoring, compliance, metrics, checklist |
| 2 | [DevOps vs DevSecOps](docs/02-devops-vs-devsecops.md) | Definitions, side-by-side differences, similarities, why move, challenges, adoption roadmap |
| 3 | [DevSecOps Tools and Technologies](docs/03-devsecops-tools-and-technologies.md) | Tools by category and pipeline stage, sample GitHub Actions pipeline, starter stack |
| 4 | [Interview Questions](docs/04-interview-questions.md) | 150+ questions by topic and level, with model answers and scenario questions |
| 5 | [Key Terminologies](docs/05-key-terminologies.md) | Glossary of DevOps/DevSecOps terms and acronyms |

## DevSecOps in one picture

```
Plan ──► Code ──► Build ──► Test ──► Release ──► Deploy ──► Operate ──► Monitor
 │        │        │         │         │           │           │           │
Threat   Secure   SAST      DAST      Image       IaC scan,   Hardening,  SIEM,
model    coding,  SCA       IAST      signing,    policy as   CSPM, WAF,  runtime
         secret   SBOM      API/fuzz  security    code,       patching    detection,
         scan     img scan            gates       secrets                 incident resp.
```

## License

See [LICENSE](LICENSE).
