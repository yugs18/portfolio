import type { FeaturedProject, SkillCategory } from "@/types/portfolio";

export const PROFILE = {
  name: "Yug Sharma",
  handle: "yugs18",
  htbHandle: "@ShadowKiller000",
  location: "Kolkata, West Bengal, India",
  email: "yugs1511@gmail.com",
  githubUrl: "https://github.com/yugs18",
  htbProfileUrl:
    "https://profile.hackthebox.com/profile/01a1da02-4a48-7170-809c-c988453f9aef",
  headline: "Cybersecurity, Systems Programming & Networking — Learning by Building",
  subheadline:
    "Aspiring security and Red Team engineer building practical foundations from scratch in C, Linux, TCP/IP networking, and application security.",
  philosophy:
    "Master the fundamentals. Build from scratch. Break things. Fix them. Understand them.",
  interests: [
    "Cybersecurity",
    "Red Team Foundations",
    "Systems Programming",
    "Linux",
    "Networking",
  ],
};

export const ABOUT_CONTENT = {
  summary:
    "I am an early-career developer and cybersecurity learner based in Kolkata, India, focused on understanding how software, operating systems, and networks behave beneath high-level abstractions. Rather than treating tools as black boxes, I study core mechanics—writing socket programs and shared-library hooks in C, documenting OS theory and Linux workflows, and building security-minded Python utilities with automated tests.",
  pillars: [
    {
      label: "What I Build",
      detail:
        "Security-conscious CLI diagnostics (webcheck-report), small offensive/defensive web utilities (httppeek, portpeek, authz-matrix, SQLi demos), and low-level C programs (LD_PRELOAD SOCKS4 redirection, RC4 stream encryption, raw BSD sockets).",
    },
    {
      label: "What I Am Learning",
      detail:
        "Web application exploitation and defense (SQL injection, SSRF, Broken Access Control, authentication enumeration), Red Team fundamentals on Hack The Box, Linux process/memory internals, and Data Structures & Algorithms in C++.",
    },
    {
      label: "Problem-Solving Approach",
      detail:
        "Reproduce behavior manually before automating, separate verified observations from assumptions, write deterministic test cases (including negative security cases), and explicitly document limitations and threat boundaries.",
    },
    {
      label: "Current Direction",
      detail:
        "Bridging systems programming (C, Linux, sockets) with practical offensive and defensive security engineering—building toward Red Team capability through verifiable lab work and clean engineering.",
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description:
      "Languages actively used across CLI tooling, systems labs, and algorithmic practice.",
    items: [
      {
        name: "Python",
        level: "Proficient",
        evidence:
          "Standard-library HTTP/TLS tooling, socket scanners, sqlite3 demos, and unittest suites (webcheck-report, cyber-lab).",
      },
      {
        name: "C",
        level: "Working Knowledge",
        evidence:
          "Pointers, manual memory management, BSD sockets, RC4 stream cipher, and LD_PRELOAD hooks (c repository).",
      },
      {
        name: "C++",
        level: "Working Knowledge",
        evidence:
          "Structured DSA problem-solving covering sorting, binary search, arrays, strings, and linked lists (cpp repository).",
      },
      {
        name: "SQL",
        level: "Working Knowledge",
        evidence:
          "Relational queries, UNION injection mechanics, and parameterized query mitigation in SQLite.",
      },
      {
        name: "HTML / CSS",
        level: "Working Knowledge",
        evidence:
          "Foundational semantic markup and layouts (Little-Taco-Shop, Wonders_Of_India).",
      },
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    description:
      "Practical application security concepts, defensive engineering, and hands-on labs.",
    items: [
      {
        name: "Web Vulnerability Analysis (SQLi, SSRF, IDOR, Auth)",
        level: "Working Knowledge",
        evidence:
          "10 documented PortSwigger Web Security Academy lab write-ups with Burp Suite evidence in cyber-lab.",
      },
      {
        name: "SSRF Defense & Destination Filtering",
        level: "Working Knowledge",
        evidence:
          "Global-unicast IP filtering, IPv4-mapped IPv6 handling, and pinned socket transport in webcheck-report.",
      },
      {
        name: "Attack-Surface Mapping & Request Diffing",
        level: "Working Knowledge",
        evidence:
          "Systematic path, parameter, User-Agent, and HTTP method experiments documented with Burp Repeater.",
      },
      {
        name: "Red Team & Offensive Security Foundations",
        level: "Currently Learning",
        evidence:
          "Hack The Box Apprentice progression (Level 20, 6,310 XP, 6 Academy badges) and Linux privilege concepts.",
      },
    ],
  },
  {
    id: "networking",
    title: "Networking",
    description:
      "Protocol-level understanding across transport, resolution, and proxy layers.",
    items: [
      {
        name: "TCP/IP & BSD Socket Programming",
        level: "Working Knowledge",
        evidence:
          "Raw C TCP client/server (sockets.c, srv.c) and Python connect_ex port probing (portpeek).",
      },
      {
        name: "HTTP/HTTPS & TLS Certificate Verification",
        level: "Working Knowledge",
        evidence:
          "Custom HTTPConnection/HTTPSConnection pinning and SNI/SAN verification tests in webcheck-report.",
      },
      {
        name: "DNS Resolution & IDNA Normalization",
        level: "Working Knowledge",
        evidence:
          "Bounded getaddrinfo() worker pool and TOCTOU reduction via pinned sockaddr tuples.",
      },
      {
        name: "SOCKS4 Proxy Framing",
        level: "Working Knowledge",
        evidence:
          "Binary CONNECT request/response packet parsing in toralize (C).",
      },
    ],
  },
  {
    id: "os",
    title: "Operating Systems",
    description:
      "Linux environment fluency paired with foundational OS theory study.",
    items: [
      {
        name: "Linux (Ubuntu VM)",
        level: "Working Knowledge",
        evidence:
          "Daily CLI workflow, FHS hierarchy, $PATH/env configuration, links, vim/nano, and iproute2 (linux-notes).",
      },
      {
        name: "OS Architecture & Memory Concepts",
        level: "Working Knowledge",
        evidence:
          "Documented study notes on processes, threads, CPU scheduling, synchronization, deadlocks, and paging.",
      },
      {
        name: "Dynamic Linking & Syscall Interposition",
        level: "Currently Learning",
        evidence:
          "Overriding libc connect() via LD_PRELOAD, dlsym(RTLD_NEXT), and dup2() FD replacement in toralize.",
      },
    ],
  },
  {
    id: "systems",
    title: "Systems Programming",
    description:
      "Low-level resource control, binary layouts, and shared object builds.",
    items: [
      {
        name: "POSIX I/O & File Descriptors",
        level: "Working Knowledge",
        evidence:
          "Low-level read(), write(), close(), and dup2() usage in getnextline and toralize.",
      },
      {
        name: "Memory Layout & Stream Ciphers",
        level: "Working Knowledge",
        evidence:
          "Heap allocation, pointer inspection (memory.c), and RC4 KSA/PRGA byte permutation (arcfour).",
      },
      {
        name: "Shared Libraries & Makefiles",
        level: "Working Knowledge",
        evidence:
          "Building position-independent shared objects (.so) with gcc -fPIC -shared and Makefiles.",
      },
    ],
  },
  {
    id: "tools",
    title: "Development & Security Tools",
    description:
      "Toolchain used to build, test, intercept, and verify code behavior.",
    items: [
      {
        name: "Git & GitHub / Actions CI",
        level: "Proficient",
        evidence:
          "Versioned repositories with structured commits and multi-version Python CI matrices (3.12–3.14).",
      },
      {
        name: "Burp Suite (Proxy, Repeater, Intruder)",
        level: "Working Knowledge",
        evidence:
          "Captured request/response evidence across 10 PortSwigger labs and local attack-surface experiments.",
      },
      {
        name: "Python unittest & Local TLS Fixtures",
        level: "Working Knowledge",
        evidence:
          "90 passing automated tests combined across webcheck-report (61) and cyber-lab tools (29).",
      },
      {
        name: "GCC, Make & Python venv",
        level: "Working Knowledge",
        evidence:
          "C compilation (-O2 -Wall) and isolated Python virtual environments on Ubuntu Linux.",
      },
    ],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    slug: "webcheck-report",
    name: "webcheck-report",
    tagline:
      "Security-conscious HTTP/HTTPS diagnostic CLI with SSRF destination filtering, pinned TCP sockets, and atomic JSON reporting.",
    status: "Active Prototype · Phase 2 Hardening Reviewed",
    classification: "Cybersecurity Tooling · Python Stdlib",
    repoUrl: "https://github.com/yugs18/webcheck-report",
    description:
      "A standalone, zero-third-party-dependency Python command-line utility that validates HTTP/HTTPS URLs, filters resolved DNS addresses against a strict global-unicast IP policy, connects directly to an approved socket address while preserving the original hostname for TLS SNI/SAN verification, and writes atomic UTC-timestamped JSON reports.",
    problemSolved:
      "Standard HTTP client wrappers silently resolve DNS twice, follow open redirects into internal networks, or accept loopback/link-local/IPv4-mapped IPv6 targets—creating Server-Side Request Forgery (SSRF) and DNS-rebinding (TOCTOU) risks when checking URLs.",
    technologies: [
      "Python 3.12+",
      "http.client & ssl",
      "socket & ipaddress",
      "threading (BoundedSemaphore)",
      "unittest",
      "GitHub Actions CI",
    ],
    technicalFeatures: [
      "Strict IP policy requiring is_global while explicitly rejecting multicast, scoped IPv6 (%zone), loopback, link-local, private, unspecified, and reserved ranges (including IPv4-mapped IPv6 unwrapping).",
      "Custom PinnedHTTPConnection / PinnedHTTPSConnection subclasses that connect directly to the validated sockaddr tuple without a second DNS lookup.",
      "Preserves the original normalized IDNA hostname for TLS SNI and certificate SAN verification using Python's default SSL verification context.",
      "Bounded DNS worker pool (max 4 concurrent daemon threads via BoundedSemaphore) and a 10-second CLI wall-clock supervisor.",
      "Redirect reporting without automatic following, plus optional --except-status policy and atomic tempfile + os.replace() JSON persistence.",
    ],
    whatIImplemented: [
      "Modular package architecture separating URL validation (url_validator.py), pinned transport & DNS policy (http_client.py), atomic report serialization (report.py), and CLI supervision (__main__.py).",
      "61 unit and local HTTPS integration tests using test-only CA/server/wrong-SAN certificates under tests/fixtures/.",
      "Explicit ROADMAP.md and docs/security/SECURITY_DEPLOYMENT.md documenting egress-firewall and process-isolation prerequisites.",
      "GitHub Actions CI matrix testing Python 3.12, 3.13, and 3.14.",
    ],
    technicalChallenges: [
      "Python's blocking socket.getaddrinfo() has no native timeout parameter—solved caller wait bounding using a semaphore-capped daemon thread pool while clearly documenting thread-slot retention.",
      "Ensuring custom pinned TCP connections still pass the original hostname (not the raw IP literal) into ssl.SSLContext.wrap_socket(server_hostname=...) so TLS certificate verification remains intact.",
      "Handling Python 3.12.4 vs 3.13 ipaddress classification changes and IPv4-mapped IPv6 edge cases deterministically in tests.",
    ],
    whatILearned: [
      "Application-level SSRF checks reduce risk but cannot replace OS/network egress firewalls against DNS64/NAT64 or kernel routing nuances.",
      "How to design testable networking code by isolating socket creation, TLS wrapping, and atomic filesystem writes.",
      "The discipline of documenting honest security boundaries instead of overclaiming production readiness.",
    ],
    verificationSummary:
      "Verified locally: python3 -m unittest discover -s tests -v ran 61 tests in 0.77s — all 61 passed (including trusted SAN pass, wrong-SAN rejection, and untrusted CA rejection).",
    honestLimitations: [
      "Explicitly scoped as an early-stage CLI prototype for manually checking authorized public URLs—not a standalone security boundary for multi-tenant untrusted URLs.",
      "Custom destination ports in URLs are allowed at the application layer; production deployments must enforce port allowlists (80/443) at the egress firewall.",
      "Daemon thread supervision bounds the standalone CLI process, not embedded long-running library callers.",
    ],
    liveDemoNote:
      "CLI tool with local HTTPS integration tests — no hosted web demo.",
    modules: [
      {
        name: "URL & IDNA Policy",
        path: "webcheck/url_validator.py",
        summary:
          "Enforces HTTP/HTTPS schemes, rejects embedded credentials, validates ports, and normalizes Unicode hostnames via IDNA.",
        verification: "Covered by test_url_validator.py & test_hostname_policy.py",
      },
      {
        name: "Pinned Transport & IP Filter",
        path: "webcheck/http_client.py",
        summary:
          "Bounded DNS resolver, global-unicast IP policy, connection retries within deadline, and pinned HTTP/HTTPS socket subclasses.",
        verification:
          "Covered by test_network_safety.py, test_http_client.py & test_https_integration.py",
      },
      {
        name: "CLI Supervisor & Atomic Reports",
        path: "webcheck/__main__.py & webcheck/report.py",
        summary:
          "10s wall-clock supervisor, structured exit codes (0/1/2), --except-status handling, and atomic UTF-8 JSON output.",
        verification: "Covered by test_cli.py & test_report.py",
      },
    ],
    diagramTitle: "webcheck-report // Pinned Request & SSRF-Filter Pipeline",
    diagramSubtitle:
      "How a URL is validated, resolved, filtered, pinned, and reported without double DNS resolution.",
  },
  {
    slug: "cyber-lab",
    name: "cyber-lab",
    tagline:
      "Structured cybersecurity learning lab combining custom Python inspection tools, automated tests, Burp Suite evidence, and 10 PortSwigger lab reports.",
    status: "Active Learning Lab · 33 Commits",
    classification: "Offensive & Defensive Web Security · Python / Burp Suite",
    repoUrl: "https://github.com/yugs18/cyber-lab",
    description:
      "A hands-on security engineering notebook and toolkit repository documenting core networking/HTTP internals alongside small, single-purpose Python security utilities and reproducible PortSwigger Web Security Academy lab reports.",
    problemSolved:
      "Bridges passive reading with hands-on verification: turning web security concepts (attack surface mapping, SQL injection, broken access control, SSRF, and TCP probing) into runnable code, unit tests, and redacted Burp Suite evidence.",
    technologies: [
      "Python 3",
      "sqlite3 & socket",
      "Burp Suite (Proxy / Repeater / Intruder)",
      "unittest",
      "C (memory pointer lab)",
      "Markdown Technical Notes",
    ],
    technicalFeatures: [
      "httppeek: CLI HTTP response & redirect inspector with URL normalization, header extraction, timing, and optional body export.",
      "authz-matrix: Role-Based Access Control (RBAC) policy checker validating admin, user, and anonymous actions against an expected permission matrix.",
      "sqlite-injection-demo: Isolated in-memory SQLite comparison contrasting unsafe string concatenation against parameterized queries.",
      "portpeek & sysprobe: Raw TCP connect_ex port scanner with errno mapping and local Linux interface probing.",
      "10 PortSwigger Web Security Academy lab write-ups (6 SQLi/UNION, 2 Access Control/IDOR, 1 SSRF, 1 Username Enumeration) with redacted Burp screenshots.",
    ],
    whatIImplemented: [
      "29 automated unit tests across httppeek (16), authz-matrix (7), and sqlite-injection-demo (6).",
      "8-screenshot Burp Repeater attack-surface comparison experiment testing baseline paths, query parameters, User-Agent variance, and GET vs HEAD.",
      "Comprehensive reference notes covering HTTP (65 KB), Networking (60 KB), SQL & SQLi (35 KB), Web Security (32 KB), and a structured Web Security Testing Checklist.",
    ],
    technicalChallenges: [
      "Building deterministic HTTP tests for httppeek without external network flakiness (mocking local test responses and validating redirect normalization).",
      "Documenting Burp Intruder/Repeater exploitation steps clearly while maintaining strict evidence hygiene (no leaked session cookies or lab hostnames).",
      "Separating intentionally vulnerable educational functions (unsafe_lookup) cleanly from safe patterns.",
    ],
    whatILearned: [
      "How subtle response differences (status codes, error wording, length) expose username enumeration and authorization flaws.",
      "Why authorization must be enforced per-action and per-object on the server rather than hidden in UI routes.",
      "How parameterized SQL separates query structure from user data at the driver level.",
    ],
    verificationSummary:
      "Verified locally: all 29 unit tests pass (httppeek: 16/16, authz-matrix: 7/7, sqlite-injection-demo: 6/6).",
    honestLimitations: [
      "Educational lab toolkit—not intended for unauthorized scanning or production security assessments.",
      "sysprobe.py hardcodes the VMware interface name (ens33) and will raise ValueError on hosts with different NIC names.",
      "authz_matrix.py stores hardcoded demo credentials ('admin123', 'user123') for its local CLI matrix exercise and leaves interactive main() commented out.",
    ],
    liveDemoNote:
      "Local CLI labs, unit tests, and Markdown reports — no hosted web demo.",
    modules: [
      {
        name: "httppeek",
        path: "projects/python-programs/httppeek/",
        summary:
          "CLI HTTP inspector recording status, headers, redirect final URL, and response timing.",
        verification: "16/16 unittest cases passing",
      },
      {
        name: "sqlite-injection-demo",
        path: "projects/python-programs/sqlite-injection-demo/",
        summary:
          "In-memory SQLite demonstration of `' OR 1=1 --` impact on string-formatted vs parameterized queries.",
        verification: "6/6 unittest cases passing",
      },
      {
        name: "authz-matrix & portpeek",
        path: "projects/python-programs/authz-matrix/ & portpeek/",
        summary:
          "RBAC policy verifier and raw TCP socket port checker with errno status reporting.",
        verification: "7/7 authz-matrix tests passing",
      },
      {
        name: "PortSwigger Labs & Notes",
        path: "labs/ & notes/",
        summary:
          "10 documented web security labs (SQLi, SSRF, IDOR, Auth) and 260+ KB of systems/networking/web notes.",
        verification: "Documented with Burp Suite screenshots",
      },
    ],
    diagramTitle: "cyber-lab // Security Toolkit & Lab Workflow",
    diagramSubtitle:
      "How local Python probes, test suites, and Burp Suite lab evidence connect.",
  },
  {
    slug: "c",
    name: "c (Systems & Security Primitives)",
    tagline:
      "Low-level C implementations exploring LD_PRELOAD syscall hooking, SOCKS4 proxy framing, RC4 encryption, POSIX I/O, and raw TCP sockets.",
    status: "Completed Learning Projects · 27 Commits",
    classification: "Systems Programming · C / Linux / POSIX",
    repoUrl: "https://github.com/yugs18/c",
    description:
      "A collection of foundational C systems programs built on Linux to understand dynamic linking, network byte order, stream cryptography, buffered file descriptor reading, and BSD socket client/server architecture.",
    problemSolved:
      "Builds intuition for what happens beneath standard library abstractions—how shared libraries intercept libc calls at runtime, how binary network protocols pack structs, and how ciphers manipulate byte state.",
    technologies: [
      "C (GCC)",
      "Linux Dynamic Linker (LD_PRELOAD / dlfcn)",
      "POSIX Sockets (AF_INET / SOCK_STREAM)",
      "SOCKS4 Protocol",
      "Makefiles",
      "Manual Memory (malloc / free)",
    ],
    technicalFeatures: [
      "toralize: Linux shared library (.so) using LD_PRELOAD and dlsym(RTLD_NEXT, 'connect') to intercept TCP connect(), send a binary SOCKS4 CONNECT packet to 127.0.0.1:9050, and swap FDs via dup2().",
      "arcfour: Complete RC4 stream cipher library (KSA + PRGA + RC4-drop whitewash macro) with Makefile building both an example executable and arcfour.so.",
      "getnextline-challenge: Buffered read(0, p, 1) stdin line reader managing dynamic heap buffers and CRLF/LF termination.",
      "sockets.c & srv.c: Minimal raw TCP HTTP HEAD client and single-connection TCP listener server.",
      "wordle-game & simple-dice-game: Terminal C programs using file parsing, structs, and ANSI escape output.",
    ],
    whatIImplemented: [
      "SOCKS4 binary request/response structs (vn, cd, dstport, dstip, userid) and libc connect() interposition in toralize.c / toralize.h.",
      "RC4 permutation state struct (s[256], i, j), symmetric rc4encrypt/rc4decrypt API, and hex-dump verification harness in arcfour.",
      "18 incremental C practice programs covering pointers, dynamic allocation, structs, and socket syscalls.",
    ],
    technicalChallenges: [
      "Avoiding infinite recursion inside an overridden connect() function by resolving the real libc symbol via dlsym(RTLD_NEXT, 'connect').",
      "Replacing the caller's socket file descriptor transparently via dup2(s, s2) after the SOCKS4 proxy grants the tunnel (cd == 90).",
      "Understanding why SOCKS4 breaks on modern HTTPS sites that require hostname-based TLS SNI or remote DNS resolution (SOCKS4a/SOCKS5).",
    ],
    whatILearned: [
      "How Linux dynamic linking and LD_PRELOAD symbol interposition work in practice—relevant to both systems debugging and offensive/defensive runtime instrumentation.",
      "Network byte order (htons, inet_addr) and binary protocol framing pitfalls (struct padding, uninitialized heap memory).",
      "Why RC4 is historically instructive for learning stream ciphers (KSA/PRGA & early-byte bias) while obsolete for modern production cryptography.",
    ],
    verificationSummary:
      "Verified locally: arcfour compiles cleanly with gcc -O2 -Wall (zero warnings) and passes symmetric encrypt/decrypt test; toralize.c compiles into a shared object with 2 minor compiler warnings.",
    honestLimitations: [
      "toralize implements SOCKS4 (IPv4 only, local DNS, no SNI forwarding) for learning—not a production anonymity tool.",
      "toralize.c exhibits minor compiler warnings (-Wpointer-sign on req->userid, unused int success), does not zero-initialize the malloc'd Req struct, and its folder omits the Makefile mentioned in its README.",
      "Compiled ELF binaries (toralize.so) are currently tracked directly in Git.",
    ],
    liveDemoNote:
      "Native Linux C source & shared libraries — no hosted web demo.",
    modules: [
      {
        name: "toralize (LD_PRELOAD SOCKS4 Hook)",
        path: "toralize/",
        summary:
          "Intercepts libc connect(), performs SOCKS4 handshake with Tor on port 9050, and swaps socket FD with dup2().",
        verification: "Compiles to shared object (2 minor warnings noted)",
      },
      {
        name: "arcfour (RC4 Cipher Library)",
        path: "arcfour/",
        summary:
          "Implements RC4 KSA, PRGA, and whitewash drop macro; builds both static/shared library and test binary.",
        verification: "Zero-warning build; encrypt/decrypt round-trip verified",
      },
      {
        name: "getnextline & Raw Sockets",
        path: "getnextline-challenge/ & pratice-programs/",
        summary:
          "Heap-allocated fd line reader plus minimal TCP client (sockets.c) and server (srv.c).",
        verification: "Source inspected across all 18 practice files",
      },
    ],
    diagramTitle: "toralize // LD_PRELOAD connect() Interposition Flow",
    diagramSubtitle:
      "Runtime syscall redirection from target binary through dlsym(RTLD_NEXT) and SOCKS4 proxy.",
  },
];

export const HTB_PROFILE = {
  handle: "@ShadowKiller000",
  url: "https://profile.hackthebox.com/profile/01a1da02-4a48-7170-809c-c988453f9aef",
  rank: "Apprentice",
  level: 20,
  grade: "Grade 1 / 3",
  totalXp: 6310,
  lastYearXp: 6170,
  weeklyStreak: "4 weeks",
  activeWeeks: "5 active weeks (Nov–Dec 2026)",
  badges: [
    "Infiltration Learner",
    "Do things the traditional way",
    "Every road leads back to root",
    "Solid basis",
    "Airborne delivery",
    "Crawl, walk, run",
  ],
};

export const PORTSWIGGER_LABS = [
  {
    category: "SQL Injection",
    count: 6,
    labs: [
      "SQL injection vulnerability allowing login bypass",
      "SQL injection in WHERE clause allowing retrieval of hidden data",
      "UNION attack: determining number of columns returned",
      "UNION attack: finding a column containing text",
      "UNION attack: retrieving data from other tables",
      "UNION attack: retrieving multiple values in a single column",
    ],
  },
  {
    category: "Broken Access Control & IDOR",
    count: 2,
    labs: [
      "Unprotected admin functionality",
      "User ID controlled by request parameter",
    ],
  },
  {
    category: "SSRF & Authentication",
    count: 2,
    labs: [
      "Basic SSRF against the local server",
      "Username enumeration via different responses",
    ],
  },
];

export const JOURNEY_MILESTONES = [
  {
    period: "Jan – Mar 2026",
    title: "C Systems, Linux & OS Theory Foundations",
    detail:
      "Built raw TCP sockets, RC4 stream cipher (arcfour), and LD_PRELOAD SOCKS4 interposition (toralize) in C alongside 55 KB of Operating System Theory notes and Linux shell/FHS documentation.",
    repo: "c · linux-notes · Operating-System-Theory-notes",
  },
  {
    period: "Feb – Jun 2026",
    title: "Algorithmic Discipline in C++",
    detail:
      "Solved structured DSA problems across sorting, arrays, binary search on answers, strings, and linked lists (49 commits).",
    repo: "cpp",
  },
  {
    period: "Sep – Oct 2026",
    title: "Web Security Labs & Custom Inspection Utilities",
    detail:
      "Completed 10 documented PortSwigger Web Security Academy labs with Burp Suite evidence and built httppeek, portpeek, authz-matrix, and sqlite-injection-demo (29 passing unit tests).",
    repo: "cyber-lab",
  },
  {
    period: "Oct 2026",
    title: "Security-Conscious Engineering: webcheck-report",
    detail:
      "Built a pinned-socket HTTP/HTTPS checker with global-unicast SSRF IP filtering, TLS SAN verification, 61 passing tests, CI matrix, and a formal Security Deployment Gate.",
    repo: "webcheck-report",
  },
  {
    period: "Nov – Dec 2026",
    title: "Hack The Box Apprentice Progression",
    detail:
      "Reached Apprentice Rank (Level 20 · 6,310 XP · 4-week streak) with 6 Academy badges, practicing enumeration, infiltration basics, and Linux root fundamentals.",
    repo: "Hack The Box (@ShadowKiller000)",
  },
];

export const CONTACT_LINKS = {
  email: "yugs1511@gmail.com",
  github: "https://github.com/yugs18",
  hackTheBox:
    "https://profile.hackthebox.com/profile/01a1da02-4a48-7170-809c-c988453f9aef",
  location: "Kolkata, West Bengal, India",
};
