# 13. Cloud Computing

## Meaning, origin and core characteristics

- **Cloud computing:** on-demand network access to a shared pool of configurable computing resources that can be rapidly provisioned/released with little management effort.
- Historical path: shared mainframes/time-sharing → distributed/networked systems and virtualization → utility-style internet services → elastic, metered platforms.
- NIST's five essential characteristics:
  1. **On-demand self-service:** customer provisions resources as needed.
  2. **Broad network access:** standard access across client types.
  3. **Resource pooling:** provider shares pooled resources among customers with logical isolation.
  4. **Rapid elasticity:** capacity scales with demand.
  5. **Measured service:** use is metered/monitored for control and billing.
- Hosted server is not automatically cloud; check characteristics and service/deployment model.

## Service models and responsibility

| Model | Provider supplies | Customer mainly manages | Example |
|---|---|---|---|
| IaaS | virtual compute, storage, networking | OS, patches/configuration above it, apps, data/access | rent VM and install web server |
| PaaS | runtime/platform and deployment environment | application code, data and configuration | deploy web app without managing OS |
| SaaS | complete network application | users, data, settings and appropriate access | web mail / office suite |

- Control generally shifts to provider from IaaS → PaaS → SaaS.
- Customer still protects accounts, data, settings and backups appropriate to the service; responsibility varies by service/contract.

## Deployment models

| Model | Use/ownership | Example |
|---|---|---|
| Public | provider serves multiple customers | public website or email |
| Private | one organization, internally or provider-operated | restricted internal system |
| Community | organizations share mission/requirements | public-sector consortium |
| Hybrid | coordinated distinct cloud/on-premise systems | public portal + restricted records |

- Service model and deployment model are independent choices: “what capability is managed for me?” vs “who shares/uses the cloud?”

~~~mermaid
flowchart LR
  A[Service abstraction] --> I[IaaS]
  A --> P[PaaS]
  A --> S[SaaS]
  B[Deployment scope] --> PU[Public]
  B --> PR[Private]
  B --> CO[Community]
  B --> HY[Hybrid]
~~~

- Text fallback: choose one service model (IaaS/PaaS/SaaS) and separately choose one deployment model (public/private/community/hybrid).

## Architecture and virtualization

- **Front end:** device, browser/app and client interface.
- **Network:** internet/private link, DNS, routing and security.
- **Back end:** compute, storage, database, virtualization, management/orchestration, monitoring and security.
- **Resource abstraction:** pools physical resources into VMs, containers, volumes, networks and managed services.

~~~mermaid
flowchart LR
  U[User / browser / app] --> N[Network, DNS, secure connection]
  N --> F[Cloud service front end / API]
  F --> M[Management: IAM, metering, orchestration, monitoring]
  M --> V[Virtualization / resource abstraction]
  V --> C[Compute]
  V --> S[Storage]
  V --> D[Database]
  V --> Q[Queue / media / analytics]
  M --> SEC[Security, backup, audit, policy]
~~~

- Text fallback: client → network/API → management/security plane → virtualization/resource pools → compute, storage, database and application services.
- **Virtualization:** software abstraction lets physical resources host multiple logical resources.
  - **Server/hardware virtualization:**
    - a hypervisor partitions one physical server into VMs
    - Type-1 runs on hardware, Type-2 over a host OS. Each VM usually runs a guest OS.
  - **OS-level virtualization:**
    - containers isolate applications while sharing the host OS kernel
    - they package application dependencies rather than a separate guest kernel.
  - Other forms: CPU, memory, storage, network, desktop and application virtualization:
    - **I/O virtualization** abstracts devices such as virtual NICs, disks and other device interfaces for VMs.
  - Benefits: consolidation, isolation, portability, rapid provisioning, snapshots and utilization.
  - Costs/risks: overhead, contention/noisy neighbor, complexity, shared-failure/security boundary, licensing and lock-in.

## Cloud service categories and examples

| Capability | Typical service | College portal example |
|---|---|---|
| Compute | VM, container, serverless function | admissions/API code |
| Storage | object, block, file | photos, VM disk, shared documents |
| Database | managed relational/NoSQL | student/course records |
| Application | SaaS or hosted app | email, office suite, learning system |
| Queue/email/notification | message queue, hosted email, email/SMS/push service | async forms, user inbox and status alerts |
| Media/delivery | transcoding, CDN/cache | process/deliver lecture video |
| Analytics | logs, warehouse, dashboards | load reports and usage patterns |
| Deployment/management | templates, orchestration, monitoring | repeatable release and alerts |
| Identity/access | IAM roles/users/policies | only registrar edits admissions records |

- **Exam result case**
  - Put approved result file in restricted object storage; publish result pages via compute/CDN.
  - Authenticate access to personal records; do not expose storage bucket publicly.
  - Queue notifications instead of sending every message in a web request.
  - Monitor access; test restore; separate public and private data.

## Cloud security, privacy and vulnerability assessment

- **Threats:** stolen credentials, public-storage misconfiguration, insecure APIs, vulnerable software/images, insider risk, ransomware, data loss, DDoS/outage, tenant isolation failure and accidental deletion.
- **Controls**
  - IAM: least privilege, roles, MFA, short-lived credentials; remove unused accounts/keys.
  - Data: classify/minimize; encrypt in transit/at rest; manage keys; set retention/deletion; back up separately and test restore.
  - Network/API: segment, restrict admin endpoints, validate input, rate-limit, log and monitor.
  - Workload: patch images, scan dependencies, harden defaults, separate dev/test/production.
  - Governance: know provider/customer responsibility, residency/retention rules, incident plan, availability goals and data-export/exit plan.
- **Vulnerability assessment:** authorized, scoped process: inventory → scan/test → validate → rank likelihood/impact → remediate → retest → document.
  - Tool categories/examples:
    - Cloud security posture management (CSPM) flags a public storage bucket or overbroad IAM.
    - VM/container dependency scanners flag known vulnerable OS packages/libraries.
    - Infrastructure-as-code (IaC) scanners flag risky rules such as public admin ingress before deployment.
  - Validate findings before remediation. A scan is not proof of security.
  - Permission and scope must be explicit; never scan systems without authorization.
- **Privacy:** collect minimum necessary data; state purpose; limit access; avoid unnecessary replication; protect identifiers/logs; follow applicable rules.

~~~text
More customer control                                      Less customer control
IaaS: VM/OS/app/data  |  PaaS: app/data/config  |  SaaS: user/settings/data
Provider responsibility increases as the service abstracts more of the stack.
~~~

## Quick check

- Scaling VM count with demand demonstrates elasticity; metered use supports measured service.
- A dedicated provider-hosted cloud may be private; deployment model concerns use/ownership, not only physical location.
- Tenant must configure storage access, identity permissions and data protection correctly.

## Sources

- [NIST SP 800-145](https://csrc.nist.gov/pubs/sp/800/145/final), §2: definition, characteristics, service and deployment models.
- [NIST SP 500-292](https://csrc.nist.gov/pubs/sp/500/292/final): reference architecture and actors.
- [NIST SP 500-322](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.500-322.pdf): evaluating services against NIST characteristics.
- [AWS shared responsibility](https://aws.amazon.com/compliance/shared-responsibility-model/); [CISA Cloud Security Technical Reference Architecture](https://www.cisa.gov/resources-tools/resources/cloud-security-technical-reference-architecture). Provider service details change; check the current service contract/docs.

