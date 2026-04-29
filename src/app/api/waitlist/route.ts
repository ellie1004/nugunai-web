import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";

// 단순 로컬 저장 (Vercel 배포 시 메모리 저장만 됨 — 배포 후 Notion/KV 연동 권장)
// 로컬 dev: data/waitlist.jsonl 파일에 append
// Production: console.log로 Vercel 로그에 기록 (잠정)

export async function POST(req: Request) {
  try {
    const { email, name, genre } = await req.json();

    if (!email || !name) {
      return NextResponse.json(
        { error: "이름과 이메일은 필수입니다" },
        { status: 400 }
      );
    }

    const record = {
      timestamp: new Date().toISOString(),
      name: String(name).slice(0, 100),
      email: String(email).slice(0, 200),
      genre: String(genre || "").slice(0, 50),
      ua: req.headers.get("user-agent")?.slice(0, 200) || "",
    };

    // Vercel 로그로 기록 (배포 시 Vercel Dashboard → Logs 에서 확인)
    console.log("[WAITLIST]", JSON.stringify(record));

    // 로컬 dev에서만 파일로 저장 (Vercel 프로덕션은 read-only filesystem)
    if (process.env.NODE_ENV === "development") {
      try {
        const dataDir = path.join(process.cwd(), "data");
        await fs.mkdir(dataDir, { recursive: true });
        await fs.appendFile(
          path.join(dataDir, "waitlist.jsonl"),
          JSON.stringify(record) + "\n",
          "utf-8"
        );
      } catch {
        // 무시 (read-only fs)
      }
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[WAITLIST ERROR]", error);
    return NextResponse.json({ error: "서버 오류" }, { status: 500 });
  }
}
