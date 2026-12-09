"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { LESSON_INDEX, LESSON_LOADERS, MILESTONES, PHASES, ROADMAP_META, type Lesson } from "./data";
import AdminHero from "../components/AdminHero";

const STORAGE_KEY = "astral-training-progress";

type Progress = {
  homework: Record<string, boolean>;
  quizBest: Record<number, number>;
  completed: Record<number, boolean>;
};

const EMPTY_PROGRESS: Progress = { homework: {}, quizBest: {}, completed: {} };

// Tiny localStorage-backed store so progress survives reloads without a hydration mismatch.
let cachedProgress: Progress | null = null;
const listeners = new Set<() => void>();

function readProgress(): Progress {
  if (cachedProgress) return cachedProgress;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    cachedProgress = raw ? { ...EMPTY_PROGRESS, ...JSON.parse(raw) } : EMPTY_PROGRESS;
  } catch {
    cachedProgress = EMPTY_PROGRESS;
  }
  return cachedProgress!;
}

function writeProgress(progress: Progress) {
  cachedProgress = progress;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Storage unavailable (private mode etc.) — progress just won't persist.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

type Tab = "roadmap" | number;

export default function TrainingAdmin() {
  const [activeTab, setActiveTab] = useState<Tab>("roadmap");
  const progress = useSyncExternalStore(subscribe, readProgress, () => EMPTY_PROGRESS);

  const updateProgress = (updater: (prev: Progress) => Progress) => {
    writeProgress(updater(readProgress()));
  };

  return (
    <div className="min-h-screen bg-surface">
      <AdminHero
        eyebrow="Admin panel · Training"
        title="सोलर EPC फ़ोन सेल्स एकेडमी"
        image="/services/rooftop-solar-systems.webp"
        subtitle={
          <>
            बिल्कुल ज़ीरो से प्रोफ़ेशनल सोलर कंसल्टेंट तक — टेलीकॉलिंग और सेल्स टीम के लिए स्टेप-बाय-स्टेप ट्रेनिंग। ज़्यादा प्रैक्टिकल स्क्रिप्ट्स के लिए{" "}
            <Link href="/admin/training/calling-script" className="font-medium text-white underline decoration-brand-red underline-offset-4">
              कॉलिंग स्क्रिप्ट
            </Link>{" "}
            देखें।
          </>
        }
      />

      <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6">
        <div className="flex flex-wrap gap-3">
          <TabButton active={activeTab === "roadmap"} onClick={() => setActiveTab("roadmap")}>
            लर्निंग रोडमैप
          </TabButton>
          {LESSON_INDEX.map((lesson) => (
            <TabButton
              key={lesson.number}
              active={activeTab === lesson.number}
              onClick={() => setActiveTab(lesson.number)}
            >
              लेसन {lesson.number}: {lesson.title}
              {progress.completed[lesson.number] ? " ✓" : ""}
            </TabButton>
          ))}
        </div>

        {activeTab === "roadmap" ? (
          <Roadmap onStart={() => setActiveTab(1)} completed={progress.completed} />
        ) : (
          <LessonLoader key={activeTab} number={activeTab} progress={progress} updateProgress={updateProgress} />
        )}
      </div>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
        active ? "bg-brand-red text-white" : "border border-black/10 text-muted hover:border-brand-red"
      }`}
    >
      {children}
    </button>
  );
}

function Card({ title, children, tone = "default" }: { title: string; children: React.ReactNode; tone?: "default" | "blue" }) {
  return (
    <div
      className={`mt-6 rounded-2xl border p-6 shadow-sm ${
        tone === "blue" ? "border-brand-red/20 bg-surface-warm" : "border-black/5 bg-white"
      }`}
    >
      <h3 className="text-base font-bold text-foreground">{title}</h3>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, idx) => (
        <li key={idx} className="flex gap-2.5 text-sm leading-relaxed text-foreground/80">
          <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="space-y-3">
      {items.map((p, idx) => (
        <p key={idx} className="text-sm leading-relaxed text-foreground/80">
          {p}
        </p>
      ))}
    </div>
  );
}

/* ---------------- Roadmap ---------------- */

// Lessons are numbered continuously across phases, one per roadmap topic.
function phaseStartLesson(phaseNumber: number) {
  return PHASES.filter((p) => p.number < phaseNumber).reduce((sum, p) => sum + p.topics.length, 1);
}

function Roadmap({ onStart, completed }: { onStart: () => void; completed: Record<number, boolean> }) {
  return (
    <>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Stat label="कुल अवधि" value={ROADMAP_META.totalDuration} />
        <Stat label="कुल कंटेंट" value={ROADMAP_META.totalLessons} />
        <Stat label="रोज़ का टाइम" value={ROADMAP_META.dailyCommitment} />
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <Card title="प्रीरिक्विज़िट्स (क्या चाहिए)">
          <Bullets items={ROADMAP_META.prerequisites} />
        </Card>
        <Card title="कोर्स के बाद आप क्या कर पाएंगे" tone="blue">
          <Bullets items={ROADMAP_META.outcomes} />
        </Card>
      </div>

      <h2 className="mt-10 text-lg font-bold text-foreground">10 फ़ेज़ — पूरा रास्ता</h2>
      <div className="mt-4 grid gap-4">
        {PHASES.map((phase) => (
          <details
            key={phase.number}
            className="group rounded-2xl border border-black/5 bg-white p-5 shadow-sm"
            open={phase.number === 1}
          >
            <summary className="flex cursor-pointer list-none flex-wrap items-center gap-3">
              <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-brand-red text-sm font-bold text-white">
                {phase.number}
              </span>
              <span className="flex-1 text-base font-bold text-foreground">{phase.title}</span>
              <span className="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-muted">
                {phase.duration}
              </span>
              <span className="text-muted/70 transition group-open:rotate-180">▾</span>
            </summary>
            <p className="mt-4 text-sm leading-relaxed text-muted">{phase.goal}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {phase.topics.map((topic, idx) => {
                const lesson = LESSON_INDEX.find((l) => l.number === phaseStartLesson(phase.number) + idx);
                return (
                  <span
                    key={topic}
                    className={`rounded-lg px-2.5 py-1 text-xs ${
                      lesson && completed[lesson.number]
                        ? "bg-green-100 text-green-800"
                        : lesson
                          ? "bg-brand-red/10 text-brand-red-dark"
                          : "bg-surface text-foreground/80"
                    }`}
                  >
                    {topic}
                    {lesson && completed[lesson.number] ? " ✓" : ""}
                  </span>
                );
              })}
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg bg-surface p-3">
                <h4 className="text-xs font-medium uppercase tracking-[0.12em] text-muted">लर्निंग आउटकम</h4>
                <p className="mt-1 text-sm text-foreground/80">{phase.outcome}</p>
              </div>
              <div className="rounded-lg bg-surface-warm p-3">
                <h4 className="text-xs font-medium uppercase tracking-[0.12em] text-brand-red">माइलस्टोन</h4>
                <p className="mt-1 text-sm text-foreground/80">{phase.milestone}</p>
              </div>
            </div>
          </details>
        ))}
      </div>

      <Card title="माइलस्टोन टाइमलाइन">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-black/5 text-xs uppercase tracking-wide text-muted">
                <th className="py-2 pr-4">कब</th>
                <th className="py-2 pr-4">माइलस्टोन</th>
                <th className="py-2">पास होने की शर्त</th>
              </tr>
            </thead>
            <tbody>
              {MILESTONES.map((m) => (
                <tr key={m.week} className="border-b border-black/5 last:border-0">
                  <td className="py-2.5 pr-4 font-semibold whitespace-nowrap text-brand-red">{m.week}</td>
                  <td className="py-2.5 pr-4 font-semibold text-foreground">{m.title}</td>
                  <td className="py-2.5 text-foreground/80">{m.criteria}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card title="हर लेसन कैसे चलेगा" tone="blue">
        <Bullets
          items={[
            "हर लेसन का एक ही फ़ॉर्मेट: आसान समझ → प्रोफ़ेशनल समझ → मिसाल → सोलर उदाहरण → कॉल का उदाहरण → गलतियाँ → क्विज़ → होमवर्क → रोलप्ले।",
            "आगे बढ़ने का नियम: क्विज़ में 80%+ और रोलप्ले कम से कम 1 बार — तभी अगला लेसन।",
            "स्पेस्ड रिपीटिशन: फ़्लैशकार्ड्स को 1 दिन, 3 दिन और 7 दिन बाद दोबारा टेस्ट करें।",
            "अपनी कमज़ोर टॉपिक्स और बार-बार होने वाली गलतियाँ नोटबुक में लिखें — ट्रेनर हर हफ़्ते उन्हीं को रिवाइज़ कराएगा।",
          ]}
        />
        <button
          type="button"
          onClick={onStart}
          className="mt-5 rounded-full bg-brand-red px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-red-dark"
        >
          लेसन 1 शुरू करें →
        </button>
      </Card>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-black/5 bg-white p-4 shadow-sm">
      <div className="text-xs font-medium uppercase tracking-[0.12em] text-muted">{label}</div>
      <div className="mt-1 text-sm font-semibold leading-relaxed text-foreground">{value}</div>
    </div>
  );
}

/* ---------------- Lesson ---------------- */

// Lessons are code-split (one chunk each) and cached once loaded.
const lessonCache = new Map<number, Lesson>();

function LessonLoader({
  number,
  progress,
  updateProgress,
}: {
  number: number;
  progress: Progress;
  updateProgress: (updater: (prev: Progress) => Progress) => void;
}) {
  const [lesson, setLesson] = useState<Lesson | null>(() => lessonCache.get(number) ?? null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (lessonCache.has(number)) return;
    let cancelled = false;
    LESSON_LOADERS[number]()
      .then((mod) => {
        lessonCache.set(number, mod.default);
        if (!cancelled) setLesson(mod.default);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [number]);

  if (lesson) return <LessonView lesson={lesson} progress={progress} updateProgress={updateProgress} />;
  return (
    <div className="mt-6 rounded-2xl border border-black/5 bg-white p-6 text-sm text-muted shadow-sm">
      {failed ? "लेसन लोड नहीं हो पाया — पेज रिफ़्रेश करके दोबारा कोशिश करें।" : "लेसन लोड हो रहा है…"}
    </div>
  );
}

function LessonView({
  lesson,
  progress,
  updateProgress,
}: {
  lesson: Lesson;
  progress: Progress;
  updateProgress: (updater: (prev: Progress) => Progress) => void;
}) {
  const quizBest = progress.quizBest[lesson.number];
  const passed = quizBest !== undefined && quizBest / lesson.quiz.length >= 0.8;

  return (
    <>
      <div className="mt-6 rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
        <span className="text-xs font-medium uppercase tracking-[0.12em] text-brand-red">
          {lesson.phase} · {lesson.duration}
        </span>
        <h2 className="mt-1 text-xl font-bold text-foreground">
          लेसन {lesson.number}: {lesson.title}
        </h2>
        <h3 className="font-display text-xl font-medium mt-5 text-muted">लर्निंग ऑब्जेक्टिव्स</h3>
        <div className="mt-2">
          <Bullets items={lesson.objectives} />
        </div>
      </div>

      <Card title="ये क्यों ज़रूरी है?" tone="blue">
        <Paragraphs items={lesson.whyMatters} />
      </Card>

      <Card title="कॉन्सेप्ट — आसान भाषा में">
        <Paragraphs items={lesson.simple} />
      </Card>

      <Card title="कॉन्सेप्ट — प्रोफ़ेशनल भाषा में">
        <div className="grid gap-3">
          {lesson.professional.map((p) => (
            <div key={p.point} className="rounded-lg bg-surface p-4">
              <h4 className="text-sm font-bold text-foreground">{p.point}</h4>
              <p className="mt-1 text-sm leading-relaxed text-foreground/80">{p.detail}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card title="विज़ुअल एनालॉजी">
        <Paragraphs items={lesson.visualAnalogy.text} />
        <pre className="mt-4 overflow-x-auto rounded-lg bg-foreground p-4 font-mono text-xs leading-relaxed text-white/80">
          {lesson.visualAnalogy.diagram}
        </pre>
      </Card>

      <div className="grid gap-x-6 sm:grid-cols-2">
        <Card title="सोलर उदाहरण">
          <Paragraphs items={lesson.solarExample} />
        </Card>
        <Card title="रियल-लाइफ़ उदाहरण">
          <Paragraphs items={lesson.realLifeExample} />
        </Card>
      </div>

      <Card title="सेल्स उदाहरण — फ़ोन कॉल">
        <p className="text-sm text-muted">{lesson.salesExample.context}</p>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <Dialogue
            title="✗ गलत तरीक़ा"
            tone="red"
            lines={lesson.salesExample.wrong}
            debrief={lesson.salesExample.wrongDebrief}
          />
          <Dialogue
            title="✓ सही तरीक़ा"
            tone="green"
            lines={lesson.salesExample.right}
            debrief={lesson.salesExample.rightDebrief}
          />
        </div>
      </Card>

      <Card title="कॉमन गलतियाँ">
        <div className="grid gap-3">
          {lesson.mistakes.map((m) => (
            <div key={m.mistake} className="rounded-lg border border-black/5 p-4">
              <p className="text-sm font-semibold text-brand-red">✗ {m.mistake}</p>
              <p className="mt-1.5 text-sm text-foreground/80">
                <span className="font-semibold text-green-700">✓ सुधार: </span>
                {m.fix}
              </p>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-x-6 sm:grid-cols-2">
        <Card title="बेस्ट प्रैक्टिसेज़">
          <Bullets items={lesson.bestPractices} />
        </Card>
        <Card title="की टेकअवेज़" tone="blue">
          <Bullets items={lesson.takeaways} />
        </Card>
      </div>

      <Card title="मेमोरी ट्रिक्स">
        <div className="grid gap-3 sm:grid-cols-2">
          {lesson.memoryTricks.map((m) => (
            <div key={m.trick} className="rounded-lg bg-amber-50 p-4">
              <p className="text-sm font-bold text-amber-900">{m.trick}</p>
              <p className="mt-1 text-sm text-foreground/80">{m.meaning}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card title="ग्लॉसरी (शब्दकोश)">
        <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {lesson.glossary.map((g) => (
            <div key={g.term}>
              <dt className="text-sm font-bold text-foreground">{g.term}</dt>
              <dd className="text-sm text-muted">{g.meaning}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <Card title="फ़्लैशकार्ड्स — कार्ड पर क्लिक करके जवाब देखें">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {lesson.flashcards.map((card) => (
            <Flashcard key={card.front} front={card.front} back={card.back} />
          ))}
        </div>
      </Card>

      <Card title={`क्विज़${quizBest !== undefined ? ` — बेस्ट स्कोर: ${quizBest}/${lesson.quiz.length}` : ""}`}>
        <Quiz
          key={lesson.number}
          lesson={lesson}
          onFinish={(score) =>
            updateProgress((prev) => ({
              ...prev,
              quizBest: {
                ...prev.quizBest,
                [lesson.number]: Math.max(score, prev.quizBest[lesson.number] ?? 0),
              },
            }))
          }
        />
      </Card>

      <Card title="नॉलेज चेक — ख़ुद जवाब लिखें, फिर हिंट देखें">
        <div className="grid gap-3">
          {lesson.knowledgeCheck.map((k) => (
            <details key={k.question} className="rounded-lg border border-black/5 p-4">
              <summary className="cursor-pointer text-sm text-foreground/80">
                <span className="mr-2 rounded bg-brand-red/10 px-2 py-0.5 text-xs font-semibold text-brand-red-dark">
                  {k.type}
                </span>
                {k.question}
              </summary>
              <p className="mt-3 rounded-lg bg-surface p-3 text-sm text-muted">
                <span className="font-semibold text-foreground">हिंट: </span>
                {k.hint}
              </p>
            </details>
          ))}
        </div>
      </Card>

      <Card title="होमवर्क">
        <ul className="space-y-2.5">
          {lesson.homework.map((task, idx) => {
            const key = `${lesson.number}-${idx}`;
            return (
              <li key={key}>
                <label className="flex cursor-pointer gap-3 text-sm leading-relaxed text-foreground/80">
                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 flex-shrink-0 accent-brand-red"
                    checked={!!progress.homework[key]}
                    onChange={(e) =>
                      updateProgress((prev) => ({
                        ...prev,
                        homework: { ...prev.homework, [key]: e.target.checked },
                      }))
                    }
                  />
                  <span className={progress.homework[key] ? "text-muted/70 line-through" : ""}>{task}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </Card>

      <Card title="रोलप्ले">
        <div className="rounded-lg bg-surface p-4">
          <h4 className="text-sm font-bold text-foreground">कस्टमर: {lesson.roleplay.persona}</h4>
          <p className="mt-1 text-sm text-muted">{lesson.roleplay.setup}</p>
          <p className="mt-3 text-sm font-semibold text-brand-red">कस्टमर बोलता है: {lesson.roleplay.customerOpening}</p>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <h4 className="mb-2 text-xs font-medium uppercase tracking-[0.12em] text-muted">आपका टास्क</h4>
            <Bullets items={lesson.roleplay.yourTask} />
          </div>
          <div>
            <h4 className="mb-2 text-xs font-medium uppercase tracking-[0.12em] text-muted">ख़ुद को स्कोर करें (हर हाँ = 1 पॉइंट)</h4>
            <Bullets items={lesson.roleplay.evaluation} />
          </div>
        </div>
        <p className="mt-4 text-xs text-muted">
          टिप: किसी साथी को कस्टमर बनाकर फ़ोन पर रोलप्ले करें और कॉल रिकॉर्ड करें। 4/5 से कम आए तो दोबारा करें।
        </p>
      </Card>

      <Card title="समरी" tone="blue">
        <Bullets items={lesson.summary} />
      </Card>

      <Card title="अगले लेसन की झलक">
        <p className="text-sm leading-relaxed text-foreground/80">{lesson.nextPreview}</p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={!passed}
            onClick={() =>
              updateProgress((prev) => ({
                ...prev,
                completed: { ...prev.completed, [lesson.number]: !prev.completed[lesson.number] },
              }))
            }
            className="rounded-full bg-brand-red px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-red-dark disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {progress.completed[lesson.number] ? "✓ लेसन पूरा हुआ (अनमार्क करें)" : "लेसन पूरा मार्क करें"}
          </button>
          {!passed && <span className="text-xs text-muted">पहले क्विज़ 80%+ से पास करें।</span>}
        </div>
      </Card>
    </>
  );
}

function Dialogue({
  title,
  tone,
  lines,
  debrief,
}: {
  title: string;
  tone: "red" | "green";
  lines: Lesson["salesExample"]["wrong"];
  debrief: string;
}) {
  return (
    <div className={`rounded-lg border p-4 ${tone === "red" ? "border-red-200 bg-red-50/50" : "border-green-200 bg-green-50/50"}`}>
      <h4 className={`text-sm font-bold ${tone === "red" ? "text-brand-red" : "text-green-700"}`}>{title}</h4>
      <div className="mt-3 space-y-2">
        {lines.map((line, idx) => (
          <p key={idx} className="text-sm leading-relaxed text-foreground/80">
            <span className={`font-semibold ${line.speaker === "कस्टमर" ? "text-muted" : "text-foreground"}`}>
              {line.speaker}:{" "}
            </span>
            {line.text}
          </p>
        ))}
      </div>
      <p className="mt-4 border-t border-black/5 pt-3 text-sm leading-relaxed text-muted">{debrief}</p>
    </div>
  );
}

function Flashcard({ front, back }: { front: string; back: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      className={`min-h-[110px] rounded-lg border p-4 text-left text-sm leading-relaxed transition ${
        flipped ? "border-brand-red bg-brand-red text-white" : "border-black/5 bg-surface text-foreground hover:border-brand-red"
      }`}
    >
      <span className={`block text-[10px] font-medium uppercase tracking-[0.12em] ${flipped ? "text-white/80" : "text-muted/70"}`}>
        {flipped ? "जवाब" : "सवाल"}
      </span>
      <span className="mt-1 block font-semibold">{flipped ? back : front}</span>
    </button>
  );
}

function Quiz({ lesson, onFinish }: { lesson: Lesson; onFinish: (score: number) => void }) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => lesson.quiz.map(() => null));
  const [submitted, setSubmitted] = useState(false);

  const score = answers.filter((a, idx) => a === lesson.quiz[idx].answer).length;
  const allAnswered = answers.every((a) => a !== null);

  return (
    <div className="space-y-5">
      {lesson.quiz.map((q, qIdx) => (
        <div key={q.question}>
          <p className="text-sm font-semibold text-foreground">
            {qIdx + 1}. {q.question}
          </p>
          <div className="mt-2 grid gap-2">
            {q.options.map((opt, oIdx) => {
              const selected = answers[qIdx] === oIdx;
              const isCorrect = oIdx === q.answer;
              let style = "border-black/5 hover:border-brand-red";
              if (submitted && isCorrect) style = "border-green-500 bg-green-50";
              else if (submitted && selected) style = "border-red-400 bg-red-50";
              else if (selected) style = "border-brand-red bg-surface-warm";
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={submitted}
                  onClick={() => setAnswers((prev) => prev.map((a, i) => (i === qIdx ? oIdx : a)))}
                  className={`rounded-lg border px-3 py-2 text-left text-sm text-foreground/80 transition ${style}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {submitted && (
            <p className="mt-2 text-xs leading-relaxed text-muted">
              <span className="font-semibold">{answers[qIdx] === q.answer ? "✓ सही! " : "✗ गलत। "}</span>
              {q.explanation}
            </p>
          )}
        </div>
      ))}

      <div className="flex flex-wrap items-center gap-3 border-t border-black/5 pt-4">
        {!submitted ? (
          <button
            type="button"
            disabled={!allAnswered}
            onClick={() => {
              setSubmitted(true);
              onFinish(score);
            }}
            className="rounded-full bg-brand-red px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-red-dark disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            जवाब चेक करें
          </button>
        ) : (
          <>
            <span className="text-sm font-bold text-foreground">
              स्कोर: {score}/{lesson.quiz.length}{" "}
              {score / lesson.quiz.length >= 0.8 ? "— बढ़िया, आप पास हो! 🎉" : "— 80% चाहिए, गलत वाले दोबारा पढ़कर फिर से करें।"}
            </span>
            <button
              type="button"
              onClick={() => {
                setAnswers(lesson.quiz.map(() => null));
                setSubmitted(false);
              }}
              className="rounded-full border border-black/10 px-5 py-2 text-sm font-semibold text-muted hover:border-brand-red"
            >
              दोबारा करें
            </button>
          </>
        )}
      </div>
    </div>
  );
}
