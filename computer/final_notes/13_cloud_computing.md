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
| Infrastructure as a Service (IaaS) | virtual compute, storage, networking | operating system (OS), patches/configuration above it, apps, data/access | rent a virtual machine (VM) and install a web server |
| Platform as a Service (PaaS) | runtime/platform and deployment environment | application code, data and configuration | deploy web app without managing OS |
| Software as a Service (SaaS) | complete network application | users, data, settings and appropriate access | web mail / office suite |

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
  - Identity and access management (IAM): use least privilege, roles, multifactor authentication (MFA) and short-lived credentials; remove unused accounts/keys.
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

## Responsibility matrix, end-to-end platform choice and paper practice

| Layer / control | IaaS | PaaS | SaaS |
|---|---|---|---|
| Physical data centre, host and core network | Provider | Provider | Provider |
| Guest OS/runtime and patching | Customer (VM guest) | Provider generally manages runtime/OS | Provider manages application stack |
| Application code and configuration | Customer | Customer code/configuration | Provider application; customer configures tenant settings |
| Identity, data classification, sharing and user access | Shared; customer owns configuration and data use | Shared; customer owns application/data/access | Customer still controls users, sharing and data choices |
| Backup/retention and recovery | Customer designs VM/data coverage | Customer checks service features and configures retention | Customer verifies product retention/export/recovery options |

Responsibility is service-specific and contractual; the table is a teaching pattern, not a replacement for a provider's current service matrix.
- Virtualization forms include server/hypervisor, OS/container, platform/runtime, CPU, memory, storage, network, application/desktop and I/O/device virtualization. Hypervisors isolate guest VMs; containers share a host kernel. Abstraction improves pooling/portability but adds overhead, contention, operational complexity and shared failure/security boundaries.
- **One restricted-result portal:** an authenticated web app/API runs on managed platform service; private database stores results; encrypted object storage holds approved exports; queue buffers requests; email/notification service sends a generic “result available” alert (not grades); media service transcodes lesson recordings; CDN serves public course content; analytics aggregates de-identified usage; deployment/IaC and monitoring manage releases; IAM grants registrar write and learner read access. Choose retention, region, collaboration and restore requirements before selecting vendors.
- **July 2026 paper practice (Q36, Q60, Q72):** Q36 Azure is described in the stem as emphasizing integrated services and hybrid-cloud support. Microsoft Learn documents Azure hybrid options including Azure Arc (governing supported resources outside Azure) and Azure Local (Azure-consistent infrastructure at customer locations). This supports the hybrid-cloud cue as of 5 Dec 2026; it does not establish that hybrid support is unique to Azure or settle an unverified exam key. **Q60:** platform for building/deploying apps without managing underlying infrastructure is PaaS. **Q72:** global collaboration with minimal IT overhead points to SaaS's provider-managed application and network access; source-code customization is not the defining advantage.

**Syllabus check:** roots/characteristics, layered architecture, deployment/service models, the listed virtualization categories, hypervisor tradeoffs, service catalogue, cloud threats/security/privacy and authorized posture assessment are covered above.

**Recall:** Who patches the guest OS in IaaS? What remains customer-owned in SaaS? **Scenario:** choose a deployment and service model for a school result portal and justify data access, retention and operations.

## Worked selection scenarios: service, deployment and virtualization

- **Service-model choice for a college enrollment app:**

| Need | Suitable model | Who operates the OS/runtime? | Customer still decides/does |
|---|---|---|---|
| IT team needs custom network rules and full guest-OS control | IaaS VM | Provider runs physical host/hypervisor; college patches guest OS and runtime | Patch/configure VM, app, data, identities, network rules and backups |
| Small team wants to deploy custom code without patching servers | PaaS | Provider generally patches host OS and managed runtime | Secure code/configuration, data, identities, retention and recovery settings |
| Staff need email, office documents and collaboration | SaaS | Provider operates the application stack | Manage accounts, sharing, tenant settings, data choices and available recovery controls |

  A service's named features and contract determine the exact split. Choosing PaaS does not transfer responsibility for correct student-record permissions or data handling.
- **Deployment-model choice:** public course timetables and videos can use a public cloud and CDN for broad access. Identifiable results need authenticated access and tightly restricted storage. An organization may keep a regulated records system on a private environment and connect a public portal to it, forming a hybrid arrangement. A consortium of colleges sharing a governed research platform is a community-cloud scenario. Deployment describes the sharing/organizational scope; it is independent of whether the app uses IaaS, PaaS or SaaS.
- **Virtualization decision on one host:** a Type-1 hypervisor on a physical server can run separate VMs for a legacy Windows records app and a Linux web service; each VM has a guest OS, virtual CPU/memory, virtual disk and virtual NIC. This supports different kernels and stronger workload separation, at the cost of guest-OS patching and resource overhead. For several compatible Linux web components, containers package separate app dependencies while sharing the host kernel; they start quickly and use fewer resources, but kernel sharing means they are not equivalent to separate guest kernels. Neither model removes access-control, patching or capacity-planning duties.
  - **Resource mapping:** virtual CPUs schedule onto physical cores; virtual memory maps to host memory (overcommit can create pressure); virtual disks map to storage volumes/files; virtual NICs connect to virtual switches and physical interfaces. Device/I/O virtualization presents a standard virtual device, with the hypervisor or host mediating access. Contention can slow multiple guests, and failure of one physical host can affect all its VMs unless resilience is designed.

**Sources:** [NIST SP 800-145](https://csrc.nist.gov/pubs/sp/800/145/final); [NIST SP 500-292](https://csrc.nist.gov/pubs/sp/500/292/final); [AWS shared responsibility](https://aws.amazon.com/compliance/shared-responsibility-model/); [Microsoft Learn, Azure hybrid options](https://learn.microsoft.com/azure/architecture/guide/technology-choices/hybrid-considerations) (checked 5 Dec 2026); [CISA cloud architecture](https://www.cisa.gov/resources-tools/resources/cloud-security-technical-reference-architecture); evidence [C13](../final_notes_support/evidence/C13.md).
## Quick check

- Scaling VM count with demand demonstrates elasticity; metered use supports measured service.
- A dedicated provider-hosted cloud may be private; deployment model concerns use/ownership, not only physical location.
- Tenant must configure storage access, identity permissions and data protection correctly.

## Azure service map and provider comparison (checked 5 Dec 2026)

Azure is Microsoft's cloud platform. The following are representative services; product capabilities, names, regional availability, pricing and limits change, so verify the service documentation before designing a live system.

| Need | Azure example | Typical model | College portal use |
|---|---|---|---|
| Virtual machines | Azure Virtual Machines / VM Scale Sets | IaaS | Run a legacy app when the team needs guest-OS control; scale a group of similar VMs |
| Managed web/API hosting | Azure App Service | PaaS | Deploy a web portal without managing its guest OS |
| Event-triggered code | Azure Functions | FaaS/serverless | Create a thumbnail or send a queued notification when an event arrives |
| Container orchestration | Azure Kubernetes Service (AKS) | Managed Kubernetes | Operate a containerized service when orchestration control is needed |
| Object storage | Azure Blob Storage | Managed storage | Store private exports and media with access policy and lifecycle controls |
| Relational database | Azure SQL Database | PaaS | Store structured enrollment/result records |
| Messaging | Azure Service Bus | Managed messaging | Decouple form submission from downstream processing |
| Hybrid governance | Azure Arc | Management/control plane | Inventory and govern supported resources across Azure, other clouds and on-premises |
| Azure-consistent local infrastructure | Azure Local | Hybrid/local infrastructure | Run supported workloads at customer locations where local operation is required |

**Choosing an Azure compute service:** use a VM when OS or software-stack control is a requirement; App Service when deploying a conventional web app/API with managed runtime; Functions when short event-driven work fits the execution model; containers/AKS when packaging and orchestration requirements justify Kubernetes operations. A managed label does not remove application, identity, data, cost or recovery responsibilities. Azure Arc is chiefly a management/governance path for supported distributed resources; it is not itself a blanket conversion of every external workload into Azure PaaS. Azure Local is local infrastructure, not a public Azure region.

**Cross-provider comparison (conceptual, not a feature equivalence):** Azure VM, App Service, Functions, Blob Storage and Azure SQL have broad counterparts in AWS EC2, Elastic Beanstalk/App Runner, Lambda, S3 and managed relational databases, and in Google Compute Engine, App Engine/Cloud Run, Cloud Functions, Cloud Storage and Cloud SQL. Compare runtime/OS needs, database engine compatibility, identity integration, networking, regions, service limits, portability and operational skills. The names are not interchangeable and features/pricing differ; avoid claiming one provider has a unique generic cloud capability based on a short exam cue.

**Worked choice:** for a small college portal, place the web/API on App Service, results in Azure SQL, private PDFs in Blob Storage, and use Service Bus plus Functions for notification work. Use role-based access and a private network path to records; send generic alerts rather than grades. If the existing records application requires a custom guest OS, retain that component on a VM and connect it securely. If some workloads must stay on premises, assess Azure Arc for supported-resource management and Azure Local for supported local infrastructure, then validate feature, residency and recovery requirements. This is a hybrid design only if the connected environments are actually coordinated.

**Sources:** Microsoft Learn, [Azure compute service selection](https://learn.microsoft.com/en-us/azure/app-service/choose-web-site-cloud-service-vm), [key Azure developer services](https://learn.microsoft.com/en-us/azure/developer/intro/azure-developer-key-services), [AWS/Azure compute comparison](https://learn.microsoft.com/en-us/azure/architecture/aws-professional/compute), and [Azure hybrid options](https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/hybrid-considerations) (checked 5 Dec 2026); NIST SP 800-145. Evidence: [C13](../final_notes_support/evidence/C13.md).
