import type { FeaturedProject } from "@/types/portfolio";

interface Props {
  slug: FeaturedProject["slug"];
}

export function ProjectArchitectureDiagram({ slug }: Props) {
  if (slug === "webcheck-report") {
    return (
      <div className="overflow-x-auto rounded-lg border border-white/[0.08] bg-[#090c0f] p-4">
        <svg
          viewBox="0 0 880 230"
          className="h-auto w-full min-w-[680px]"
          role="img"
          aria-label="webcheck-report pinned TCP and SSRF filtering pipeline diagram"
        >
          <defs>
            <marker
              id="arrow-emerald"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
            </marker>
            <marker
              id="arrow-red"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#f87171" />
            </marker>
          </defs>

          {/* Nodes */}
          {[
            { x: 16, title: "1. CLI Input", sub: "10s Supervisor", sub2: "validate_url()" },
            { x: 160, title: "2. IDNA Host", sub: "No userinfo@", sub2: "Port 1..65535" },
            { x: 304, title: "3. DNS Pool", sub: "Semaphore(4)", sub2: "getaddrinfo()" },
            { x: 448, title: "4. IP Filter", sub: "is_global only", sub2: "Drop private/v6%" },
            { x: 592, title: "5. Pinned TLS", sub: "Connect to IP", sub2: "Verify SNI host" },
            { x: 736, title: "6. JSON Report", sub: "No redirects", sub2: "os.replace()" },
          ].map((node, idx) => (
            <g key={node.title}>
              <rect
                x={node.x}
                y={28}
                width={126}
                height={88}
                rx={8}
                fill="#0e1216"
                stroke={idx === 3 || idx === 4 ? "#34d399" : "rgba(255,255,255,0.14)"}
                strokeWidth={idx === 3 || idx === 4 ? 1.5 : 1}
              />
              <text
                x={node.x + 12}
                y={52}
                fill="#eceff4"
                fontSize="12"
                fontWeight="600"
                fontFamily="monospace"
              >
                {node.title}
              </text>
              <text
                x={node.x + 12}
                y={74}
                fill="#94a3b8"
                fontSize="10.5"
                fontFamily="monospace"
              >
                {node.sub}
              </text>
              <text
                x={node.x + 12}
                y={94}
                fill="#34d399"
                fontSize="10.5"
                fontFamily="monospace"
              >
                {node.sub2}
              </text>
              {idx < 5 && (
                <line
                  x1={node.x + 126}
                  y1={72}
                  x2={node.x + 144}
                  y2={72}
                  stroke="#34d399"
                  strokeWidth="1.5"
                  markerEnd="url(#arrow-emerald)"
                />
              )}
            </g>
          ))}

          {/* Rejection branch */}
          <line
            x1={511}
            y1={116}
            x2={511}
            y2={152}
            stroke="#f87171"
            strokeWidth="1.4"
            strokeDasharray="4 3"
            markerEnd="url(#arrow-red)"
          />
          <rect
            x={396}
            y={156}
            width={230}
            height={52}
            rx={6}
            fill="rgba(248,113,113,0.08)"
            stroke="rgba(248,113,113,0.35)"
          />
          <text
            x={410}
            y={178}
            fill="#fca5a5"
            fontSize="11"
            fontWeight="600"
            fontFamily="monospace"
          >
            Blocked Target Policy
          </text>
          <text
            x={410}
            y={196}
            fill="#94a3b8"
            fontSize="10"
            fontFamily="monospace"
          >
            127.0.0.0/8 · 10/8 · 169.254/16 · ::1 · %zone
          </text>
        </svg>
      </div>
    );
  }

  if (slug === "cyber-lab") {
    return (
      <div className="overflow-x-auto rounded-lg border border-white/[0.08] bg-[#090c0f] p-4">
        <svg
          viewBox="0 0 860 220"
          className="h-auto w-full min-w-[660px]"
          role="img"
          aria-label="cyber-lab modules and PortSwigger evidence structure diagram"
        >
          <rect
            x={20}
            y={20}
            width={240}
            height={176}
            rx={8}
            fill="#0e1216"
            stroke="#34d399"
            strokeWidth={1.3}
          />
          <text x={36} y={46} fill="#34d399" fontSize="12" fontWeight="600" fontFamily="monospace">
            Python Security Utilities
          </text>
          <text x={36} y={72} fill="#eceff4" fontSize="11" fontFamily="monospace">
            • httppeek (16 tests)
          </text>
          <text x={36} y={96} fill="#eceff4" fontSize="11" fontFamily="monospace">
            • authz-matrix (7 tests)
          </text>
          <text x={36} y={120} fill="#eceff4" fontSize="11" fontFamily="monospace">
            • sqlite-injection-demo (6)
          </text>
          <text x={36} y={144} fill="#94a3b8" fontSize="11" fontFamily="monospace">
            • portpeek (TCP connect_ex)
          </text>
          <text x={36} y={168} fill="#94a3b8" fontSize="11" fontFamily="monospace">
            • sysprobe + memory.c
          </text>

          <rect
            x={300}
            y={20}
            width={260}
            height={176}
            rx={8}
            fill="#0e1216"
            stroke="rgba(255,255,255,0.16)"
          />
          <text x={316} y={46} fill="#34d399" fontSize="12" fontWeight="600" fontFamily="monospace">
            PortSwigger Labs (10)
          </text>
          <text x={316} y={72} fill="#eceff4" fontSize="11" fontFamily="monospace">
            • 6x SQL Injection / UNION
          </text>
          <text x={316} y={96} fill="#eceff4" fontSize="11" fontFamily="monospace">
            • 2x Access Control / IDOR
          </text>
          <text x={316} y={120} fill="#eceff4" fontSize="11" fontFamily="monospace">
            • 1x Basic SSRF (localhost)
          </text>
          <text x={316} y={144} fill="#eceff4" fontSize="11" fontFamily="monospace">
            • 1x Username Enumeration
          </text>
          <text x={316} y={168} fill="#94a3b8" fontSize="10.5" fontFamily="monospace">
            Burp Proxy/Repeater/Intruder
          </text>

          <rect
            x={600}
            y={20}
            width={240}
            height={176}
            rx={8}
            fill="#0e1216"
            stroke="rgba(255,255,255,0.16)"
          />
          <text x={616} y={46} fill="#34d399" fontSize="12" fontWeight="600" fontFamily="monospace">
            Technical Notes (260+ KB)
          </text>
          <text x={616} y={72} fill="#eceff4" fontSize="11" fontFamily="monospace">
            • http.md &amp; networking.md
          </text>
          <text x={616} y={96} fill="#eceff4" fontSize="11" fontFamily="monospace">
            • sql.md &amp; web-security.md
          </text>
          <text x={616} y={120} fill="#eceff4" fontSize="11" fontFamily="monospace">
            • web-security-checklist.md
          </text>
          <text x={616} y={144} fill="#94a3b8" fontSize="11" fontFamily="monospace">
            • c.md, python.md, linux.md
          </text>
          <text x={616} y={168} fill="#34d399" fontSize="10.5" fontFamily="monospace">
            29/29 automated tests pass
          </text>
        </svg>
      </div>
    );
  }

  // slug === "c"
  return (
    <div className="overflow-x-auto rounded-lg border border-white/[0.08] bg-[#090c0f] p-4">
      <svg
        viewBox="0 0 860 220"
        className="h-auto w-full min-w-[660px]"
        role="img"
        aria-label="toralize LD_PRELOAD connect interposition and SOCKS4 flow diagram"
      >
        <defs>
          <marker
            id="arrow-c"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
          </marker>
        </defs>

        {[
          { x: 20, title: "Target Binary", line1: "calls connect(s2,", line2: "dst_ip, dst_port)" },
          { x: 230, title: "toralize.so Hook", line1: "LD_PRELOAD overrides", line2: "dlsym(RTLD_NEXT)" },
          { x: 440, title: "SOCKS4 Handshake", line1: "VN=4 CD=1 DSTIP", line2: "127.0.0.1:9050 -> cd=90" },
          { x: 650, title: "FD Swap", line1: "dup2(tor_sock, s2)", line2: "Traffic flows via Tor" },
        ].map((n, i) => (
          <g key={n.title}>
            <rect
              x={n.x}
              y={32}
              width={185}
              height={94}
              rx={8}
              fill="#0e1216"
              stroke={i === 1 || i === 2 ? "#34d399" : "rgba(255,255,255,0.16)"}
              strokeWidth={i === 1 || i === 2 ? 1.4 : 1}
            />
            <text x={n.x + 14} y={58} fill="#eceff4" fontSize="12" fontWeight="600" fontFamily="monospace">
              {n.title}
            </text>
            <text x={n.x + 14} y={82} fill="#94a3b8" fontSize="10.5" fontFamily="monospace">
              {n.line1}
            </text>
            <text x={n.x + 14} y={102} fill="#34d399" fontSize="10.5" fontFamily="monospace">
              {n.line2}
            </text>
            {i < 3 && (
              <line
                x1={n.x + 185}
                y1={79}
                x2={n.x + 210}
                y2={79}
                stroke="#34d399"
                strokeWidth={1.5}
                markerEnd="url(#arrow-c)"
              />
            )}
          </g>
        ))}

        <rect
          x={20}
          y={148}
          width={815}
          height={48}
          rx={6}
          fill="#0e1216"
          stroke="rgba(255,255,255,0.08)"
        />
        <text x={36} y={170} fill="#34d399" fontSize="11" fontWeight="600" fontFamily="monospace">
          Also in c/: arcfour (RC4 KSA/PRGA + whitewash) · getnextline (fd read loop) · sockets.c &amp; srv.c
        </text>
        <text x={36} y={187} fill="#94a3b8" fontSize="10" fontFamily="monospace">
          Verified: arcfour compiles cleanly (-O2 -Wall) &amp; passes encrypt/decrypt round-trip
        </text>
      </svg>
    </div>
  );
}
