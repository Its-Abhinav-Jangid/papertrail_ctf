"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  FileText,
  Paperclip,
  Send,
  X,
} from "lucide-react";

const ASSIGNMENTS = [
  {
    id: "asg-204",
    title: "Persuasive Essay: Digital Privacy in Schools",
    subject: "English",
    teacher: "Mr. Brooks",
    teacherInitials: "DB",
    dueDate: "Nov 24",
    submittedAt: "Nov 24 at 10:18 PM",
    status: "Flagged",
    score: 28,
    originalScore: 88,
    maxScore: 100,
    aiFlag: {
      detected: true,
      confidence: 98,
      penalty: 60,
      checkedAt: "Nov 24 at 10:19 PM",
    },
    prompt:
      "Write a short persuasive essay (around 600 words) on whether schools should limit third-party tracking on student laptops. Include at least two sources to back up your argument.",
    attachments: ["Essay_Guidelines.pdf"],
    submission: {
      fileName: "alex_digital_privacy_FINAL_v2.pdf",
      fileSize: "428 KB",
      studentNote:
        "Worked super hard on this all Sunday! I used a thesaurus to make my vocabulary sound more formal.",
      paragraphs: [
        {
          text: "In today's rapidly evolving digital landscape, it is crucial to delve into the multifaceted tapestry of student privacy. While school-issued devices offer myriad educational benefits, unchecked data collection presents a complex interplay of ethical considerations.",
          flagged: true,
        },
        {
          text: "Furthermore, it is important to note that third-party analytics scripts not only erode student trust, but also undermine the foundational pillars of a safe learning environment. Fostering transparency is therefore paramount.",
          flagged: true,
        },
        {
          text: "In conclusion, by striking a harmonious balance between campus safety and digital autonomy, educational institutions can pave the way for a brighter, more secure tomorrow for all stakeholders.",
          flagged: true,
        },
      ],
    },
    rubric: [
      { name: "Argument & Ideas", earned: 36, max: 40 },
      { name: "Sources & Evidence", earned: 26, max: 30 },
      { name: "Writing & Clarity", earned: 26, max: 30 },
    ],
    feedback: {
      time: "Nov 26 · 8:45 AM",
      text: "Alex, do NOT insult my intelligence. You did not write a single sentence of this. You have never used the words 'multifaceted tapestry' or 'delve into the digital landscape' in your life, and last week you spelled 'definitely' wrong three times. We literally just went over academic dishonesty on Monday. I'm taking 60 points off immediately, your grade is staying at 28/100, and I'm calling your parents after 6th period. Don't bother replying unless you're ready to tell the truth.",
    },
  },
  {
    id: "asg-203",
    title: "Local Ecosystem Field Report",
    subject: "Science",
    teacher: "Ms. Vance",
    teacherInitials: "CV",
    dueDate: "Nov 18",
    submittedAt: "Nov 17 at 6:10 PM",
    status: "Graded",
    score: 92,
    originalScore: 92,
    maxScore: 100,
    aiFlag: { detected: false },
    prompt:
      "Observe three native plants or insects in a local park and write a short report with notes on their habitat.",
    attachments: ["Field_Notes_Template.pdf"],
    submission: {
      fileName: "willow_creek_field_report.pdf",
      fileSize: "1.4 MB",
      studentNote: "Went to Willow Creek Park right after Tuesday's rain.",
      paragraphs: [
        {
          text: "Observation 1: Saw a dark blue and orange butterfly near the creek right after it rained. The mud was really wet and there was moss growing on the big rocks.",
          flagged: false,
        },
      ],
    },
    rubric: [
      { name: "Observations", earned: 38, max: 40 },
      { name: "Habitat Notes", earned: 34, max: 40 },
      { name: "Formatting", earned: 20, max: 20 },
    ],
    feedback: {
      time: "Nov 20 · 2:40 PM",
      text: "Really thoughtful observations, Alex! Loved the notes you added about the rain.",
    },
  },
  {
    id: "asg-205",
    title: "Linear Equations Practice",
    subject: "Math",
    teacher: "Ms. Nair",
    teacherInitials: "PN",
    dueDate: "Nov 30",
    submittedAt: "Nov 27 at 4:05 PM",
    status: "Turned in",
    score: null,
    originalScore: null,
    maxScore: 50,
    aiFlag: { detected: false },
    prompt:
      "Complete problems 1–20 on graphing slope-intercept form and upload a scan of your work.",
    attachments: ["Unit4_Worksheet.pdf"],
    submission: {
      fileName: "unit4_math_scan.pdf",
      fileSize: "2.1 MB",
      studentNote: "Double-checked #14 and #18!",
      paragraphs: [
        {
          text: "Problem 1: y = 2x - 3 (slope = 2, y-intercept = -3). Problem 2: y = -1/2x + 4...",
          flagged: false,
        },
      ],
    },
    rubric: [],
    feedback: null,
  },
];

export default function StudentAssignmentView() {
  const [selectedId, setSelectedId] = useState(ASSIGNMENTS[0].id);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [replies, setReplies] = useState({
    "asg-204": [
      {
        id: 1,
        author: "You",
        time: "Nov 26 · 9:02 AM",
        text: "Mr. Brooks I swear I didn't use AI!! I just wanted to sound smarter so I used a thesaurus and Grammarly to fix my sentences. Those AI detectors are broken all the time, please don't call my parents!",
      },
    ],
  });

  const assignment =
    ASSIGNMENTS.find((a) => a.id === selectedId) || ASSIGNMENTS[0];
  const isFlagged = Boolean(assignment.aiFlag?.detected);
  const currentReplies = replies[assignment.id] || [];

  const handleReplySubmit = (e) => {
    e.preventDefault();
    const cleaned = replyText.trim();
    if (!cleaned) return;

    setReplies((prev) => ({
      ...prev,
      [assignment.id]: [
        ...(prev[assignment.id] || []),
        {
          id: Date.now(),
          author: "You",
          time: "Just now",
          text: cleaned,
        },
      ],
    }));
    setReplyText("");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Simple Top Bar */}
      <header className="border-b border-border bg-navbar">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="h-3.5 w-3.5 rounded-full bg-card" />
            <span className="text-base font-bold tracking-tight">
              Oakridge Class
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="text-sm text-muted">Alex Rivera</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-button text-xs font-bold text-white">
              AR
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-7">
        {/* Back link + gentle assignment switcher */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to classwork
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {ASSIGNMENTS.map((item) => {
              const active = item.id === assignment.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-foreground text-surface"
                      : "bg-surface text-muted hover:text-foreground"
                  }`}
                >
                  {item.subject}
                  {item.aiFlag?.detected && " · Flagged"}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Assignment & Submission */}
          <div className="space-y-5 lg:col-span-8">
            <section className="rounded-3xl border border-border bg-surface p-6 sm:p-7">
              <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded-full bg-background px-3 py-1 text-foreground">
                  {assignment.subject}
                </span>
                <span className="text-muted">
                  {assignment.teacher} · Due {assignment.dueDate}
                </span>
              </div>

              <h1 className="text-2xl font-bold leading-snug text-foreground">
                {assignment.title}
              </h1>

              {/* Plain-spoken AI Flag Notice */}
              {isFlagged && (
                <div className="mt-5 rounded-2xl bg-card/45 p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-foreground" />
                    <div className="space-y-1 text-sm">
                      <p className="font-bold text-foreground">
                        Marked as AI-generated ({assignment.aiFlag.confidence}%
                        match)
                      </p>
                      <p className="leading-relaxed text-foreground/90">
                        Your submission triggered the school's automated AI
                        check, and {assignment.teacher} applied a{" "}
                        <span className="font-bold">
                          {assignment.aiFlag.penalty}-point deduction
                        </span>
                        .
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <p className="mt-5 text-sm leading-relaxed text-foreground/90">
                {assignment.prompt}
              </p>

              {assignment.attachments.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {assignment.attachments.map((file) => (
                    <button
                      key={file}
                      type="button"
                      className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/50 px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-button"
                    >
                      <Paperclip className="h-3.5 w-3.5 text-button" />
                      {file}
                    </button>
                  ))}
                </div>
              )}

              {/* Divider */}
              <hr className="my-6 border-border" />

              {/* Student Submission */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-sm font-bold text-foreground">
                    Your work
                  </h2>
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                    {isFlagged ? (
                      <AlertCircle className="h-3.5 w-3.5 text-foreground" />
                    ) : (
                      <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                    )}
                    Turned in {assignment.submittedAt}
                  </span>
                </div>

                <div className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-background/45 p-4 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-foreground shadow-xs">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {assignment.submission.fileName}
                      </p>
                      <p className="text-xs text-muted">
                        {assignment.submission.fileSize}
                        {isFlagged && " · Flagged by AI check"}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsPreviewOpen(true)}
                    className="rounded-xl bg-button px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
                  >
                    Open submission
                  </button>
                </div>

                {assignment.submission.studentNote && (
                  <p className="mt-3 text-xs leading-relaxed text-muted">
                    Your note: “{assignment.submission.studentNote}”
                  </p>
                )}
              </div>
            </section>
          </div>

          {/* Right: Grade & Teacher Feedback */}
          <aside className="space-y-5 lg:col-span-4">
            {/* Grade Card */}
            <section className="rounded-3xl border border-border bg-surface p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-foreground">Grade</h2>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold text-foreground ${
                    isFlagged
                      ? "bg-card/70"
                      : assignment.score !== null
                        ? "bg-success/60"
                        : "bg-background"
                  }`}
                >
                  {assignment.status}
                </span>
              </div>

              {assignment.score !== null ? (
                <div className="mt-4">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-bold tracking-tight text-foreground">
                      {assignment.score}
                    </span>
                    <span className="text-base text-muted">
                      / {assignment.maxScore}
                    </span>
                  </div>

                  {/* Clean Breakdown */}
                  <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
                    {assignment.rubric.map((row) => (
                      <div
                        key={row.name}
                        className="flex items-center justify-between text-xs"
                      >
                        <span className="text-muted">{row.name}</span>
                        <span className="font-semibold text-foreground">
                          {row.earned}/{row.max}
                        </span>
                      </div>
                    ))}

                    {isFlagged && (
                      <div className="flex items-center justify-between rounded-xl bg-card/40 px-2.5 py-2 text-xs font-bold text-foreground">
                        <span>AI-generated penalty</span>
                        <span>-{assignment.aiFlag.penalty} pts</span>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="mt-4 flex items-center gap-2.5 rounded-2xl bg-background/60 p-3.5 text-xs text-muted">
                  <Clock className="h-4 w-4 shrink-0 text-button" />
                  <span>Waiting for {assignment.teacher} to grade this.</span>
                </div>
              )}
            </section>

            {/* Teacher Feedback */}
            <section className="rounded-3xl border border-border bg-surface p-6">
              <h2 className="mb-4 text-sm font-bold text-foreground">
                Teacher feedback
              </h2>

              {assignment.feedback ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-card text-xs font-bold text-foreground">
                      {assignment.teacherInitials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold leading-tight">
                        {assignment.teacher}
                      </p>
                      <p className="text-xs text-muted">
                        {assignment.feedback.time}
                      </p>
                    </div>
                  </div>

                  <p
                    className={`rounded-2xl p-3.5 text-sm leading-relaxed text-foreground ${
                      isFlagged ? "bg-card/30" : "bg-background/60"
                    }`}
                  >
                    {assignment.feedback.text}
                  </p>
                </div>
              ) : (
                <p className="text-xs text-muted">No comments yet.</p>
              )}

              {/* Student replies */}
              {currentReplies.length > 0 && (
                <div className="mt-3 space-y-2">
                  {currentReplies.map((reply) => (
                    <div
                      key={reply.id}
                      className="rounded-2xl border border-border bg-surface p-3 text-xs"
                    >
                      <div className="mb-1 flex items-center justify-between">
                        <span className="font-bold text-foreground">
                          {reply.author}
                        </span>
                        <span className="text-muted">{reply.time}</span>
                      </div>
                      <p className="leading-relaxed text-foreground">
                        {reply.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <form onSubmit={handleReplySubmit} className="mt-4 flex gap-2">
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder={`Reply to ${assignment.teacher}...`}
                  className="w-full rounded-xl border border-border bg-background/40 px-3 py-2 text-xs text-foreground placeholder:text-muted focus:border-button focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send reply"
                  className="flex shrink-0 items-center justify-center rounded-xl bg-button px-3 text-white transition hover:opacity-90"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </section>
          </aside>
        </div>
      </main>

      {/* Clean Submission Preview Modal */}
      {isPreviewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/35 p-4">
          <div className="w-full max-w-xl overflow-hidden rounded-3xl border border-border bg-surface shadow-lg">
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <div>
                <h3 className="text-sm font-bold text-foreground">
                  {assignment.submission.fileName}
                </h3>
                <p className="text-xs text-muted">
                  Turned in {assignment.submittedAt}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsPreviewOpen(false)}
                aria-label="Close"
                className="rounded-lg p-1 text-muted transition hover:bg-background hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 p-6">
              {isFlagged && (
                <p className="rounded-xl bg-card/35 px-3.5 py-2.5 text-xs text-foreground">
                  Highlighted sections were flagged by the automated AI check on{" "}
                  {assignment.aiFlag.checkedAt}.
                </p>
              )}

              <div className="space-y-3 rounded-2xl border border-border bg-background/40 p-5 text-sm leading-relaxed text-foreground">
                {assignment.submission.paragraphs.map((para, index) => (
                  <p
                    key={index}
                    className={
                      para.flagged ? "rounded-lg bg-card/45 px-2.5 py-1.5" : ""
                    }
                  >
                    {para.text}
                  </p>
                ))}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setIsPreviewOpen(false)}
                  className="rounded-xl bg-button px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
