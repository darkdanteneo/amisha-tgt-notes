# 1. Computer Networks

> Syllabus anchor: evolution and fundamentals; communication components and capacity; addressing and switching; transmission media; devices; topologies; HTTP, FTP, SMTP, TCP/IP, HTTPS and Telnet.

## 1.1 Network foundations

- **Computer network:** interconnected devices that exchange data and share resources using agreed rules (protocols).
- **Evolution (exam sequence):** isolated/mainframe terminals → LANs and packet-switched internetworks → TCP/IP Internet → web and mobile/wireless → cloud/IoT.
- **Data communication components:**
  - **Sender / source:** creates data.
  - **Receiver / destination:** accepts data.
  - **Message:** the information being sent.
  - **Medium:** carries the signal.
  - **Protocol:** defines rules and format.
  - Effective communication needs delivery, accuracy, timeliness and, for real-time media, low jitter.
- **Local curriculum bridge (network scale):**
  - PAN (personal devices, very short range) → LAN (home/school/building) → MAN (city-scale) → WAN (regional/global)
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
- **IP address:** logical network-layer identifier used to deliver packets.
  - IPv4: 32 bits, written as four decimal octets.
  - IPv6: 128 bits, written as hexadecimal groups.
  - A MAC address identifies a local network interface; it is not an IP address.
- IPv4 uses a network prefix + host bits; CIDR writes the prefix length (e.g., `192.0.2.0/24`). Private IPv4 ranges: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`.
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
  - If SNR is `x dB`, convert first: `S/N = 10^(x/10)`.
- **Example:** `B = 3 kHz`, `V = 4` gives Nyquist ceiling `2(3000)log₂4 = 12,000 bit/s`; noise may lower the Shannon capacity.
- **Circuit switching:**
  - Reserves an end-to-end path/capacity for the session.
  - Predictable, but idle reserved capacity is wasted.
- **Packet switching:**
  - Splits data into addressed packets; links are statistically shared.
  - Efficient and robust, but delay, order and congestion can vary.
  - Used by the Internet.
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
| IP | Network-layer addressing and best-effort packet delivery | — | No end-to-end delivery guarantee by itself |
| TCP | Reliable, ordered byte stream; connection setup, acknowledgements, flow/congestion control | — | Transport protocol; not an encryption protocol |
| HTTP | Web request/response application protocol | 80 | Stateless semantics; carries web representations |
| HTTPS | HTTP protected by TLS | 443 | TLS provides confidentiality, integrity and server authentication when correctly validated |
| FTP | File transfer control and data channels | 21 control; 20 traditionally active-mode data | Plain FTP is not encrypted; passive mode uses negotiated data port |
| SMTP | Mail submission/relay | 25 relay; 587 submission commonly | Sends mail; POP3/IMAP are for retrieval/access |
| Telnet | Remote text terminal | 23 | Plaintext; use SSH for secure administration |
- **TCP/IP stack (four-layer teaching model):** Application → Transport (TCP/UDP) → Internet (IP) → Link (Ethernet/Wi-Fi). Some texts split physical and data-link into five layers.
- **OSI seven-layer model and approximate TCP/IP mapping** (OSI is a reference model; TCP/IP has no separate session or presentation layers):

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

## Coverage check

- Evolution, definitions, communication components/media/protocols, bandwidth/bit-rate, IP, switching, wired/wireless media, all named devices, four named topologies (+ mesh example), all six named protocols and the OSI-to-TCP/IP layer map are explicitly covered.
- **Practice:**
  - name OSI layers and map them to TCP/IP
  - draw packet encapsulation
  - compare hub/switch/router
  - calculate Nyquist capacity and mesh link count
  - distinguish SMTP from IMAP/POP3 and FTP from HTTP.
  - For the Q85 device/service cue, pair a router with high-speed broadband. A hub, NIC or modem alone does not replace routed ISP access.
- **PYQ check:**
  - Q3 of the located 2026 paper tests a strength of the OSI model
  - see [paper evidence](../raw_data/00_syllabus_and_pyqs/pyq_topic_evidence.md#observed-question-style-examples-paraphrased-locate-by-q-number) and [local paper PDF](../raw_data/00_syllabus_and_pyqs/hprca_computer_teacher_paper_26032_2026.pdf).
- **PYQ cue (secondary memory-based index):**
  - 2026 index tags data-communication terminology (1), network devices (1) and protocols (3)
  - use these only as practice prompts, not verified weighting.

## Sources

- [HPRCA Computer Teacher syllabus](../raw_data/00_syllabus_and_pyqs/hprca_teacher_computer_syllabus.pdf) (source heading 1(a)).
- [IETF RFC 9293 — TCP](https://www.rfc-editor.org/rfc/rfc9293.html); [RFC 791 — IPv4](https://www.rfc-editor.org/rfc/rfc791); [RFC 8200 — IPv6](https://www.rfc-editor.org/rfc/rfc8200); [RFC 1918 — private IPv4](https://www.rfc-editor.org/rfc/rfc1918); [RFC 9110 — HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html); [RFC 959 — FTP](https://www.rfc-editor.org/rfc/rfc959); [RFC 5321 — SMTP](https://www.rfc-editor.org/rfc/rfc5321); [RFC 8446 — TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446).
- [ITU-T X.200 OSI seven-layer reference model](https://www.itu.int/rec/T-REC-X.200/en/); [IETF RFC 1122 Internet host communication layers](https://www.rfc-editor.org/rfc/rfc1122.html).
- [HPU B.Sc. Computer Science syllabus, COMP204TH: Computer Networks](https://hpuniv.ac.in/upload/syllabus/5b86416b64a6bB.Sc.WithComputerScience.pdf) (2018–19 comparator; network models, services, media and security).
- PYQ source/scope notes: [Computer source map](../raw_data/source_notes_01-05.md#pyq-evidence-and-limits).
