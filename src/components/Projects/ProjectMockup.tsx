import type { ProjectItem } from "@/data/portfolio";

export function ProjectMockup({ kind }: { kind: ProjectItem["mockup"] }) {
  switch (kind) {
    case "spider":
    case "flip": {
      const shot =
        kind === "spider"
          ? { src: "/images/spider-clock.webp", url: "spider-cock.vercel.app", bg: "radial-gradient(120% 90% at 30% 0%, #4a4a4a, #161616 65%)", alt: "Spider Clock: a white spider hanging over a clock face with web-shaped gears" }
          : { src: "/images/mix-or-match.webp", url: "flip-game-seven.vercel.app", bg: "radial-gradient(120% 90% at 50% 0%, #6a3000, #120800 65%)", alt: "Mix-Or-Match: a Halloween card grid with a Click to Start screen" };
      return (
        <div className="absolute inset-0 flex items-center justify-center p-5" style={{ background: shot.bg }}>
          <div className="w-[90%] max-w-[420px] rounded-xl overflow-hidden shadow-2xl -rotate-2 bg-[#111] border border-white/10">
            <div className="flex items-center gap-2 h-6 px-2.5 bg-[#1b1c1f]">
              <i className="w-2 h-2 rounded-full bg-[#3a3c41]" />
              <i className="w-2 h-2 rounded-full bg-[#3a3c41]" />
              <i className="w-2 h-2 rounded-full bg-[#3a3c41]" />
              <span className="mx-auto text-[9px] text-[#9a9da3] font-mono">{shot.url}</span>
            </div>
            <img src={shot.src} alt={shot.alt} className="block w-full aspect-[16/10] object-cover" loading="lazy" draggable={false} />
          </div>
        </div>
      );
    }
    case "rulers":
      return (
        <div
          className="absolute inset-0 flex items-center justify-center p-5"
          style={{ background: "radial-gradient(120% 90% at 20% 0%, #3a4a12, #12150a 60%, #070806)" }}
        >
          <div className="w-[90%] max-w-[420px] rounded-xl overflow-hidden shadow-2xl -rotate-2 bg-[#111] border border-white/10">
            <div className="flex items-center gap-2 h-6 px-2.5 bg-[#1b1c1f]">
              <i className="w-2 h-2 rounded-full bg-[#3a3c41]" />
              <i className="w-2 h-2 rounded-full bg-[#3a3c41]" />
              <i className="w-2 h-2 rounded-full bg-[#3a3c41]" />
              <span className="mx-auto text-[9px] text-[#9a9da3] font-mono">rulersstudio.com</span>
            </div>
            <img
              src="/images/rulers.webp"
              alt="Rulers Studio homepage"
              className="block w-full aspect-[4/3] object-cover object-top"
              loading="lazy"
              draggable={false}
            />
          </div>
          <div className="absolute left-5 bottom-5 rounded-full bg-[#C8F560] text-[#111] text-[10px] font-semibold px-3 py-1.5 shadow-lg">
            Start a project →
          </div>
        </div>
      );
    case "oryzo":
      return (
        <div className="absolute inset-0 overflow-hidden" style={{ background: "#1D4D3A" }}>
          <div
            className="absolute inset-0 opacity-[0.14]"
            style={{
              backgroundImage:
                "linear-gradient(#f2efe8 1px, transparent 1px), linear-gradient(90deg, #f2efe8 1px, transparent 1px)",
              backgroundSize: "8.333% 12.5%",
            }}
          />
          <div
            className="absolute right-[10%] top-[14%] w-[38%] aspect-square rounded-full"
            style={{
              background: "radial-gradient(circle at 35% 30%, #ff9a5c, #ff5a1f 45%, #b83a0c 100%)",
              boxShadow: "inset 0 -10px 0 #c79a6b, 0 30px 50px -20px #00000088",
            }}
          />
          <div className="absolute left-[8%] bottom-[24%] text-[#f2efe8]">
            <div className="text-[56px] font-semibold tracking-[-0.05em] leading-none">Aa</div>
            <div className="font-mono text-[10px] opacity-80 mt-1">72 / 56 / 40 / 28 / 20 / 16</div>
          </div>
          <div className="absolute left-[8%] bottom-[10%] flex gap-1.5">
            {["#ff5a1f", "#c79a6b", "#123628", "#f2efe8", "#151515"].map((c) => (
              <i key={c} className="w-5 h-5 rounded-full" style={{ background: c, boxShadow: "0 0 0 1px #f2efe855" }} />
            ))}
          </div>
        </div>
      );
    case "wip":
      return (
        <div className="absolute inset-0 flex items-center justify-center p-6" style={{ background: "#EFEDE8" }}>
          <div className="w-[82%] max-w-[340px] rounded-xl border-2 border-dashed border-[#C9C5BC] p-4 space-y-3 rotate-1">
            <div className="h-3 w-1/2 rounded bg-[#D9D5CC]" />
            <div className="h-2 w-3/4 rounded bg-[#E2DED6]" />
            <div className="grid grid-cols-3 gap-2 pt-1">
              <div className="h-14 rounded-lg border border-dashed border-[#C9C5BC]" />
              <div className="h-14 rounded-lg border border-dashed border-[#C9C5BC]" />
              <div className="h-14 rounded-lg border border-dashed border-[#C9C5BC]" />
            </div>
            <div className="flex items-center justify-between pt-1">
              <div className="h-7 w-24 rounded-full border border-[#A9A59C]" />
              <span className="font-mono text-[10px] text-[#8C8C8C]">case study in progress</span>
            </div>
          </div>
        </div>
      );
    case "sentinel":
      return (
        <div
          className="absolute inset-0 flex items-center justify-center p-5"
          style={{
            background:
              "radial-gradient(120% 90% at 30% 10%, #7B63FF, #4A2FE0 60%, #271588)",
          }}
        >
          <div className="w-[88%] max-w-[360px] rounded-2xl bg-white/95 text-[#111] shadow-2xl p-4 space-y-3 -rotate-2">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#666]">
              <span>SENTINEL · EDGE WAF</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E7F8EE] text-[#0B7D56] px-2 py-0.5 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0B7D56]" /> LIVE
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                ["Req/min", "48.2k"],
                ["Blocked", "99.4%"],
                ["Latency", "3.8ms"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-[#F4F3FA] p-2">
                  <div className="text-[9px] text-[#777]">{k}</div>
                  <div className="text-sm font-semibold tracking-tight">{v}</div>
                </div>
              ))}
            </div>
            <div className="space-y-1.5 pt-1">
              {[
                ["/api/v2/auth", "Rate limited · 429", "#C93712"],
                ["/api/v2/token", "Signature verified", "#0B7D56"],
                ["/api/v2/admin", "Geo-rule blocked", "#5B3DF5"],
              ].map(([path, status, col]) => (
                <div
                  key={path}
                  className="flex items-center justify-between text-[10px] border border-[#ECEAE5] rounded-lg px-2.5 py-1.5"
                >
                  <span className="font-mono font-medium">{path}</span>
                  <span style={{ color: col }} className="font-medium">
                    {status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "cloudpulse":
      return (
        <div
          className="absolute inset-0 flex items-center justify-center p-5"
          style={{
            background:
              "radial-gradient(110% 90% at 70% 0%, #E2552A, #B42E0E 70%, #6A1806)",
          }}
        >
          <div className="w-[88%] max-w-[360px] rounded-2xl bg-white text-[#111] shadow-2xl p-4 space-y-3 rotate-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-tight">
                AWS CloudPulse · us-east-1
              </span>
              <span className="text-[10px] font-mono bg-[#FFF1EB] text-[#C93712] px-2 py-0.5 rounded-full">
                −34% spend
              </span>
            </div>
            <svg viewBox="0 0 240 72" className="w-full h-16">
              <path
                d="M0 54 C30 48 45 26 75 30 S115 18 145 22 S190 12 240 6 L240 72 L0 72Z"
                fill="#FFE5DC"
              />
              <path
                d="M0 54 C30 48 45 26 75 30 S115 18 145 22 S190 12 240 6"
                fill="none"
                stroke="#C93712"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div className="rounded-lg bg-[#F7F5F3] p-2">
                <div className="text-[#888]">IAM Drift</div>
                <div className="font-semibold text-xs">28 policies flagged</div>
              </div>
              <div className="rounded-lg bg-[#F7F5F3] p-2">
                <div className="text-[#888]">Idle EC2/RDS</div>
                <div className="font-semibold text-xs">7 stopped cleanly</div>
              </div>
            </div>
          </div>
        </div>
      );

    case "vaultauth":
      return (
        <div
          className="absolute inset-0 flex items-center justify-center p-5"
          style={{
            background:
              "radial-gradient(120% 90% at 20% 0%, #16A06F, #0A6A48 65%, #043B28)",
          }}
        >
          <div className="w-[82%] max-w-[300px] rounded-[24px] bg-white text-[#111] shadow-2xl p-5 text-center space-y-3 -rotate-2">
            <div className="w-12 h-12 rounded-full bg-[#E7F8EE] mx-auto grid place-items-center">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#0B7D56"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-semibold tracking-tight">
                Passkey Verified
              </div>
              <div className="text-[11px] text-[#777] mt-0.5">
                WebAuthn · Rotating JWT · 42ms
              </div>
            </div>
            <div className="rounded-xl bg-[#F4F7F5] px-3 py-2 text-[10px] font-mono text-left text-[#444]">
              token_family: active ✓
              <br />
              csrf_shield: enforced ✓
            </div>
          </div>
        </div>
      );

    case "netscope":
      return (
        <div
          className="absolute inset-0 flex items-center justify-center p-5"
          style={{
            background:
              "radial-gradient(110% 90% at 80% 10%, #5A78FF, #2443E0 65%, #12248B)",
          }}
        >
          <div className="w-[90%] max-w-[360px] rounded-2xl bg-[#0E0E0E] text-white shadow-2xl p-4 font-mono text-[10.5px] leading-relaxed border border-white/15 rotate-1">
            <div className="flex gap-1.5 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
            </div>
            <div className="text-[#8CA2FF]">$ netscope scan --ci target.dev</div>
            <div className="text-white/70 mt-1">→ Scanning 120 endpoints...</div>
            <div className="text-[#9FE0B4]">✓ TLS 1.3 valid (182 days left)</div>
            <div className="text-[#9FE0B4]">✓ HSTS / CSP headers Grade A+</div>
            <div className="text-[#FFD45A]">! 1 deprecated cookie flag caught</div>
            <div className="text-white/60 mt-2">SARIF exported in 18s</div>
          </div>
        </div>
      );

    case "devforge":
      return (
        <div className="absolute inset-0 bg-[#141414] p-5 flex items-center justify-center">
          <div className="w-full max-w-[380px] grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white p-3.5 text-[#111] space-y-2.5">
              <div className="text-[9px] font-mono text-[#888]">PRIMITIVES</div>
              <div className="flex flex-wrap gap-1.5">
                <span className="px-2.5 py-1 rounded-full bg-[#111] text-white text-[9px]">
                  Primary
                </span>
                <span className="px-2.5 py-1 rounded-full border border-[#DDD] text-[9px]">
                  Ghost
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#2F55FF] text-white text-[9px]">
                  Accent
                </span>
              </div>
              <div className="rounded-lg border border-[#2F55FF] px-2.5 py-1.5 text-[9.5px] flex justify-between">
                <span>Token</span>
                <span className="text-[#2F55FF]">48+</span>
              </div>
            </div>
            <div className="grid gap-3">
              <div className="rounded-xl bg-white p-3.5 text-[#111]">
                <div className="text-[9px] font-mono text-[#888] mb-1">TYPE</div>
                <div className="font-medium tracking-tighter text-2xl leading-none">
                  Aa <span className="text-base text-[#888]">Bb</span>
                </div>
              </div>
              <div className="rounded-xl bg-white p-3.5 flex gap-1.5 items-center">
                {["#0E0E0E", "#2F55FF", "#3DDC84", "#F6F5F1"].map((c) => (
                  <span
                    key={c}
                    className="flex-1 h-7 rounded-md border border-black/10"
                    style={{ background: c }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case "cipherchat":
      return (
        <div
          className="absolute inset-0 flex items-center justify-center p-5"
          style={{
            background:
              "radial-gradient(110% 90% at 30% 0%, #F07AA0, #C9406C 70%, #731B38)",
          }}
        >
          <div className="w-[82%] max-w-[300px] rounded-[24px] bg-white text-[#111] shadow-2xl p-4 space-y-2.5 rotate-2">
            <div className="flex items-center justify-between text-[10px]">
              <span className="font-semibold">Ephemeral Room #8F</span>
              <span className="font-mono text-[#C9406C]">E2EE</span>
            </div>
            <div className="rounded-xl bg-[#F7F5F3] px-3 py-2 text-[10.5px]">
              Keys exchanged via ECDH
            </div>
            <div className="rounded-xl bg-[#0E0E0E] text-white px-3 py-2 text-[10.5px] ml-6">
              AES-GCM ciphertext relayed. 0 bytes plaintext stored.
            </div>
            <div className="text-center font-mono text-[9.5px] text-[#888] pt-1">
              Auto-expires in 23h 59m
            </div>
          </div>
        </div>
      );
  }
}
