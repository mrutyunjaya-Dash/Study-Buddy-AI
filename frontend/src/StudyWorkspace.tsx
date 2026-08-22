import { useState } from "react";

import {
  BookOpen,
  Brain,
  Download,
  FileText,
  GraduationCap,
  MessageSquare,
  Sparkles,
  Target,
} from "lucide-react";


interface StudyWorkspaceProps {
  documentId: string;
}


const API_URL = "http://127.0.0.1:8000";


function StudyWorkspace({
  documentId,
}: StudyWorkspaceProps) {

  // -------------------------
  // ASK PDF STATE
  // -------------------------

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [asking, setAsking] = useState(false);
  const [chatError, setChatError] = useState("");


  // -------------------------
  // SUMMARY STATE
  // -------------------------

  const [summary, setSummary] = useState("");
  const [generatingSummary, setGeneratingSummary] =
    useState(false);
  const [summaryError, setSummaryError] =
    useState("");


  // -------------------------
  // QUIZ STATE
  // -------------------------

  const [quiz, setQuiz] = useState("");
  const [generatingQuiz, setGeneratingQuiz] =
    useState(false);
  const [quizError, setQuizError] =
    useState("");


  // -------------------------
  // IMPORTANT QUESTIONS STATE
  // -------------------------

  const [
    importantQuestions,
    setImportantQuestions,
  ] = useState("");

  const [
    generatingQuestions,
    setGeneratingQuestions,
  ] = useState(false);

  const [
    questionsError,
    setQuestionsError,
  ] = useState("");


  // -------------------------
  // FLASHCARDS STATE
  // -------------------------

  const [
    flashcards,
    setFlashcards,
  ] = useState("");

  const [
    generatingFlashcards,
    setGeneratingFlashcards,
  ] = useState(false);

  const [
    flashcardsError,
    setFlashcardsError,
  ] = useState("");


  // -------------------------
  // EXPORT STATE
  // -------------------------

  const [
    exporting,
    setExporting,
  ] = useState(false);

  const [
    exportError,
    setExportError,
  ] = useState("");


  // =========================================================
  // ASK PDF
  // =========================================================

  const askQuestion = async () => {

    if (!question.trim()) {
      return;
    }


    setAsking(true);
    setChatError("");
    setAnswer("");


    try {

      const response = await fetch(
        `${API_URL}/api/chat`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            document_id: documentId,
            question: question.trim(),
          }),
        }
      );


      const data = await response.json();


      if (!response.ok) {

        throw new Error(
          data.detail ||
          "Failed to generate answer."
        );

      }


      setAnswer(
        data.answer
      );

      setQuestion("");


    } catch (error) {

      setChatError(
        error instanceof Error
          ? error.message
          : "Something went wrong while generating the answer."
      );


    } finally {

      setAsking(false);

    }

  };


  // =========================================================
  // SUMMARY
  // =========================================================

  const generateSummary = async () => {

    setGeneratingSummary(true);
    setSummaryError("");
    setSummary("");


    try {

      const response = await fetch(
        `${API_URL}/api/study/summary`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            document_id: documentId,
          }),
        }
      );


      const data = await response.json();


      if (!response.ok) {

        throw new Error(
          data.detail ||
          "Failed to generate summary."
        );

      }


      setSummary(
        data.content
      );


    } catch (error) {

      setSummaryError(
        error instanceof Error
          ? error.message
          : "Something went wrong while generating the summary."
      );


    } finally {

      setGeneratingSummary(false);

    }

  };


  // =========================================================
  // QUIZ
  // =========================================================

  const generateQuiz = async () => {

    setGeneratingQuiz(true);
    setQuizError("");
    setQuiz("");


    try {

      const response = await fetch(
        `${API_URL}/api/study/quiz`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            document_id: documentId,
          }),
        }
      );


      const data = await response.json();


      if (!response.ok) {

        throw new Error(
          data.detail ||
          "Failed to generate quiz."
        );

      }


      setQuiz(
        data.content
      );


    } catch (error) {

      setQuizError(
        error instanceof Error
          ? error.message
          : "Something went wrong while generating the quiz."
      );


    } finally {

      setGeneratingQuiz(false);

    }

  };


  // =========================================================
  // IMPORTANT QUESTIONS
  // =========================================================

  const generateImportantQuestions =
    async () => {

      setGeneratingQuestions(true);
      setQuestionsError("");
      setImportantQuestions("");


      try {

        const response = await fetch(
          `${API_URL}/api/study/questions`,
          {
            method: "POST",

            headers: {
              "Content-Type": "application/json",
            },

            body: JSON.stringify({
              document_id: documentId,
            }),
          }
        );


        const data =
          await response.json();


        if (!response.ok) {

          throw new Error(
            data.detail ||
            "Failed to generate important questions."
          );

        }


        setImportantQuestions(
          data.content
        );


      } catch (error) {

        setQuestionsError(
          error instanceof Error
            ? error.message
            : "Something went wrong while generating important questions."
        );


      } finally {

        setGeneratingQuestions(false);

      }

    };


  // =========================================================
  // FLASHCARDS
  // =========================================================

  const generateFlashcards =
    async () => {

      setGeneratingFlashcards(true);
      setFlashcardsError("");
      setFlashcards("");


      try {

        const response = await fetch(
          `${API_URL}/api/study/flashcards`,
          {
            method: "POST",

            headers: {
              "Content-Type": "application/json",
            },

            body: JSON.stringify({
              document_id: documentId,
            }),
          }
        );


        const data =
          await response.json();


        if (!response.ok) {

          throw new Error(
            data.detail ||
            "Failed to generate flashcards."
          );

        }


        setFlashcards(
          data.content
        );


      } catch (error) {

        setFlashcardsError(
          error instanceof Error
            ? error.message
            : "Something went wrong while generating flashcards."
        );


      } finally {

        setGeneratingFlashcards(false);

      }

    };


  // =========================================================
  // EXPORT PDF
  // =========================================================

  const exportStudyMaterial =
    async (
      content: string,
      filename: string,
    ) => {

      if (!content.trim()) {
        return;
      }


      setExporting(true);
      setExportError("");


      try {

        const response = await fetch(
          `${API_URL}/api/study/export`,
          {
            method: "POST",

            headers: {
              "Content-Type": "application/json",
            },

            body: JSON.stringify({
              document_id:
                documentId,

              content,

              filename,
            }),
          }
        );


        if (!response.ok) {

          const data =
            await response.json();

          throw new Error(
            data.detail ||
            "Failed to export PDF."
          );

        }


        const blob =
          await response.blob();


        const url =
          window.URL.createObjectURL(
            blob
          );


        const link =
          document.createElement(
            "a"
          );


        link.href = url;
        link.download =
          filename.endsWith(".pdf")
            ? filename
            : `${filename}.pdf`;


        document.body.appendChild(
          link
        );


        link.click();


        link.remove();


        window.URL.revokeObjectURL(
          url
        );


      } catch (error) {

        setExportError(
          error instanceof Error
            ? error.message
            : "Something went wrong while exporting the PDF."
        );


      } finally {

        setExporting(false);

      }

    };


  // =========================================================
  // ENTER KEY
  // =========================================================

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {

    if (
      event.key === "Enter" &&
      !event.shiftKey
    ) {

      event.preventDefault();

      askQuestion();

    }

  };


  return (

    <main className="min-h-screen bg-[#f7f9fc] text-[#172033]">


      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="border-b border-slate-200 bg-white">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">


          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#172033] text-white">

              <BookOpen className="h-5 w-5" />

            </div>


            <div>

              <div className="text-sm font-bold">

                Study Buddy

                <span className="text-blue-500">
                  {" "}AI
                </span>

              </div>


              <div className="text-[9px] uppercase tracking-[0.2em] text-slate-400">

                Study Workspace

              </div>

            </div>

          </div>


          <div className="hidden items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-600 sm:flex">

            <span className="h-2 w-2 rounded-full bg-emerald-500" />

            Document ready

          </div>


        </div>

      </header>


      {/* =====================================================
          WORKSPACE
      ===================================================== */}

      <section className="mx-auto max-w-7xl px-6 py-8 lg:px-10">


        <div className="mb-8">

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-500">

            Your study space

          </p>


          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">

            What do you want to learn?

          </h1>


          <p className="mt-2 max-w-2xl text-sm text-slate-400">

            Choose a tool below or ask your PDF a question.
            Study Buddy will work directly with your uploaded material.

          </p>

        </div>


        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">


          {/* =================================================
              SIDEBAR
          ================================================= */}

          <aside className="space-y-4">


            {/* DOCUMENT */}

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">

                  <FileText className="h-5 w-5" />

                </div>


                <div className="min-w-0">

                  <p className="text-sm font-semibold">

                    Uploaded PDF

                  </p>


                  <p className="mt-1 truncate text-[11px] text-slate-400">

                    Document ready for study

                  </p>

                </div>

              </div>


              <div className="mt-5 rounded-xl bg-slate-50 p-3">

                <p className="text-[9px] uppercase tracking-wider text-slate-400">

                  Document ID

                </p>


                <p className="mt-1 break-all font-mono text-[10px] text-slate-500">

                  {documentId}

                </p>

              </div>

            </div>


            {/* STUDY TOOLS */}

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

              <p className="text-xs font-semibold text-slate-500">

                Study tools

              </p>


              <div className="mt-4 space-y-2">

                <ToolItem
                  icon={<FileText />}
                  label="Summary"
                />

                <ToolItem
                  icon={<Brain />}
                  label="Quiz"
                />

                <ToolItem
                  icon={<Target />}
                  label="Important Questions"
                />

                <ToolItem
                  icon={<Sparkles />}
                  label="Flashcards"
                />

              </div>

            </div>

          </aside>


          {/* =================================================
              MAIN
          ================================================= */}

          <div className="space-y-6">


            {/* =================================================
                ASK PDF
            ================================================= */}

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">


              <div className="flex items-start gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">

                  <MessageSquare className="h-5 w-5" />

                </div>


                <div>

                  <h2 className="text-lg font-semibold">

                    Ask your PDF

                  </h2>


                  <p className="mt-1 text-sm text-slate-400">

                    Ask questions and get answers based on your document.

                  </p>

                </div>

              </div>


              {/* CHAT AREA */}

              <div className="mt-6 min-h-[180px] rounded-2xl border border-slate-200 bg-slate-50 p-5">


                {!answer &&
                  !asking &&
                  !chatError && (

                    <div className="flex min-h-[140px] items-center justify-center">

                      <div className="text-center">

                        <MessageSquare className="mx-auto h-8 w-8 text-slate-300" />


                        <p className="mt-3 text-sm font-medium text-slate-500">

                          Start a conversation

                        </p>


                        <p className="mt-1 text-xs text-slate-400">

                          Ask something about your uploaded PDF.

                        </p>

                      </div>

                    </div>

                  )}


                {asking && (

                  <div className="flex min-h-[140px] items-center justify-center">

                    <div className="text-center">

                      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-violet-100">

                        <Brain className="h-5 w-5 animate-pulse text-violet-600" />

                      </div>


                      <p className="mt-3 text-sm font-medium text-slate-500">

                        Study Buddy is thinking...

                      </p>


                      <p className="mt-1 text-xs text-slate-400">

                        Searching your document and generating an answer.

                      </p>

                    </div>

                  </div>

                )}


                {chatError && (

                  <div className="rounded-xl border border-red-200 bg-red-50 p-4">

                    <p className="text-sm font-semibold text-red-600">

                      Something went wrong

                    </p>


                    <p className="mt-1 text-xs leading-5 text-red-500">

                      {chatError}

                    </p>

                  </div>

                )}


                {answer && !asking && (

                  <div>

                    <div className="mb-3 flex items-center gap-2">

                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-100">

                        <Brain className="h-4 w-4 text-violet-600" />

                      </div>


                      <span className="text-xs font-semibold text-violet-600">

                        Study Buddy AI

                      </span>

                    </div>


                    <div className="whitespace-pre-wrap text-sm leading-7 text-slate-600">

                      {answer}

                    </div>

                  </div>

                )}

              </div>


              {/* INPUT */}

              <div className="mt-4 flex gap-3">

                <input

                  value={question}

                  onChange={(event) =>
                    setQuestion(event.target.value)
                  }

                  onKeyDown={handleKeyDown}

                  disabled={asking}

                  placeholder="Ask something about your PDF..."

                  className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"

                />


                <button

                  onClick={askQuestion}

                  disabled={
                    asking ||
                    !question.trim()
                  }

                  className="rounded-xl bg-[#172033] px-5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"

                >

                  {asking
                    ? "Thinking..."
                    : "Ask"}

                </button>

              </div>


              <p className="mt-2 text-[10px] text-slate-300">

                Press Enter to ask

              </p>

            </div>


            {/* =================================================
                SUMMARY
            ================================================= */}

            {summary && (

              <ResultCard
                icon={<FileText />}
                title="Summary"
                description="AI-generated summary of your document."
                color="blue"
                content={summary}
                exportLabel="Download Summary"
                exporting={exporting}
                onExport={() =>
                  exportStudyMaterial(
                    summary,
                    "summary.pdf"
                  )
                }
              />

            )}


            {summaryError && (

              <ErrorMessage
                message={summaryError}
              />

            )}


            {/* =================================================
                QUIZ
            ================================================= */}

            {quiz && (

              <ResultCard
                icon={<Brain />}
                title="Quiz"
                description="Test your understanding of the document."
                color="violet"
                content={quiz}
                exportLabel="Download Quiz"
                exporting={exporting}
                onExport={() =>
                  exportStudyMaterial(
                    quiz,
                    "quiz.pdf"
                  )
                }
              />

            )}


            {quizError && (

              <ErrorMessage
                message={quizError}
              />

            )}


            {/* =================================================
                IMPORTANT QUESTIONS
            ================================================= */}

            {importantQuestions && (

              <ResultCard
                icon={<Target />}
                title="Important Questions"
                description="Questions worth focusing on from your document."
                color="amber"
                content={importantQuestions}
                exportLabel="Download Questions"
                exporting={exporting}
                onExport={() =>
                  exportStudyMaterial(
                    importantQuestions,
                    "important-questions.pdf"
                  )
                }
              />

            )}


            {questionsError && (

              <ErrorMessage
                message={questionsError}
              />

            )}


            {/* =================================================
                FLASHCARDS
            ================================================= */}

            {flashcards && (

              <ResultCard
                icon={<Sparkles />}
                title="Flashcards"
                description="Quick revision cards generated from your document."
                color="emerald"
                content={flashcards}
                exportLabel="Download Flashcards"
                exporting={exporting}
                onExport={() =>
                  exportStudyMaterial(
                    flashcards,
                    "flashcards.pdf"
                  )
                }
              />

            )}


            {flashcardsError && (

              <ErrorMessage
                message={flashcardsError}
              />

            )}


            {/* EXPORT ERROR */}

            {exportError && (

              <ErrorMessage
                message={exportError}
              />

            )}


            {/* =================================================
                QUICK ACTIONS
            ================================================= */}

            <div>

              <div className="mb-4 flex items-center gap-2">

                <GraduationCap className="h-4 w-4 text-blue-500" />

                <h2 className="text-sm font-semibold">

                  Study tools

                </h2>

              </div>


              <div className="grid gap-4 sm:grid-cols-2">


                <StudyCard

                  icon={<FileText />}

                  title={
                    generatingSummary
                      ? "Generating Summary..."
                      : "Generate Summary"
                  }

                  description="Turn your PDF into concise study notes."

                  onClick={
                    generateSummary
                  }

                  disabled={
                    generatingSummary
                  }

                />


                <StudyCard

                  icon={<Brain />}

                  title={
                    generatingQuiz
                      ? "Generating Quiz..."
                      : "Create Quiz"
                  }

                  description="Test your understanding with AI-generated questions."

                  onClick={
                    generateQuiz
                  }

                  disabled={
                    generatingQuiz
                  }

                />


                <StudyCard

                  icon={<Target />}

                  title={
                    generatingQuestions
                      ? "Generating Questions..."
                      : "Important Questions"
                  }

                  description="Find the questions most worth preparing."

                  onClick={
                    generateImportantQuestions
                  }

                  disabled={
                    generatingQuestions
                  }

                />


                <StudyCard

                  icon={<Sparkles />}

                  title={
                    generatingFlashcards
                      ? "Generating Flashcards..."
                      : "Flashcards"
                  }

                  description="Create quick revision cards from your document."

                  onClick={
                    generateFlashcards
                  }

                  disabled={
                    generatingFlashcards
                  }

                />

              </div>

            </div>


            {/* =================================================
                GENERAL EXPORT
            ================================================= */}

            {(summary ||
              quiz ||
              importantQuestions ||
              flashcards) && (

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">

                    <Download className="h-5 w-5 text-slate-600" />

                  </div>


                  <div>

                    <h3 className="text-sm font-semibold">

                      Export study material

                    </h3>


                    <p className="mt-1 text-xs text-slate-400">

                      Download any generated material as a PDF.

                    </p>

                  </div>

                </div>


                <div className="mt-4 flex flex-wrap gap-3">


                  {summary && (

                    <button

                      onClick={() =>
                        exportStudyMaterial(
                          summary,
                          "summary.pdf"
                        )
                      }

                      disabled={exporting}

                      className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 disabled:opacity-50"

                    >

                      <span className="flex items-center gap-2">

                        <Download className="h-3.5 w-3.5" />

                        Summary PDF

                      </span>

                    </button>

                  )}


                  {quiz && (

                    <button

                      onClick={() =>
                        exportStudyMaterial(
                          quiz,
                          "quiz.pdf"
                        )
                      }

                      disabled={exporting}

                      className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-violet-200 hover:bg-violet-50 disabled:opacity-50"

                    >

                      <span className="flex items-center gap-2">

                        <Download className="h-3.5 w-3.5" />

                        Quiz PDF

                      </span>

                    </button>

                  )}


                  {importantQuestions && (

                    <button

                      onClick={() =>
                        exportStudyMaterial(
                          importantQuestions,
                          "important-questions.pdf"
                        )
                      }

                      disabled={exporting}

                      className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-amber-200 hover:bg-amber-50 disabled:opacity-50"

                    >

                      <span className="flex items-center gap-2">

                        <Download className="h-3.5 w-3.5" />

                        Questions PDF

                      </span>

                    </button>

                  )}


                  {flashcards && (

                    <button

                      onClick={() =>
                        exportStudyMaterial(
                          flashcards,
                          "flashcards.pdf"
                        )
                      }

                      disabled={exporting}

                      className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-emerald-200 hover:bg-emerald-50 disabled:opacity-50"

                    >

                      <span className="flex items-center gap-2">

                        <Download className="h-3.5 w-3.5" />

                        Flashcards PDF

                      </span>

                    </button>

                  )}

                </div>

              </div>

            )}

          </div>

        </div>

      </section>

    </main>
  );
}


/* =========================================================
   TOOL ITEM
========================================================= */

function ToolItem({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {

  return (

    <button

      disabled

      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-slate-400"

    >

      <span className="text-slate-400">

        {icon}

      </span>

      {label}

    </button>

  );

}


/* =========================================================
   STUDY CARD
========================================================= */

function StudyCard({
  icon,
  title,
  description,
  onClick,
  disabled = false,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick?: () => void;
  disabled?: boolean;
}) {

  return (

    <button

      onClick={onClick}

      disabled={disabled}

      className="group rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:border-slate-200 disabled:hover:shadow-sm"

    >

      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">

        {icon}

      </div>


      <h3 className="mt-4 text-sm font-semibold">

        {title}

      </h3>


      <p className="mt-2 text-xs leading-5 text-slate-400">

        {description}

      </p>

    </button>

  );

}


/* =========================================================
   RESULT CARD
========================================================= */

function ResultCard({
  icon,
  title,
  description,
  color,
  content,
  exportLabel,
  exporting,
  onExport,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  color:
    | "blue"
    | "violet"
    | "amber"
    | "emerald";
  content: string;
  exportLabel: string;
  exporting: boolean;
  onExport: () => void;
}) {

  const styles = {

    blue: {
      border: "border-blue-100",
      icon: "bg-blue-50 text-blue-600",
      button:
        "hover:border-blue-200 hover:bg-blue-50",
    },

    violet: {
      border: "border-violet-100",
      icon: "bg-violet-50 text-violet-600",
      button:
        "hover:border-violet-200 hover:bg-violet-50",
    },

    amber: {
      border: "border-amber-100",
      icon: "bg-amber-50 text-amber-600",
      button:
        "hover:border-amber-200 hover:bg-amber-50",
    },

    emerald: {
      border: "border-emerald-100",
      icon: "bg-emerald-50 text-emerald-600",
      button:
        "hover:border-emerald-200 hover:bg-emerald-50",
    },

  };


  const style =
    styles[color];


  return (

    <div
      className={`rounded-3xl border ${style.border} bg-white p-6 shadow-sm`}
    >


      <div className="flex items-start justify-between gap-4">


        <div className="flex items-start gap-4">

          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${style.icon}`}
          >

            {icon}

          </div>


          <div>

            <h2 className="text-lg font-semibold">

              {title}

            </h2>


            <p className="mt-1 text-sm text-slate-400">

              {description}

            </p>

          </div>

        </div>


        <button

          onClick={onExport}

          disabled={exporting}

          className={`hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-500 transition sm:flex ${style.button} disabled:opacity-50`}

        >

          <Download className="h-3.5 w-3.5" />

          {exporting
            ? "Exporting..."
            : exportLabel}

        </button>

      </div>


      <div className="mt-6 whitespace-pre-wrap rounded-2xl bg-slate-50 p-5 text-sm leading-7 text-slate-600">

        {content}

      </div>


      <button

        onClick={onExport}

        disabled={exporting}

        className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-500 transition sm:hidden ${style.button} disabled:opacity-50`}

      >

        <Download className="h-3.5 w-3.5" />

        {exporting
          ? "Exporting..."
          : exportLabel}

      </button>

    </div>

  );

}


/* =========================================================
   ERROR MESSAGE
========================================================= */

function ErrorMessage({
  message,
}: {
  message: string;
}) {

  return (

    <div className="rounded-xl border border-red-200 bg-red-50 p-4">

      <p className="text-sm font-semibold text-red-600">

        Something went wrong

      </p>


      <p className="mt-1 text-xs leading-5 text-red-500">

        {message}

      </p>

    </div>

  );

}


export default StudyWorkspace;