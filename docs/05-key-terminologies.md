# DevSecOps Key Terminologies

An A–Z glossary of terms you will meet in DevOps and DevSecOps work and interviews, grouped by area.

---

## Table of Contents

1. [Core Concepts](#1-core-concepts)
2. [DevOps and Delivery](#2-devops-and-delivery)
3. [Security Testing](#3-security-testing)
4. [Vulnerabilities and Risk](#4-vulnerabilities-and-risk)
5. [Application Security](#5-application-security)
6. [Software Supply Chain](#6-software-supply-chain)
7. [Containers and Kubernetes](#7-containers-and-kubernetes)
8. [Cloud Security](#8-cloud-security)
9. [Identity and Access](#9-identity-and-access)
10. [Network Security](#10-network-security)
11. [Cryptography and Data Protection](#11-cryptography-and-data-protection)
12. [Monitoring and Incident Response](#12-monitoring-and-incident-response)
13. [Governance and Compliance](#13-governance-and-compliance)
14. [Common Acronyms Quick List](#14-common-acronyms-quick-list)

---

## 1. Core Concepts

| Term | Meaning |
|------|---------|
| **DevOps** | Culture and practices that unite development and operations to deliver software quickly and reliably. |
| **DevSecOps** | DevOps with security built into every stage, automated, and shared by everyone. |
| **Shift Left** | Doing security (and testing) earlier in the lifecycle — design, code, build — where fixes are cheaper. |
| **Shield Right / Shift Right** | Continuing security in production: monitoring, runtime protection, incident response. |
| **Security as Code** | Writing security checks, policies, and configurations as version-controlled code. |
| **Secure by Design** | Building security into architecture from the start rather than bolting it on. |
| **Secure by Default** | Products ship with the safest settings enabled out of the box. |
| **CIA Triad** | Confidentiality, Integrity, Availability — the three core security goals. |
| **Least Privilege** | Give users and systems only the minimum access they need, for the minimum time. |
| **Defense in Depth** | Multiple independent layers of security so one failure doesn't mean a breach. |
| **Separation of Duties** | No single person can complete a sensitive action alone (e.g., author ≠ approver). |
| **Attack Surface** | All the points where an attacker could try to enter or extract data. |
| **Security Champion** | A developer on a team trained to be the first contact for security topics. |
| **Golden Path / Paved Road** | Pre-approved secure templates and pipelines that make the secure way the easy way. |

## 2. DevOps and Delivery

| Term | Meaning |
|------|---------|
| **CI (Continuous Integration)** | Merging code often, with automatic build and tests on every change. |
| **CD (Continuous Delivery)** | Every change is automatically ready to release; production deploy may need approval. |
| **Continuous Deployment** | Every change that passes the pipeline goes to production automatically. |
| **Pipeline** | Automated sequence of stages (build, test, scan, deploy). |
| **Artifact** | Build output (binary, package, container image) that gets deployed. |
| **Build Once, Deploy Many** | Same artifact (by digest) promoted through all environments. |
| **IaC (Infrastructure as Code)** | Defining infrastructure in code (Terraform, CloudFormation, Bicep, Pulumi). |
| **Configuration Management** | Automating server configuration (Ansible, Chef, Puppet). |
| **GitOps** | Git is the single source of truth; an agent (Argo CD, Flux) syncs the cluster to Git. |
| **Immutable Infrastructure** | Servers/containers are replaced, never modified in place. |
| **Drift** | Difference between what's defined in code and what actually runs. |
| **Blue-Green / Canary Deployment** | Release strategies that reduce risk by switching or gradually shifting traffic. |
| **Feature Flag** | Turning features on/off at runtime without redeploying. |
| **DORA Metrics** | Deployment frequency, lead time for changes, change failure rate, time to restore service. |
| **Quality / Security Gate** | Pipeline check that blocks progress if criteria (e.g., no critical vulns) are not met. |

## 3. Security Testing

| Term | Meaning |
|------|---------|
| **SAST** | Static Application Security Testing — analyzes source code without running it. |
| **DAST** | Dynamic Application Security Testing — attacks the running app from outside. |
| **IAST** | Interactive AST — an agent inside the running app observes behavior during tests. |
| **RASP** | Runtime Application Self-Protection — agent in the app detects and blocks attacks in production. |
| **SCA** | Software Composition Analysis — finds vulnerable/badly licensed open-source dependencies. |
| **Secret Scanning** | Detecting credentials (keys, tokens, passwords) in code, history, images, logs. |
| **IaC Scanning** | Detecting misconfigurations in infrastructure code. |
| **Container Image Scanning** | Finding CVEs and bad practices in image layers. |
| **Fuzzing** | Sending random/malformed input to find crashes and bugs. |
| **Penetration Test (Pentest)** | Authorized simulated attack by humans to find exploitable weaknesses. |
| **Red Team / Blue Team / Purple Team** | Attackers / defenders / both working together to improve detection. |
| **Bug Bounty** | Paying external researchers for reporting vulnerabilities. |
| **False Positive** | Tool reports an issue that isn't real. |
| **False Negative** | Tool misses a real issue. |
| **SARIF** | Static Analysis Results Interchange Format — standard JSON format for scan results. |
| **Baseline** | Snapshot of existing findings so only new issues block the pipeline. |

## 4. Vulnerabilities and Risk

| Term | Meaning |
|------|---------|
| **Vulnerability** | A weakness that can be exploited. |
| **Threat** | Something that could exploit a vulnerability (attacker, malware, insider). |
| **Risk** | Likelihood × impact of a threat exploiting a vulnerability. |
| **Exploit** | Code or technique that takes advantage of a vulnerability. |
| **Zero-Day** | A vulnerability exploited before a fix is available. |
| **CVE** | Common Vulnerabilities and Exposures — public ID for a vulnerability (e.g., CVE-2021-44228). |
| **CWE** | Common Weakness Enumeration — category of weakness (e.g., CWE-79 XSS). |
| **CVSS** | Common Vulnerability Scoring System — severity score 0–10. |
| **EPSS** | Exploit Prediction Scoring System — probability a CVE will be exploited soon. |
| **CISA KEV** | Known Exploited Vulnerabilities catalog — CVEs actively exploited in the wild. |
| **NVD** | National Vulnerability Database (US) — CVE details and scores. |
| **Reachability** | Whether vulnerable code is actually called by your application. |
| **Threat Modeling** | Structured analysis of what can go wrong in a design and how to mitigate it. |
| **STRIDE** | Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege. |
| **PASTA / DREAD / LINDDUN** | Other threat modeling / risk rating methods (LINDDUN = privacy). |
| **Risk Acceptance / Exception** | Documented, time-limited decision not to fix a risk now. |
| **SLA (Vulnerability)** | Maximum time allowed to fix a vulnerability of a given severity. |

## 5. Application Security

| Term | Meaning |
|------|---------|
| **OWASP** | Open Worldwide Application Security Project — community producing free security standards and tools. |
| **OWASP Top 10** | List of the most critical web application security risks. |
| **OWASP ASVS** | Application Security Verification Standard — detailed security requirements checklist. |
| **OWASP SAMM** | Software Assurance Maturity Model — measure AppSec program maturity. |
| **Injection (SQLi, Command Injection)** | Untrusted input interpreted as code or commands. |
| **XSS** | Cross-Site Scripting — injecting scripts into pages viewed by other users. |
| **CSRF** | Cross-Site Request Forgery — tricking a logged-in user's browser into making unwanted requests. |
| **SSRF** | Server-Side Request Forgery — making the server call internal/unintended URLs. |
| **IDOR / BOLA** | Insecure Direct Object Reference / Broken Object Level Authorization — accessing others' data by changing an ID. |
| **Insecure Deserialization** | Untrusted serialized data leads to code execution or tampering. |
| **Input Validation** | Checking input type, length, format, range against an allow-list. |
| **Output Encoding** | Escaping data for the context (HTML, JS, SQL, URL) where it is used. |
| **CSP** | Content Security Policy — browser header restricting where scripts/resources load from. |
| **Rate Limiting** | Restricting number of requests to prevent abuse and brute force. |
| **Prompt Injection** | Malicious input that manipulates an LLM-based application's instructions. |

## 6. Software Supply Chain

| Term | Meaning |
|------|---------|
| **Software Supply Chain** | Everything that goes into building and delivering software: code, dependencies, tools, pipelines. |
| **SBOM** | Software Bill of Materials — inventory of all components in software. |
| **SPDX / CycloneDX** | Standard SBOM formats. |
| **VEX** | Vulnerability Exploitability eXchange — states whether a product is actually affected by a CVE. |
| **SLSA** | Supply-chain Levels for Software Artifacts — framework of build integrity levels. |
| **Provenance** | Verifiable record of where, how, and by whom an artifact was built. |
| **Attestation** | Signed statement about an artifact (provenance, scan result, SBOM). |
| **in-toto** | Framework for securing and verifying supply chain steps. |
| **Artifact Signing** | Cryptographically signing artifacts so consumers can verify integrity and origin. |
| **Sigstore / Cosign** | Open-source tooling for signing and verifying artifacts (including keyless signing). |
| **Dependency Confusion** | Attacker publishes a public package with the same name as an internal one. |
| **Typosquatting** | Malicious package with a name similar to a popular one. |
| **Lockfile** | File pinning exact dependency versions and hashes. |
| **Poisoned Pipeline Execution (PPE)** | Attacker modifies pipeline config or scripts to run malicious code in CI. |

## 7. Containers and Kubernetes

| Term | Meaning |
|------|---------|
| **Container** | Isolated process sharing the host kernel, packaged with its dependencies. |
| **Image** | Read-only template used to create containers. |
| **Image Digest** | Immutable SHA-256 identifier of an image (safer than tags). |
| **Base Image** | Starting image (e.g., distroless, Alpine) on which your image is built. |
| **Distroless** | Minimal images with only the app and runtime, no shell or package manager. |
| **Multi-stage Build** | Dockerfile technique to keep build tools out of the final image. |
| **Namespaces / cgroups** | Linux kernel features for isolation / resource limits used by containers. |
| **Capabilities** | Fine-grained root privileges in Linux (drop all, add only what's needed). |
| **seccomp / AppArmor / SELinux** | Kernel mechanisms restricting system calls and access. |
| **Container Escape** | Breaking out of a container to the host. |
| **Rootless Container** | Container runtime running without root privileges on the host. |
| **RBAC (Kubernetes)** | Role-Based Access Control via Roles, ClusterRoles, and bindings. |
| **ServiceAccount** | Identity for pods to talk to the Kubernetes API. |
| **Pod Security Standards** | Privileged, Baseline, Restricted profiles enforced by Pod Security Admission. |
| **SecurityContext** | Pod/container settings like runAsNonRoot, readOnlyRootFilesystem. |
| **NetworkPolicy** | Rules controlling pod-to-pod and pod-to-external traffic. |
| **Admission Controller** | Plugin that validates or mutates API requests before objects are stored. |
| **OPA Gatekeeper / Kyverno** | Policy engines for Kubernetes admission control. |
| **etcd** | Kubernetes key-value store holding cluster state, including Secrets. |
| **Service Mesh** | Infrastructure layer (Istio, Linkerd) for service-to-service traffic, mTLS, observability. |
| **eBPF** | Kernel technology used for networking, observability, and runtime security (Falco, Cilium, Tetragon). |

## 8. Cloud Security

| Term | Meaning |
|------|---------|
| **Shared Responsibility Model** | Split of security duties between cloud provider and customer. |
| **IaaS / PaaS / SaaS** | Infrastructure / Platform / Software as a Service — customer responsibility shrinks left to right. |
| **CSPM** | Cloud Security Posture Management — finds cloud misconfigurations continuously. |
| **CWPP** | Cloud Workload Protection Platform — protects VMs, containers, serverless at runtime. |
| **CIEM** | Cloud Infrastructure Entitlement Management — manages excessive cloud permissions. |
| **CNAPP** | Cloud-Native Application Protection Platform — unified CSPM + CWPP + CIEM + IaC scanning. |
| **Landing Zone** | Pre-configured, secure multi-account cloud environment. |
| **SCP / Azure Policy / Org Policy** | Organization-level guardrails restricting what accounts can do. |
| **Instance Metadata Service (IMDS)** | Endpoint giving VMs their credentials/config; IMDSv2 protects it from SSRF. |
| **KMS** | Key Management Service for creating and controlling encryption keys. |
| **CloudTrail / Activity Log / Audit Logs** | Cloud API audit logs. |
| **Well-Architected Framework** | Provider best-practice guidance, including a security pillar. |

## 9. Identity and Access

| Term | Meaning |
|------|---------|
| **IAM** | Identity and Access Management. |
| **Authentication (AuthN)** | Verifying who you are. |
| **Authorization (AuthZ)** | Verifying what you are allowed to do. |
| **MFA / 2FA** | Multi-Factor Authentication. |
| **Phishing-resistant MFA** | FIDO2/WebAuthn passkeys or security keys. |
| **SSO** | Single Sign-On through one identity provider. |
| **IdP** | Identity Provider (Okta, Entra ID, Keycloak). |
| **SAML / OAuth 2.0 / OIDC** | Standards for federation, delegated authorization, and identity on top of OAuth. |
| **JWT** | JSON Web Token — signed token carrying claims. |
| **RBAC / ABAC** | Role-Based / Attribute-Based Access Control. |
| **PAM** | Privileged Access Management. |
| **JIT Access** | Just-in-Time — temporary elevated access granted only when needed. |
| **Break-Glass Account** | Emergency account used only when normal access fails. |
| **Workload Identity** | Identity for services/pods instead of static keys (IRSA, GKE Workload Identity, SPIFFE). |
| **OIDC Federation (CI)** | CI exchanges a short-lived token for temporary cloud credentials. |
| **JML** | Joiner-Mover-Leaver process for granting and removing access. |

## 10. Network Security

| Term | Meaning |
|------|---------|
| **Zero Trust** | Never trust, always verify; no implicit trust based on network location. |
| **Microsegmentation** | Fine-grained network isolation between workloads. |
| **Firewall / Security Group / NACL** | Rules that allow or deny traffic. |
| **WAF** | Web Application Firewall — filters malicious HTTP traffic. |
| **DDoS** | Distributed Denial of Service — overwhelming a service with traffic. |
| **Bastion Host / Jump Box** | Hardened host used to access private networks. |
| **VPN / ZTNA** | Virtual Private Network / Zero Trust Network Access. |
| **TLS / mTLS** | Transport Layer Security / mutual TLS where both sides present certificates. |
| **API Gateway** | Entry point for APIs handling auth, rate limiting, routing. |
| **Egress Filtering** | Restricting outbound traffic to stop data exfiltration and C2 callbacks. |

## 11. Cryptography and Data Protection

| Term | Meaning |
|------|---------|
| **Encryption at Rest / in Transit** | Protecting stored data / data moving over networks. |
| **Symmetric Encryption** | Same key encrypts and decrypts (AES). |
| **Asymmetric Encryption** | Public/private key pair (RSA, ECC). |
| **Hashing** | One-way function producing a fixed-size digest (SHA-256). |
| **Salt** | Random value added to passwords before hashing to defeat rainbow tables. |
| **Password Hashing** | Slow algorithms for passwords: Argon2id, bcrypt, scrypt. |
| **Envelope Encryption** | Data encrypted with a data key, which is encrypted with a master key in KMS. |
| **HSM** | Hardware Security Module — tamper-resistant device for keys. |
| **Key Rotation** | Regularly replacing keys and secrets. |
| **Secrets Management** | Secure storage, access control, and rotation of credentials (Vault, cloud secret managers). |
| **Dynamic Secrets** | Credentials generated on demand with short lifetime. |
| **PII / PHI** | Personally Identifiable Information / Protected Health Information. |
| **Data Masking / Tokenization** | Replacing sensitive data with fake or token values. |
| **DLP** | Data Loss Prevention. |
| **3-2-1 Backup Rule** | 3 copies, 2 different media, 1 offsite (plus immutable for ransomware). |

## 12. Monitoring and Incident Response

| Term | Meaning |
|------|---------|
| **Observability** | Understanding system state from logs, metrics, and traces. |
| **SIEM** | Security Information and Event Management — collects and correlates security logs. |
| **SOAR** | Security Orchestration, Automation and Response — automated response playbooks. |
| **EDR / XDR** | Endpoint / Extended Detection and Response. |
| **SOC** | Security Operations Center — team monitoring and responding to threats. |
| **IOC** | Indicator of Compromise — evidence of an attack (IP, hash, domain). |
| **TTPs** | Tactics, Techniques, and Procedures of attackers. |
| **MITRE ATT&CK** | Knowledge base of attacker tactics and techniques. |
| **Threat Hunting** | Proactively searching for hidden threats. |
| **Incident Response (IR)** | Process to prepare, detect, contain, eradicate, recover, and learn. |
| **Runbook / Playbook** | Step-by-step guide for handling a specific situation. |
| **MTTD / MTTR** | Mean Time To Detect / Mean Time To Respond (or Remediate). |
| **Post-Mortem** | Blameless review after an incident to prevent recurrence. |
| **Tabletop Exercise / Game Day** | Simulated incident practice. |
| **Forensics** | Collecting and analyzing evidence after an incident. |

## 13. Governance and Compliance

| Term | Meaning |
|------|---------|
| **GRC** | Governance, Risk, and Compliance. |
| **Policy as Code** | Rules expressed as code and enforced automatically (OPA, Kyverno, Sentinel). |
| **Compliance as Code** | Automated checks and evidence collection for compliance frameworks. |
| **Audit Trail** | Tamper-evident record of who did what and when. |
| **CIS Benchmarks** | Consensus hardening guides for OS, cloud, Docker, Kubernetes. |
| **NIST CSF** | NIST Cybersecurity Framework (Govern, Identify, Protect, Detect, Respond, Recover). |
| **NIST SSDF (SP 800-218)** | Secure Software Development Framework. |
| **NIST SP 800-53** | Catalog of security and privacy controls. |
| **ISO/IEC 27001** | International standard for information security management systems. |
| **SOC 2** | Audit report on security, availability, confidentiality, processing integrity, privacy controls. |
| **PCI DSS** | Security standard for card payment data. |
| **HIPAA** | US law for health data protection. |
| **GDPR** | EU regulation for personal data protection. |
| **BSIMM / OWASP DSOMM** | Models to measure software security / DevSecOps maturity. |

## 14. Common Acronyms Quick List

| Acronym | Full form |
|---------|-----------|
| ABAC | Attribute-Based Access Control |
| AST | Application Security Testing |
| ASPM | Application Security Posture Management |
| ASVS | Application Security Verification Standard |
| CI/CD | Continuous Integration / Continuous Delivery (Deployment) |
| CIEM | Cloud Infrastructure Entitlement Management |
| CNAPP | Cloud-Native Application Protection Platform |
| CSPM | Cloud Security Posture Management |
| CSP | Content Security Policy / Cloud Service Provider |
| CVE | Common Vulnerabilities and Exposures |
| CVSS | Common Vulnerability Scoring System |
| CWE | Common Weakness Enumeration |
| CWPP | Cloud Workload Protection Platform |
| DAST | Dynamic Application Security Testing |
| DLP | Data Loss Prevention |
| EDR / XDR | Endpoint / Extended Detection and Response |
| EPSS | Exploit Prediction Scoring System |
| HSM | Hardware Security Module |
| IaC | Infrastructure as Code |
| IAM | Identity and Access Management |
| IAST | Interactive Application Security Testing |
| IOC | Indicator of Compromise |
| JIT | Just-in-Time (access) |
| JWT | JSON Web Token |
| KEV | Known Exploited Vulnerabilities |
| KMS | Key Management Service |
| MFA | Multi-Factor Authentication |
| mTLS | Mutual Transport Layer Security |
| MTTD / MTTR | Mean Time To Detect / Respond (Remediate) |
| OIDC | OpenID Connect |
| OPA | Open Policy Agent |
| OWASP | Open Worldwide Application Security Project |
| PAM | Privileged Access Management |
| PII | Personally Identifiable Information |
| RASP | Runtime Application Self-Protection |
| RBAC | Role-Based Access Control |
| SAST | Static Application Security Testing |
| SBOM | Software Bill of Materials |
| SCA | Software Composition Analysis |
| SIEM | Security Information and Event Management |
| SLSA | Supply-chain Levels for Software Artifacts |
| SOAR | Security Orchestration, Automation and Response |
| SOC | Security Operations Center / System and Organization Controls (SOC 2) |
| SSO | Single Sign-On |
| SSRF | Server-Side Request Forgery |
| TLS | Transport Layer Security |
| VEX | Vulnerability Exploitability eXchange |
| WAF | Web Application Firewall |
| XSS | Cross-Site Scripting |
| ZTNA | Zero Trust Network Access |
