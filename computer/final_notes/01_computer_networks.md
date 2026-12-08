# 1. Computer Networks


## 1.1 Network foundations

- **Computer network:** interconnected devices that exchange data and share resources using agreed rules (protocols).
- **Evolution (exam sequence):** isolated/mainframe terminals → local area networks (LANs) and packet-switched internetworks → TCP/IP Internet → web and mobile/wireless → cloud and Internet of Things (IoT).
- **Data communication components:**
  - **Sender / source:** creates data.
  - **Receiver / destination:** accepts data.
  - **Message:** the information being sent.
  - **Medium:** carries the signal.
  - **Protocol:** defines rules and format.
  - Effective communication needs delivery, accuracy, timeliness and, for real-time media, low jitter.
- **Local curriculum bridge (network scale):**
  - Personal area network (PAN): nearby personal devices → LAN: home/school/building → metropolitan area network (MAN): city → wide area network (WAN): regional/global.
  - the Internet is an internetwork of networks.
- **Signal bridge:**
  - analog signals vary continuously
  - digital signals use discrete levels/symbols. Media carry encoded signals, and a digital service may modulate bits onto an analog carrier
  - transmission medium and signal type are separate ideas.
- **Direction of flow:**
  - Simplex: one way.
  - Half duplex: both ways, one at a time.
  - Full duplex: both ways at the same time.
- **Performance terms:**
  - **Bandwidth:** frequency range in hertz (Hz); in everyday ISP usage, often a loose synonym for data capacity.
  - **Bit rate:** bits transferred per second (bit/s); **throughput** is achieved rate; **goodput** excludes protocol overhead/retransmissions.
  - **Latency** = propagation + transmission + processing + queueing delays; **jitter** = variation in delay.
- **Internet Protocol (IP) address:** logical network-layer identifier used to deliver packets.
  - IPv4: 32 bits, written as four decimal octets.
  - IPv6: 128 bits, written as hexadecimal groups.
  - A media access control (MAC) address identifies a local network interface; it is not an IP address.
- IPv4 uses a network prefix and host bits; classless inter-domain routing (CIDR) writes the prefix length (e.g., `192.0.2.0/24`). Private IPv4 ranges: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`.
- **Legacy classful cue (not modern allocation):**
  - A `1–126` (/8 default), B `128–191` (/16), C `192–223` (/24), D `224–239` multicast, E `240–255` experimental/reserved. `127/8` is loopback
  - classful boundaries are superseded by CIDR.
- **Protocol:** a convention for syntax, semantics and timing. A protocol suite is a cooperating set of protocols (e.g., Internet TCP/IP).

## 1.2 Capacity and switching

- **Nyquist (ideal noiseless channel):**
  - Maximum symbol rate = `2B` baud for bandwidth `B` Hz.
  - For `V` signal levels, ideal bit rate `R ≤ 2B log₂(V)` bit/s.
- **Shannon–Hartley (noisy channel):**
  - `C = B log₂(1 + S/N)` bit/s, where `S/N` is a linear power ratio (not dB).
  - If the signal-to-noise ratio (SNR) is `x dB`, convert first: `S/N = 10^(x/10)`.
- **Example:** `B = 3 kHz`, `V = 4` gives Nyquist ceiling `2(3000)log₂4 = 12,000 bit/s`; noise may lower the Shannon capacity.
- **Circuit switching:**
  - Reserves an end-to-end path/capacity for the session.
  - Predictable, but idle reserved capacity is wasted.
- **Packet switching:**
  - Splits data into addressed packets; links are statistically shared.
  - Efficient and robust, but delay, order and congestion can vary.
  - Used by the Internet.
- **Congestion at a router:** when packets arrive faster than an outgoing link can send them, a typical router places packets in that interface's queue, adding queueing delay. If the queue reaches its limit, later arrivals may be dropped (tail drop); active queue management may instead drop or ECN-mark packets before the queue is full. Thus congestion does not guarantee rerouting or reordering; the exact response depends on queue policy and buffer state.
- **Message switching:**
  - Stores and forwards the complete message at each node.
  - Needs a large buffer and can cause delay; no dedicated path is reserved.

## 1.3 Transmission media

| Medium | Signal / use | Strengths | Limits / cues |
|---|---|---|---|
| Twisted-pair copper (UTP/STP) | Electrical; Ethernet LAN | Low cost, easy installation | Distance/interference limits; STP adds shielding |
| Coaxial cable | Electrical; cable broadband/legacy LAN | Better shielding than basic UTP | Bulkier; shared-medium legacy systems |
| Optical fibre | Light; backbone/long distance | High capacity, low attenuation, immune to electromagnetic interference | Fragile handling; optics/termination cost |
| Radio / Wi-Fi | Unguided radio; WLAN/mobile | Mobility, easy access | Shared spectrum, interference, security and range concerns |
| Microwave / satellite | Directional radio links | Long-distance point-to-point / wide-area reach | Line-of-sight; satellite has higher propagation delay |

## 1.4 Network devices and topology

| Device | Main role | OSI-layer cue | Key distinction |
|---|---|---|---|
| Modem | Modulates/demodulates signals for a transmission service | Physical / link boundary | Digital data is adapted to the provider's signalling system |
| NIC / Ethernet adapter | Connects host to network; sends/receives frames | Data link + physical | Has a link-layer MAC address |
| Repeater | Regenerates/retimes a weakened signal | Physical | Extends a link; does not filter traffic |
| Hub | Repeats incoming bits to all ports | Physical | One shared collision domain; largely obsolete |
| Switch | Forwards frames using a MAC table | Data link | Separates collision domains per port; unknown unicast is flooded in its VLAN |
| Router | Forwards packets between IP networks using a routing table | Network | Separates broadcast domains; selects next hop |
| RJ45 | Common name for the 8P8C modular Ethernet plug/jack | Connector | Connector, not a protocol or network device |

- **Common topologies:**
  - **Bus:** one shared backbone; inexpensive, but a backbone break affects the segment and contention grows.
  - **Star:** nodes connect to central switch/hub; easy to add/troubleshoot; central-device failure affects the LAN.
  - **Ring:** each node links to neighbours; orderly access possible; a break can disrupt a basic single ring.
  - **Tree:** hierarchical stars; scalable; upper-level link/device is a dependency.
  - **Mesh:** multiple alternate paths; resilient, but costly/cable-intensive.
- Link count for a fully connected mesh of `n` nodes: `n(n−1)/2`; e.g., 5 nodes need `10` links.

```text
BUS:    A──B──C──D        STAR:       A
                                     │
                                  B──SW──C
                                     │
                                     D
RING:   A──B              TREE:       R
         │  │                         / \\
        D──C                        S1   S2
                                      /\\  /\\
                                     A B C D
```

```mermaid
flowchart LR
  Internet((Internet)) --- R[Router]
  R --- S[LAN switch]
  S --- PC1[PC / NIC]
  S --- AP[Wi-Fi access point]
  AP --- Phone[Wireless client]
  S --- Server[Local server]
```

```text
Internet — router — switch — {wired PC, server, Wi-Fi access point — wireless client}
```

## 1.5 Internet protocol suite and named protocols

| Protocol | Purpose / layer | Default port(s) | Exam distinction |
|---|---|---:|---|
| Internet Protocol (IP) | Network-layer addressing and best-effort packet delivery | — | No end-to-end delivery guarantee by itself |
| Transmission Control Protocol (TCP) | Reliable, ordered byte stream; connection setup, acknowledgements, flow/congestion control | — | Transport protocol; not an encryption protocol |
| Hypertext Transfer Protocol (HTTP) | Web request/response application protocol | 80 | Stateless semantics; carries web representations |
| HTTPS | HTTP protected by Transport Layer Security (TLS) | 443 | TLS provides confidentiality, integrity and server authentication when correctly validated |
| File Transfer Protocol (FTP) | File transfer control and data channels | 21 control; 20 traditionally active-mode data | Plain FTP is not encrypted; passive mode uses negotiated data port |
| Simple Mail Transfer Protocol (SMTP) | Mail submission/relay | 25 relay; 587 submission commonly | Sends mail; POP3/IMAP are for retrieval/access |
| Telnet | Remote text terminal | 23 | Plaintext; use SSH for secure administration |
- **TCP/IP stack (four-layer teaching model):** Application → Transport (TCP/UDP) → Internet (IP) → Link (Ethernet/Wi-Fi). Some texts split physical and data-link into five layers.
- **Open Systems Interconnection (OSI) seven-layer model and approximate TCP/IP mapping** (OSI is a reference model; TCP/IP has no separate session or presentation layers):

| OSI layer (7 → 1) | Main function; example | TCP/IP four-layer mapping |
|---|---|---|
| 7 Application | Network service for software; HTTP | Application |
| 6 Presentation | Data representation/encoding; ASCII or JPEG | Application |
| 5 Session | Start, manage and end dialogs; NetBIOS session service | Application |
| 4 Transport | Process-to-process delivery/ports; TCP | Transport |
| 3 Network | Logical addressing/routing; IP / router | Internet |
| 2 Data Link | Frames, MAC addressing, link access; Ethernet / switch | Link |
| 1 Physical | Signal transmission as bits; UTP cable / repeater | Link |

  Mapping is by broad function, not a strict one-to-one protocol boundary; the five-layer teaching model splits TCP/IP Link into Data Link and Physical.
- **Encapsulation:** application message → transport segment → IP packet → link frame → bits. Each lower layer adds its header; receiver removes it in reverse order.

```mermaid
flowchart TB
  A[Application data: HTTP / SMTP / FTP]
  T[Transport segment: TCP header + data]
  N[Internet packet: IP header + segment]
  L[Link frame: Ethernet / Wi-Fi header + packet]
  P[Signals: bits over cable / radio / fibre]
  A --> T --> N --> L --> P
```

```text
HTTP message → TCP segment → IP packet → Ethernet/Wi-Fi frame → signals
```

- **HTTP request path:**
  - URL hostname → DNS lookup → IP packet route → TCP connection for HTTP/1.1 or HTTP/2 (HTTP/3 uses QUIC/UDP) → request/response
  - HTTPS wraps HTTP in TLS.
- **Names vs addresses:** domain names are human-readable; DNS resolves names to IP addresses. URL includes scheme, host and optional port/path/query/fragment.

## 1.6 Fast checks and exam traps

- Bandwidth is not automatically equal to throughput; protocol overhead, congestion and errors reduce useful rate.
- Hub broadcasts at physical layer; switch forwards frames by MAC; router forwards packets by IP.
- A switch does not choose Internet routes; a router does.
- TCP is reliable/ordered but adds overhead; IP alone is best-effort.
- HTTPS is HTTP over TLS; it is not a different replacement for HTTP semantics.
- Telnet and FTP credentials/data are unprotected on plain connections.
- RJ45 is the common connector name; Ethernet is a family of link technologies.

## 1.7 Routing, DNS, Path MTU and access failover

- **Layer service vs peer protocol:** a layer offers a service at its boundary (for example, transport offers process-to-process delivery to applications); peer entities follow a protocol across the network. The service describes *what* is offered; the protocol describes *how* peers coordinate.
- **IPv4 prefix example:** `192.0.2.130/26` has 26 network bits and 6 host bits. The subnet mask is `255.255.255.192`; blocks are 64 addresses, so this address belongs to `192.0.2.128/26` (host offsets 0–63). In this example `.128` is the network address and `.191` broadcast; usable host range `.129–.190`. `/31` and `/32` have special point-to-point/host use; do not apply the usual two-address subtraction blindly.
- **DNS lookup trace:** browser asks a recursive resolver for `www.school.example`; a cache hit returns immediately. On a miss, a resolver follows root → `.example` authoritative delegation → zone's authoritative server, caches records for their TTL, and returns the answer. A stub resolver usually talks to a recursive resolver; authoritative servers publish zone data.

| Record | Carries | Typical use |
|---|---|---|
| A | IPv4 address | Name to IPv4 mapping |
| AAAA | IPv6 address | Name to IPv6 mapping |
| CNAME | Canonical target name | Alias; target is then resolved (cannot normally coexist with other data at that owner name) |
| MX | Mail exchanger name + preference | Route mail for a domain; lower preference value is tried first |

- **DNSSEC chain of trust:** parent zone publishes a DS digest of the child DNSKEY; child signs DNS data with a zone-signing key and publishes DNSKEY plus RRSIG. A validator starts from a configured trust anchor, validates parent signatures, checks child DNSKEY against parent DS, then verifies the requested RRset's RRSIG. A delegation with no DS is *insecure* (not authenticated, but not automatically bogus). Bad/missing signatures, expired data, mismatched DS/DNSKEY or broken parent chain can make validation fail; a validating resolver may return SERVFAIL.
- **Repair a broken chain:** if signatures in `example.edu` are valid but the `.edu` parent has no DS for the child, validators cannot authenticate the child's DNSKEY. Publish the correct DS at `.edu` (computed from the child DNSKEY); do not change the child records merely to extend TTL or add nameservers. Missing DS by itself ordinarily marks an unsigned/insecure delegation; a repeated SERVFAIL in an explicitly end-to-end signed setup points to an inconsistent/broken expected chain and should be diagnosed at the parent delegation.
- **IPv4 fragmentation and Path MTU Discovery:** DF asks routers not to fragment a datagram. If packet size exceeds an outgoing link MTU and DF is set, the router drops it and should send ICMP Destination Unreachable / fragmentation needed with the next-hop MTU (where available). The source lowers packet size and retries. Filtering this feedback can create a PMTU black hole. IPv6 routers do not fragment transit packets; source-side packetization and ICMPv6 Packet Too Big handle PMTU.
- **Access equipment:** modem modulates/demodulates on cable/DSL; ONT terminates the provider's fibre optical link. A router forwards between WAN and LAN and often performs NAT/firewall functions. An access point bridges Wi-Fi clients to the LAN; a switch forwards Ethernet frames inside a LAN.
- **Failover exercise:** primary fibre ONT → WAN1 on dual-WAN router; backup 4G/5G modem → WAN2. Configure link/health checks to a stable external target, fail over when WAN1 is unusable, and fail back after a stable recovery interval. A second port on the same ONT/provider path is not independent redundancy; state that failover may change public IP and disrupt existing sessions.

## 1.8 July 2026 paper practice

- **Q3/Q54 (OSI and protocols):** explain the seven-layer model as a teaching/reference framework and map application, transport, Internet/network and link functions approximately to TCP/IP. HTTP is application layer; TCP is transport; IP routes packets. The candidate-response selections are not validated answer-key evidence.
- **Q26/Q32/Q40 (DNS):** trace cache miss and delegation; identify A/AAAA/CNAME/MX. For Q26's signed-child scenario, a valid child RRSIG is insufficient if the parent DS is absent; publish the matching DS at `.edu` to anchor the child DNSKEY. No DS ordinarily means insecure delegation; a deliberately signed end-to-end chain with a missing parent link is not validated and can produce SERVFAIL.
- **Q40 (DF/MTU):** a 1500-byte IPv4 datagram meets a 1400-byte next-link MTU with DF=1: drop, report ICMP fragmentation-needed, let sender reduce size and retransmit. If feedback is filtered, the connection can stall.
- **Q75 (switching):** an overloaded outgoing link typically queues an arriving packet if buffer space is available; if the queue is full or AQM signals congestion, the packet may be dropped or marked. The stem omits queue state/policy, so queueing is the usual introductory answer, but not an invariant outcome. Circuit switching reserves capacity; packet switching shares links, so delay/loss can vary. TCP reorders its byte stream; IP itself does not promise order.
- **Q85 (reliable access):** choose router for WAN failover, modem/ONT to terminate each access technology, and a distinct provider/medium for backup. Verify endpoint health, not only cable link. Practice only; final key not archived locally.

## 1.9 Worked subnet, packet, service and DNSSEC cases

### CIDR subnet arithmetic

For `192.168.10.77/27`, `/27` leaves `32−27=5` host bits. The mask is `255.255.255.224`; each block has `2⁵=32` addresses. The last-octet block boundaries are 0, 32, 64, 96, …; 77 lies in `[64,95]`.

| Quantity | Result | Check |
|---|---|---|
| Network address | `192.168.10.64` | Set the five host bits to zero |
| Broadcast | `192.168.10.95` | Set the five host bits to one |
| Usable range (ordinary subnet) | `.65` through `.94` | Excludes network and broadcast |
| Total / conventional usable addresses | 32 / 30 | `2⁵`, then subtract 2 |

For a `/26`, there are `2^(32−26)=64` addresses per block and mask `255.255.255.192`; `192.0.2.130/26` is therefore network `.128`, broadcast `.191`, usable `.129–.190`. For a required subnet count, borrow the smallest `s` bits satisfying `2^s ≥ number of subnets`; for host capacity, retain enough host bits `h` that `2^h−2 ≥ required hosts` (except special `/31` point-to-point and `/32` host routes). Example: 6 ordinary subnets each needing 25 hosts from a `/24`: 5 host bits give 30 usable, leaving a `/27`; eight `/27`s fit, so 6 can be allocated.

### Packet walk: browser to a remote web server

Assume a host sends HTTPS to a server outside its LAN. The browser creates an HTTP request; TLS protects it; TCP (HTTP/1.1 or HTTP/2) carries the byte stream; IP addresses route the packet; Ethernet or Wi-Fi sends a local frame to the next hop. At a router, the incoming link frame is removed and a new outgoing-link frame is built, while the IP packet is forwarded (subject to TTL/hop-limit and routing). At the server, encapsulation is reversed and the application receives the request. HTTP/3 instead uses QUIC over UDP, so do not claim every HTTPS exchange uses TCP.

| Layer / example | Unit / identifier | Action in this trip |
|---|---|---|
| Application: HTTP | Request/response, host/path/headers | Names the web operation/resource |
| Presentation/session functions: TLS | Protected records / cryptographic session | Confidentiality, integrity, server authentication when validated |
| Transport: TCP or QUIC/UDP | Ports; TCP segment or UDP datagram | Process delivery; TCP provides ordered reliable stream |
| Internet: IP | Source/destination IP; packet | Chooses routed path between networks |
| Link: Wi-Fi/Ethernet | Local MAC addresses; frame | Delivers to next hop on one link |
| Physical | Bits/signals | Encodes across radio, copper or fibre |

### Conventional ports: use with transport and service caveats

| Service | Conventional port | Transport / note |
|---|---:|---|
| DNS | 53 | UDP for many queries; TCP also used, including zone transfer and some responses |
| DHCPv4 | 67 server, 68 client | UDP broadcast/client configuration |
| SSH | 22 | TCP, encrypted remote shell |
| HTTP / HTTPS | 80 / 443 | Traditionally TCP; HTTP/3 uses QUIC over UDP 443 |
| SMTP relay / submission | 25 / 587 | TCP; secure submission commonly upgrades/protects with TLS |
| POP3 / IMAP | 110 / 143 | TCP; implicit-TLS variants commonly use 995 / 993 |
| FTP control | 21 | TCP; data channel is separate and active/passive behavior differs |

Port numbers are defaults/conventions, not proof that a service is present or secure. Firewalls and deployments can use other ports.

### DNSSEC validation outcomes

Use the resolver's trust anchor and walk the delegation. For `www.child.example`, validate the signed parent data, verify the child's DNSKEY against the parent's DS, and verify the requested RRset's RRSIG with the trusted child key.

| Observed condition | Validation classification / consequence |
|---|---|
| Parent has matching DS; child DNSKEY matches; RRset signature valid and current | Secure: authenticated answer |
| Parent has no DS for child | Insecure delegation: DNS answer may be returned without DNSSEC authentication; absence alone is not bogus |
| DS exists but no child key matches, or required RRSIG is invalid/expired | Bogus: validation fails; validating resolver typically returns SERVFAIL |
| Signed child works when queried directly, but signed parent chain has wrong/missing DS | Chain is broken; correct the DS at parent based on child key, then allow for publication/cache TTLs |

Do not “fix” a no-DS insecure delegation by assuming signatures in the child are already authenticated: without the parent link, the resolver cannot establish trust. Conversely, a deliberately unsigned child with no DS is not automatically an error.

### MTU calculation and black-hole diagnosis

An outgoing interface MTU is 1400 bytes. An IPv4 datagram is 1500 bytes and has DF=1. It exceeds MTU by 100 bytes, so a router must not fragment it; it drops the packet and returns ICMP Destination Unreachable / fragmentation needed (type 3, code 4), with next-hop MTU where supported. The sender reduces packet size and retransmits. If that ICMP feedback is filtered, large packets may stall while smaller handshake packets succeed: a Path MTU Discovery black hole. IPv6 routers never fragment transit packets; the source reacts to ICMPv6 Packet Too Big. MTU includes IP header and payload; do not subtract Ethernet headers as part of the IP MTU comparison.

## Syllabus check

- §1(a) topics appear in §§1.1–1.8: network concepts, capacities, media, topology/devices, addressing, models, protocols, switching, DNS and PMTU.

## Sources

- Peterson and Davie, [Computer Networks: A Systems Approach](https://book.systemsapproach.org/), chapters on LANs, switching, routing and DNS.
- [ITU-T X.200](https://www.itu.int/rec/T-REC-X.200/en/); [RFC 1035](https://www.rfc-editor.org/rfc/rfc1035); [RFC 4035](https://www.rfc-editor.org/rfc/rfc4035); [RFC 791](https://www.rfc-editor.org/rfc/rfc791); [RFC 1191](https://www.rfc-editor.org/rfc/rfc1191); [RFC 7567](https://www.rfc-editor.org/rfc/rfc7567) (queue management and congestion signals); [RFC 8200](https://www.rfc-editor.org/rfc/rfc8200).
- [IANA Service Name and Transport Protocol Port Number Registry](https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml); subnet and packet calculations in §1.9 are direct binary/block-size derivations. DNSSEC cases use RFC 4035; PMTU cases use RFCs 1191 and 8200.
- Local syllabus §1(a), pp. 1–2; July 2026 paper Q3, Q26, Q32, Q40, Q54, Q75, Q85, local copy described in [C01 evidence](../final_notes_support/evidence/C01.md).
