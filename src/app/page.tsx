import Image from "next/image";
import Link from "next/link";
import WaitlistForm from "./components/WaitlistForm";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="code-rain" />
        <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-32">
          <nav className="flex items-center justify-between mb-20">
            <div className="font-display text-xl md:text-2xl tracking-widest text-gradient-gold">
              NuGuNaAi
            </div>
            <div className="flex items-center gap-6 text-sm text-[var(--text-secondary)]">
              <Link href="#how" className="hover:text-[var(--gold)] transition">
                작동 방식
              </Link>
              <Link href="#book" className="hover:text-[var(--gold)] transition">
                첫 책
              </Link>
              <Link href="#waitlist" className="hover:text-[var(--gold)] transition">
                대기열
              </Link>
            </div>
          </nav>

          <div className="fade-in max-w-3xl">
            <p className="text-[var(--gold)] tracking-[0.3em] text-xs md:text-sm mb-6 uppercase">
              The Last Prompt is Yours
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8">
              당신의 글이
              <br />
              <span className="text-gradient-gold">한 권의 책이 됩니다</span>
              <span className="glow-cursor" />
            </h1>
            <p className="text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed mb-10 max-w-2xl">
              원고 한 편 · <strong className="text-[var(--gold-light)]">단 ₩4,000</strong>으로
              표지·일러스트·EPUB까지. AI가 당신의 글을 완성된 전자책으로 만듭니다.
              매트릭스의 충격, 김초엽의 따뜻함 — 한국 SF 결의 첫 작품 『마지막 프롬프트』가 그 증거.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#waitlist"
                className="inline-flex items-center justify-center px-8 py-4 bg-[var(--gold)] text-black font-semibold rounded-lg hover:bg-[var(--gold-light)] transition shadow-[0_0_40px_rgba(201,165,90,0.3)]"
              >
                베타 대기열 등록 →
              </Link>
              <Link
                href="#book"
                className="inline-flex items-center justify-center px-8 py-4 border border-[var(--border)] rounded-lg hover:bg-[var(--bg-card)] transition"
              >
                첫 책 보기
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider max-w-6xl mx-auto" />

      {/* HOW IT WORKS */}
      <section id="how" className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[var(--gold)] tracking-[0.3em] text-xs uppercase mb-4">
              How It Works
            </p>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              7단계로 끝나는 첫 책 출간
            </h2>
            <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
              원고만 있으면 됩니다. 표지부터 작가와 등록까지, AI가 다 합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { n: "01", t: "콘셉트 정리", d: "장르·톤·제목 자동 분석" },
              { n: "02", t: "표지 생성", d: "DALL-E 3 HD · 한국 SF 톤" },
              { n: "03", t: "챕터 일러스트", d: "각 장에 맞는 간지 자동" },
              { n: "04", t: "본문 검토", d: "오타·논리 모순 자동 발견" },
              { n: "05", t: "합본 빌드", d: "EPUB · DOCX · HTML" },
              { n: "06", t: "마케팅 카피", d: "시놉시스·서평·SNS 카드" },
              { n: "07", t: "작가와 등록", d: "jakkawa.com 자동 정리" },
              { n: "🎉", t: "출간", d: "1-3일 검토 후 판매 시작" },
            ].map((s, i) => (
              <div
                key={i}
                className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-6 hover:bg-[var(--bg-card-hover)] transition"
              >
                <div className="text-[var(--gold)] font-display text-2xl mb-3">{s.n}</div>
                <div className="text-lg font-semibold mb-2">{s.t}</div>
                <div className="text-sm text-[var(--text-secondary)]">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-6xl mx-auto" />

      {/* FIRST BOOK SHOWCASE */}
      <section id="book" className="py-20 md:py-28 relative overflow-hidden">
        <div className="code-rain" />
        <div className="relative max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[var(--gold)] tracking-[0.3em] text-xs uppercase mb-4">
              First Published
            </p>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              『마지막 프롬프트』
            </h2>
            <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
              엘리(Ellie) 소설 · 2026년 5월 출간 · 작가와(jakkawa.com)
              <br />
              NuGuNaAi가 만든 첫 한국 SF 단행본.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[1748/2480] max-w-md mx-auto w-full">
              <Image
                src="/book/cover.png"
                alt="마지막 프롬프트 표지"
                fill
                className="object-contain rounded-lg shadow-[0_30px_80px_rgba(201,165,90,0.15)]"
                priority
              />
            </div>

            <div>
              <p className="text-2xl md:text-3xl font-semibold leading-tight mb-6">
                &ldquo;미래가 보이기 시작한 그날,
                <br />
                <span className="text-gradient-gold">
                  그는 어머니의 얼굴을 잃기 시작했다.
                </span>
                &rdquo;
              </p>
              <div className="space-y-4 text-[var(--text-secondary)] leading-relaxed mb-8">
                <p>
                  2026년 부산. 25세 평범한 대학원생 김나도가 우연히 미래를 출력하는
                  AI 채팅창을 발견한다. 어머니의 사고를 막아낸 첫 진심 어린 질문 이후,
                  그를 추적하는 세 개의 그림자.
                </p>
                <p>
                  능력을 사용할 때마다 김나도는 어머니의 얼굴을 잃어간다.
                  광안리의 색깔과 함안의 마루 사이를 걸어, 그가 마지막으로 입력한 단 한 줄의 프롬프트.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm mb-8">
                {[
                  ["장르", "한국 SF · 어반 판타지"],
                  ["분량", "A5 89페이지 · 16챕터"],
                  ["톤", "매트릭스 + 김초엽 + 무라카미"],
                  ["가격", "₩9,900 (예정)"],
                ].map(([k, v]) => (
                  <div key={k} className="border-l-2 border-[var(--gold-dark)] pl-3">
                    <div className="text-xs text-[var(--text-dim)] uppercase tracking-wider">
                      {k}
                    </div>
                    <div className="text-[var(--text-primary)]">{v}</div>
                  </div>
                ))}
              </div>

              <a
                href="https://jakkawa.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[var(--gold)] hover:text-[var(--gold-light)] transition"
              >
                작가와에서 보기 →
              </a>
            </div>
          </div>

          {/* 일러스트 갤러리 */}
          <div className="mt-20">
            <h3 className="text-center text-lg text-[var(--text-secondary)] mb-8 tracking-wider">
              CHAPTER ILLUSTRATIONS · 챕터 간지 일부
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {["01", "06", "10", "12", "16"].map((n) => (
                <div
                  key={n}
                  className="relative aspect-[1748/2480] rounded-lg overflow-hidden border border-[var(--border)] hover:border-[var(--gold-dark)] transition"
                >
                  <Image
                    src={`/book/ch${n}.png`}
                    alt={`Chapter ${n}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 20vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider max-w-6xl mx-auto" />

      {/* WAITLIST */}
      <section id="waitlist" className="py-20 md:py-28">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <p className="text-[var(--gold)] tracking-[0.3em] text-xs uppercase mb-4">
            Beta Waitlist
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            당신의 첫 책,
            <br />
            <span className="text-gradient-gold">우리가 함께 만듭니다</span>
          </h2>
          <p className="text-[var(--text-secondary)] mb-10 leading-relaxed">
            베타 출시 시 가장 먼저 알려드립니다. 첫 1,000명에게는 무료 체험권을 드립니다.
          </p>
          <WaitlistForm />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[var(--border)] py-10">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-[var(--text-dim)]">
          <div className="font-display text-[var(--gold-dark)] tracking-widest mb-2">
            NUGUNAI
          </div>
          <p>© 2026 NuGuNaAi · 누구나 작가가 되는 시대</p>
          <p className="mt-2 text-xs">
            Crafted by Ellie · 김세광 박사 · 부산 광안리
          </p>
        </div>
      </footer>
    </main>
  );
}
