# DevOps Security Best Practices

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
  <img src="assets/banner-light.svg" alt="DevOps Security Best Practices. Shift left, shield right, security as code: Plan, Code, Build, Test, Release, Deploy, Operate, Monitor.">
</picture>

A practical guide to DevSecOps: the security practices to follow, how DevSecOps differs from DevOps, the tools used at each stage, key terminology, and interview questions.

## Contents

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="diagrams/svg/mind-map-dark.svg">
  <img src="diagrams/svg/mind-map-light.svg" alt="Mind map of the guide: Security Best Practices, DevOps vs DevSecOps, Tools and Technologies, Interview Questions and Key Terminologies. Links to each are in the table below.">
</picture>

| # | Document | What's inside |
|---|----------|---------------|
| 1 | [Security Best Practices](docs/01-security-best-practices.md) | Practices across the lifecycle: culture, threat modeling, secure coding, SCM, secrets, CI/CD, supply chain, containers, Kubernetes, IaC, cloud, IAM, network, data, monitoring, compliance, metrics, checklist |
| 2 | [DevOps vs DevSecOps](docs/02-devops-vs-devsecops.md) | Definitions, side-by-side differences, similarities, why move, challenges, adoption roadmap |
| 3 | [DevSecOps Tools and Technologies](docs/03-devsecops-tools-and-technologies.md) | Tools by category and pipeline stage, sample GitHub Actions pipeline, starter stack |
| 4 | [Interview Questions](docs/04-interview-questions.md) | 150+ questions by topic and level, with model answers and scenario questions |
| 5 | [Key Terminologies](docs/05-key-terminologies.md) | Glossary of DevOps/DevSecOps terms and acronyms |

## DevSecOps in one picture

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="diagrams/svg/devsecops-pipeline-dark.svg">
  <img src="diagrams/svg/devsecops-pipeline-light.svg" alt="DevSecOps pipeline: Plan, Code, Build, Test, Release, Deploy, Operate, Monitor, with the main security activity at each stage.">
</picture>

<details>
<summary>Text version</summary>

```
Plan ──► Code ──► Build ──► Test ──► Release ──► Deploy ──► Operate ──► Monitor
 │        │        │         │         │           │           │           │
Threat   Secure   SAST      DAST      Image       IaC scan,   Hardening,  SIEM,
model    coding,  SCA       IAST      signing,    policy as   CSPM, WAF,  runtime
         secret   SBOM      API/fuzz  security    code,       patching    detection,
         scan     img scan            gates       secrets                 incident resp.
```

</details>

## Diagrams

The diagrams are made with [Archify](https://github.com/tt-a1i/archify) (Apache-2.0; its [LICENSE](diagrams/svg/LICENSE) and [NOTICE](diagrams/svg/NOTICE) sit next to the SVGs). Their short text sources are in [diagrams/](diagrams); rebuild them with `node diagrams/build.mjs` (see the header of that script).

## License

See [LICENSE](LICENSE).
