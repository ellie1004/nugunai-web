"use client";

import { useState } from "react";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [genre, setGenre] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, genre }),
      });
      if (!res.ok) throw new Error("등록 실패");
      setStatus("success");
      setMessage("등록 완료! 베타 출시 시 가장 먼저 알려드립니다 ✨");
      setEmail("");
      setName("");
      setGenre("");
    } catch {
      setStatus("error");
      setMessage("등록 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
    }
  }

  if (status === "success") {
    return (
      <div className="bg-[var(--bg-card)] border border-[var(--gold-dark)] rounded-xl p-8 text-center">
        <div className="text-4xl mb-4">✨</div>
        <p className="text-xl font-semibold mb-2 text-[var(--gold-light)]">{message}</p>
        <p className="text-sm text-[var(--text-secondary)]">
          첫 1,000명 대기열에 등록되었습니다. 출시 전 가이드와 무료 체험권을 받으세요.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      <div>
        <label className="block text-sm text-[var(--text-secondary)] mb-2">이름 / 필명</label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="엘리"
          className="w-full bg-[var(--bg-card)] border border-[var(--border)] rounded-lg px-4 py-3 focus:border-[var(--gold-dark)] focus:outline-none transition"
        />
      </div>
      <div>
        <label className="block text-sm text-[var(--text-secondary)] mb-2">이메일</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full bg-[var(--bg-card)] border border-[var(--border)] rounded-lg px-4 py-3 focus:border-[var(--gold-dark)] focus:outline-none transition"
        />
      </div>
      <div>
        <label className="block text-sm text-[var(--text-secondary)] mb-2">
          어떤 장르의 책을 만들고 싶으세요? <span className="text-[var(--text-dim)]">(선택)</span>
        </label>
        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          className="w-full bg-[var(--bg-card)] border border-[var(--border)] rounded-lg px-4 py-3 focus:border-[var(--gold-dark)] focus:outline-none transition"
        >
          <option value="">선택하지 않음</option>
          <option value="novel">소설 (SF·판타지·문학)</option>
          <option value="essay">에세이 / 회고록</option>
          <option value="nonfiction">자기계발 / 논픽션</option>
          <option value="poetry">시집</option>
          <option value="academic">학술서 / 논문 단행본화</option>
          <option value="other">기타</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-[var(--gold)] text-black font-semibold py-4 rounded-lg hover:bg-[var(--gold-light)] transition shadow-[0_0_40px_rgba(201,165,90,0.3)] disabled:opacity-50"
      >
        {status === "loading" ? "등록 중..." : "베타 대기열 등록 →"}
      </button>
      {status === "error" && (
        <p className="text-sm text-red-400 text-center">{message}</p>
      )}
      <p className="text-xs text-[var(--text-dim)] text-center">
        스팸 없음. 출시 알림 1회 + 가이드 1회만 발송합니다.
      </p>
    </form>
  );
}
