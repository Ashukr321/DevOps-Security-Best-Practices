# DevSecOps Tools and Technologies

Tools grouped by category and by the pipeline stage where they are used. **OSS** = open source / free tier available, **Com** = commercial.

> Tools change fast. Pick by: language/platform support, false-positive rate, CI integration, developer experience, and cost. You do **not** need every tool — one good tool per category is enough.

---

## 1. Key Terms

| Term | Meaning |
|------|---------|
| **SAST** | Static Application Security Testing — scans source code without running it |
| **SCA** | Software Composition Analysis — finds vulnerable / badly licensed open-source dependencies |
| **DAST** | Dynamic Application Security Testing — attacks the running app from outside (black-box) |
| **IAST** | Interactive AST — agent inside the running app watches execution during tests |
| **RASP** | Runtime Application Self-Protection — agent inside the app blocks attacks in production |
| **SBOM** | Software Bill of Materials — list of all components in a build (SPDX, CycloneDX) |
| **IaC scanning** | Finding misconfigurations in Terraform, CloudFormation, K8s YAML, Helm, etc. |
| **CSPM** | Cloud Security Posture Management — continuously finds cloud misconfigurations |
| **CWPP** | Cloud Workload Protection Platform — protects VMs, containers, serverless at runtime |
| **CIEM** | Cloud Infrastructure Entitlement Management — finds excessive cloud permissions |
| **CNAPP** | Cloud-Native Application Protection Platform — CSPM + CWPP + CIEM + IaC + more in one |
| **ASPM** | Application Security Posture Management — aggregates and prioritizes all AppSec findings |
| **SIEM** | Security Information and Event Management — log correlation and alerting |
| **SOAR** | Security Orchestration, Automation and Response — automated incident playbooks |
| **SLSA** | Supply-chain Levels for Software Artifacts — framework for build integrity |
| **CVE / CVSS / EPSS / KEV** | Vulnerability ID / severity score / exploit probability / CISA Known Exploited Vulnerabilities list |

---

## 2. Tools by Category

### Source Code Management & Collaboration
| Tool | Type | Security features |
|------|------|-------------------|
| GitHub | Com/free | Advanced Security (CodeQL, secret scanning, push protection, Dependabot), branch rulesets |
| GitLab | OSS/Com | Built-in SAST, DAST, SCA, container & secret scanning, compliance pipelines |
| Bitbucket | Com | Branch permissions, Snyk integration |
| Azure Repos | Com | Branch policies, GitHub Advanced Security for Azure DevOps |

### CI/CD
| Tool | Type |
|------|------|
| Jenkins | OSS |
| GitHub Actions | Com/free |
| GitLab CI/CD | OSS/Com |
| Azure DevOps Pipelines | Com |
| CircleCI, Bitbucket Pipelines, AWS CodePipeline, Google Cloud Build | Com |
| Tekton (+ Tekton Chains for signing/provenance) | OSS |
| **Argo CD**, **Flux** (GitOps continuous delivery) | OSS |

### Pre-commit / Secret Scanning
| Tool | Type | Notes |
|------|------|-------|
| **Gitleaks** | OSS | Fast regex + entropy scan of repos and history |
| **TruffleHog** | OSS/Com | Verifies whether found secrets are live |
| detect-secrets (Yelp) | OSS | Baseline-based, good for pre-commit |
| git-secrets (AWS) | OSS | Blocks AWS keys in commits |
| GitHub secret scanning / push protection | Com/free | Server-side |
| GitGuardian | Com | SaaS secret detection |
| pre-commit framework | OSS | Runs hooks (gitleaks, linters) before commit |

### SAST (Static Analysis)
| Tool | Type | Notes |
|------|------|-------|
| **SonarQube / SonarCloud** | OSS/Com | Code quality + security, quality gates |
| **Semgrep** | OSS/Com | Fast, easy custom rules |
| **CodeQL** | Free for OSS / GHAS | Query-based, deep data-flow analysis |
| Checkmarx One | Com | Enterprise SAST/SCA/DAST |
| OpenText Fortify | Com | Enterprise SAST |
| Veracode | Com | SaaS SAST/DAST/SCA |
| Snyk Code | Com | Developer-friendly SAST |
| Bandit (Python), Brakeman (Rails), gosec (Go), SpotBugs + FindSecBugs (Java), ESLint security plugins (JS) | OSS | Language-specific |

### SCA (Dependency Scanning)
| Tool | Type |
|------|------|
| **OWASP Dependency-Check** | OSS |
| **Snyk Open Source** | Com/free tier |
| **Dependabot**, **Renovate** (automatic update PRs) | Free / OSS |
| Mend (WhiteSource) | Com |
| Black Duck | Com |
| JFrog Xray | Com |
| **Trivy**, **Grype**, OSV-Scanner | OSS |
| npm audit, pip-audit, govulncheck, bundler-audit | OSS |

### SBOM & Supply Chain
| Tool | Purpose | Type |
|------|---------|------|
| **Syft** | Generate SBOM | OSS |
| CycloneDX CLI / plugins | Generate SBOM | OSS |
| Trivy | SBOM + scan | OSS |
| **Dependency-Track** | Store and monitor SBOMs | OSS |
| **Sigstore Cosign** | Sign / verify images and blobs | OSS |
| Notation (Notary v2) | Sign / verify OCI artifacts | OSS |
| in-toto, SLSA GitHub generator, Tekton Chains | Build provenance / attestations | OSS |
| OpenSSF Scorecard | Rate security of OSS projects | OSS |
| GUAC | Graph of supply chain metadata | OSS |

### Container Security
| Tool | Purpose | Type |
|------|---------|------|
| **Trivy** | Image, FS, repo, IaC, K8s scanning | OSS |
| **Grype** | Image vulnerability scanning | OSS |
| Clair | Image scanning (used in Quay) | OSS |
| **Hadolint** | Dockerfile linter | OSS |
| Dockle | Image best-practice linter | OSS |
| Docker Scout | Image analysis | Com/free tier |
| Anchore Enterprise, Aqua, Prisma Cloud, Sysdig Secure, Snyk Container | Enterprise container security | Com |
| docker-bench-security | CIS Docker Benchmark checks | OSS |
| Harbor | Registry with scanning and signing | OSS |
| Distroless, Chainguard Images / Wolfi | Minimal hardened base images | OSS/Com |

### Kubernetes Security
| Tool | Purpose | Type |
|------|---------|------|
| **kube-bench** | CIS Kubernetes Benchmark | OSS |
| **Kubescape** | Misconfig, NSA/CIS frameworks, RBAC | OSS |
| kube-hunter | Penetration testing of clusters | OSS |
| **Kyverno** | Policy engine (YAML policies), image verification | OSS |
| **OPA Gatekeeper** | Policy engine (Rego) | OSS |
| **Falco** | Runtime threat detection (syscalls/eBPF) | OSS |
| Tetragon (Cilium) | eBPF runtime enforcement | OSS |
| Trivy Operator | Continuous in-cluster scanning | OSS |
| Polaris, kube-score, kube-linter | Manifest best-practice checks | OSS |
| Istio, Linkerd | Service mesh, mTLS | OSS |
| Cilium, Calico | CNI with NetworkPolicy enforcement | OSS |
| External Secrets Operator, Sealed Secrets | Secrets for K8s | OSS |

### IaC Security
| Tool | Supports | Type |
|------|----------|------|
| **Checkov** | Terraform, CloudFormation, K8s, Helm, ARM, Bicep, Dockerfile | OSS |
| **Trivy** (tfsec merged into Trivy) | Terraform, CloudFormation, K8s, Helm | OSS |
| KICS | Many IaC formats | OSS |
| Terrascan | Terraform, K8s, Helm | OSS |
| TFLint | Terraform linter | OSS |
| Conftest (OPA) | Policy tests on any config file | OSS |
| HashiCorp Sentinel | Policy as code for Terraform Cloud/Enterprise | Com |
| Snyk IaC, Prisma Cloud (Bridgecrew), Wiz Code | IaC scanning | Com |

### DAST / API Security
| Tool | Type |
|------|------|
| **OWASP ZAP** (Zed Attack Proxy) | OSS |
| **Burp Suite** (Community / Pro / Enterprise) | Free/Com |
| **Nuclei** | OSS |
| Nikto | OSS |
| StackHawk | Com |
| Invicti (Netsparker), Acunetix, Rapid7 InsightAppSec | Com |
| 42Crunch, Salt Security, Noname/Akamai API Security | Com |
| Postman / Newman with security tests | Free/Com |

### IAST / RASP
| Tool | Type |
|------|------|
| Contrast Security (Assess / Protect) | Com |
| Synopsys/Black Duck Seeker | Com |
| Datadog ASM, Dynatrace Application Security | Com |
| OpenRASP | OSS |

### Fuzzing
| Tool | Type |
|------|------|
| AFL++, libFuzzer, OSS-Fuzz, ClusterFuzzLite | OSS |
| RESTler (REST API fuzzing) | OSS |
| Go native fuzzing (`go test -fuzz`) | OSS |

### Secrets Management
| Tool | Type |
|------|------|
| **HashiCorp Vault** / OpenBao | OSS/Com |
| AWS Secrets Manager, AWS SSM Parameter Store | Com |
| Azure Key Vault | Com |
| Google Secret Manager | Com |
| CyberArk Conjur, Akeyless, Doppler, Infisical, 1Password Secrets Automation | OSS/Com |
| SOPS (encrypt files in Git) | OSS |

### Identity & Access
| Tool | Purpose |
|------|---------|
| Okta, Microsoft Entra ID, Google Workspace, Keycloak | SSO / IdP |
| AWS IAM Identity Center, Azure RBAC, GCP IAM | Cloud IAM |
| CyberArk, BeyondTrust, Teleport, HashiCorp Boundary | PAM / JIT access |
| SPIFFE / SPIRE | Workload identity |

### Cloud Security (CSPM / CNAPP)
| Tool | Type |
|------|------|
| AWS Security Hub, GuardDuty, Inspector, Config, Macie | Native AWS |
| Microsoft Defender for Cloud, Azure Policy, Sentinel | Native Azure |
| Google Security Command Center | Native GCP |
| **Prowler**, ScoutSuite, CloudSploit, Steampipe | OSS |
| Cloud Custodian | OSS (policy + remediation) |
| Wiz, Prisma Cloud, Orca, Lacework (Fortinet), Sysdig, Aqua | Com CNAPP |

### Logging, Monitoring, SIEM, Detection
| Tool | Purpose |
|------|---------|
| ELK / OpenSearch, Grafana Loki, Fluent Bit | Log collection & search |
| Prometheus + Grafana, Datadog, New Relic | Monitoring |
| **Splunk**, **Microsoft Sentinel**, Elastic Security, Google SecOps (Chronicle), QRadar | SIEM |
| **Wazuh** | OSS SIEM / XDR / HIDS |
| OSSEC | OSS host intrusion detection |
| CrowdStrike Falcon, SentinelOne, Microsoft Defender for Endpoint | EDR / XDR |
| Splunk SOAR, Cortex XSOAR, Tines, Shuffle | SOAR |

### Vulnerability Management / ASPM
| Tool | Type |
|------|------|
| **DefectDojo** | OSS (aggregate & de-duplicate findings) |
| Dependency-Track | OSS (SBOM-based) |
| ArmorCode, Apiiro, Cycode, Jit | Com ASPM |
| Tenable Nessus, Qualys, Rapid7 InsightVM, OpenVAS | Host / network vulnerability scanning |

### Policy as Code / Compliance
| Tool | Purpose |
|------|---------|
| OPA (Rego), Conftest, Gatekeeper | General policy engine |
| Kyverno | Kubernetes policies |
| HashiCorp Sentinel | Terraform policies |
| Cloud Custodian, AWS Config, Azure Policy, GCP Org Policy | Cloud policies |
| Chef InSpec | Compliance testing of servers |
| OpenSCAP | Compliance scanning (STIG, CIS) |
| Drata, Vanta, Secureframe | Compliance automation (SOC 2, ISO 27001) |

### Threat Modeling
| Tool | Type |
|------|------|
| OWASP Threat Dragon | OSS |
| Microsoft Threat Modeling Tool | Free |
| IriusRisk, ThreatModeler | Com |
| pytm, Threagile | OSS (threat model as code) |

### Network / Edge
| Tool | Purpose |
|------|---------|
| AWS WAF, Azure WAF, Cloudflare, Akamai, F5 | WAF / DDoS |
| ModSecurity, Coraza (with OWASP Core Rule Set) | OSS WAF |
| Kong, Apigee, AWS API Gateway | API gateway |
| Zscaler, Cloudflare Zero Trust, Tailscale | Zero Trust access |

### Penetration Testing
| Tool | Purpose |
|------|---------|
| Kali Linux | Pentest distribution |
| Metasploit | Exploitation framework |
| Nmap | Network scanning |
| Burp Suite | Web app testing |
| sqlmap | SQL injection testing |
| Pacu, CloudFox | Cloud (AWS) pentesting |

---

## 3. Tools Mapped to the Pipeline

```
 PLAN          CODE              BUILD                 TEST              RELEASE / DEPLOY          OPERATE / MONITOR
 ─────         ─────             ─────                 ─────             ────────────────          ─────────────────
 Threat        IDE plugins       SAST (Sonar,          DAST (ZAP,        Image signing (Cosign)    CSPM (Prowler, Wiz)
 Dragon        (SonarLint,       Semgrep, CodeQL)      Burp, Nuclei)     Signature verify          Runtime (Falco)
 IriusRisk     Snyk)             SCA (Snyk, Trivy,     IAST (Contrast)   (Kyverno)                 SIEM (Splunk,
 Security      pre-commit +      Dependency-Check)     API tests         Policy as code            Sentinel, Wazuh)
 stories       Gitleaks          SBOM (Syft)           Fuzzing           (OPA, Kyverno)            EDR/XDR
               Code review       Image scan (Trivy)                      Secrets (Vault, ESO)      WAF, RASP
                                 IaC scan (Checkov)                      GitOps (Argo CD)          DefectDojo
                                 Hadolint                                                          Incident response
```

---

## 4. Example: Open-Source DevSecOps Pipeline (GitHub Actions)

```yaml
name: devsecops
on: [pull_request, push]

permissions:
  contents: read
  security-events: write   # upload SARIF results
  id-token: write          # OIDC for cloud + keyless signing

jobs:
  security:
    runs-on: ubuntu-latest
    steps:
      # Pin actions to a full commit SHA in real use (tags shown here for readability)
      - uses: actions/checkout@v4
        with: { fetch-depth: 0 }

      - name: Secret scan
        uses: gitleaks/gitleaks-action@v2
        env: { GITHUB_TOKEN: "${{ secrets.GITHUB_TOKEN }}" }

      - name: SAST (Semgrep)
        run: pipx run semgrep scan --config auto --error

      - name: SCA + IaC scan (Trivy filesystem)
        uses: aquasecurity/trivy-action@master
        with:
          scan-type: fs
          scanners: vuln,misconfig,secret
          severity: CRITICAL,HIGH
          exit-code: "1"

      - name: Dockerfile lint
        uses: hadolint/hadolint-action@v3.1.0

      - name: Build image
        run: docker build -t app:${{ github.sha }} .

      - name: Image scan
        uses: aquasecurity/trivy-action@master
        with:
          image-ref: app:${{ github.sha }}
          severity: CRITICAL,HIGH
          exit-code: "1"

      - name: SBOM
        uses: anchore/sbom-action@v0
        with:
          image: app:${{ github.sha }}
          format: cyclonedx-json

      # After pushing to a registry: cosign sign --yes <registry>/app@<digest>
      # DAST runs later against staging: zaproxy/action-baseline
```

---

## 5. Choosing a Starter Stack

| Need | Free / OSS starter | Enterprise option |
|------|--------------------|-------------------|
| Secrets in code | Gitleaks + pre-commit | GitHub Advanced Security, GitGuardian |
| SAST | Semgrep / SonarQube CE / CodeQL | Checkmarx, Veracode, Fortify, Snyk Code |
| SCA | Trivy / OWASP Dependency-Check + Dependabot | Snyk, Mend, Black Duck |
| Containers | Trivy + Hadolint | Prisma Cloud, Aqua, Sysdig |
| IaC | Checkov | Prisma Cloud, Wiz Code, Snyk IaC |
| DAST | OWASP ZAP | Burp Enterprise, Invicti, StackHawk |
| Secrets mgmt | Vault / OpenBao / SOPS | Cloud secret managers, CyberArk |
| K8s policy | Kyverno / Gatekeeper | Same + commercial CNAPP |
| Runtime | Falco | Sysdig, Aqua, CrowdStrike |
| Cloud posture | Prowler | Wiz, Prisma Cloud, Orca |
| SIEM | Wazuh / Elastic | Splunk, Sentinel |
| Findings mgmt | DefectDojo | ArmorCode, Apiiro |
