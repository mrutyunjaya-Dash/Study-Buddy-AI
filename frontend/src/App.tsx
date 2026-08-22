import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  ArrowRight,
  BookOpen,
  Brain,
  FileText,
  MessageSquare,
  Sparkles,
  Target,
  Upload,
  Zap,
  ChevronDown,
} from "lucide-react";

import StudyWorkspace from "./StudyWorkspace";


const API_URL = "http://127.0.0.1:8000";


function App() {

  const fileInputRef =
    useRef<HTMLInputElement>(null);

  const [showUpload, setShowUpload] =
    useState(false);

  const [uploading, setUploading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [documentId, setDocumentId] =
    useState<string | null>(null);


  // =====================================================
  // UPLOAD
  // =====================================================

  const handleUpload = async (
    file: File | undefined
  ) => {

    if (!file) {
      return;
    }

    setError("");

    if (
      file.type !== "application/pdf" &&
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      setError(
        "Please upload a PDF file."
      );
      return;
    }

    setUploading(true);

    const formData =
      new FormData();

    formData.append(
      "file",
      file
    );

    try {

      const response =
        await fetch(
          `${API_URL}/api/documents/upload`,
          {
            method: "POST",
            body: formData,
          }
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail ||
          "Failed to upload PDF."
        );
      }

      setDocumentId(
        data.document_id
      );

    } catch (err) {

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while uploading."
      );

    } finally {

      setUploading(false);

    }
  };


  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {

    handleUpload(
      event.target.files?.[0]
    );

    event.target.value = "";

  };


  // =====================================================
  // WORKSPACE
  // =====================================================

  if (documentId) {

    return (
      <StudyWorkspace
        documentId={documentId}
      />
    );

  }


  // =====================================================
  // APP
  // =====================================================

  return (

    <main className="min-h-screen overflow-hidden bg-[#f7f9fc] text-[#172033]">


      <AnimatePresence mode="wait">

        {!showUpload ? (

          <LandingPage
            onStart={() =>
              setShowUpload(true)
            }
          />

        ) : (

          <UploadPage
            uploading={uploading}
            error={error}
            fileInputRef={fileInputRef}
            onBack={() =>
              setShowUpload(false)
            }
            onUploadClick={() =>
              fileInputRef.current?.click()
            }
            onFileChange={handleFileChange}
          />

        )}

      </AnimatePresence>

    </main>
  );
}


// =========================================================
// LANDING PAGE
// =========================================================

function LandingPage({
  onStart,
}: {
  onStart: () => void;
}) {

  return (

    <motion.section

      key="landing"

      initial={{
        opacity: 0,
      }}

      animate={{
        opacity: 1,
      }}

      exit={{
        opacity: 0,
        scale: 0.98,
      }}

      transition={{
        duration: 0.45,
      }}

      className="relative min-h-screen overflow-hidden"
    >


      {/* =================================================
          ANIMATED BACKGROUND
      ================================================= */}

      <div className="pointer-events-none absolute inset-0">


        <motion.div

          animate={{
            x: [0, 80, 0],
            y: [0, -50, 0],
            scale: [1, 1.12, 1],
          }}

          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}

          className="absolute -right-48 -top-48 h-[650px] w-[650px] rounded-full bg-blue-300/30 blur-[130px]"
        />


        <motion.div

          animate={{
            x: [0, -60, 0],
            y: [0, 50, 0],
            scale: [1, 1.1, 1],
          }}

          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}

          className="absolute -bottom-56 -left-56 h-[650px] w-[650px] rounded-full bg-violet-300/25 blur-[130px]"
        />


        <motion.div

          animate={{
            opacity: [0.12, 0.3, 0.12],
            scale: [0.9, 1.1, 0.9],
          }}

          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}

          className="absolute left-1/2 top-1/3 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-cyan-200/20 blur-[120px]"
        />


        <div

          className="absolute inset-0 opacity-[0.035]"

          style={{
            backgroundImage:
              "linear-gradient(#172033 1px, transparent 1px), linear-gradient(90deg, #172033 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}

        />

      </div>


      {/* =================================================
          NAVBAR
      ================================================= */}

      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">


        <motion.div

          initial={{
            opacity: 0,
            x: -20,
          }}

          animate={{
            opacity: 1,
            x: 0,
          }}

          className="flex items-center gap-3"
        >

          <motion.div

            whileHover={{
              rotate: -7,
              scale: 1.05,
            }}

            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#172033] text-white shadow-lg"
          >

            <BookOpen className="h-5 w-5" />

          </motion.div>


          <div>

            <div className="text-sm font-bold">

              Study Buddy
              <span className="text-blue-500">
                {" "}AI
              </span>

            </div>

            <div className="text-[9px] uppercase tracking-[0.25em] text-slate-400">

              Learn smarter

            </div>

          </div>

        </motion.div>


        <motion.div

          initial={{
            opacity: 0,
            x: 20,
          }}

          animate={{
            opacity: 1,
            x: 0,
          }}

          className="hidden items-center gap-2 rounded-full border border-emerald-100 bg-white/80 px-4 py-2 text-xs font-medium text-emerald-600 shadow-sm backdrop-blur sm:flex"
        >

          <motion.span

            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.6, 1, 0.6],
            }}

            transition={{
              duration: 2,
              repeat: Infinity,
            }}

            className="h-2 w-2 rounded-full bg-emerald-500"
          />

          AI-powered learning

        </motion.div>

      </nav>


      {/* =================================================
          HERO
      ================================================= */}

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-90px)] max-w-7xl flex-col items-center px-6 pb-16 pt-12 text-center lg:px-10 lg:pt-20">


        <motion.div

          initial={{
            opacity: 0,
            y: 20,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            duration: 0.6,
          }}

          className="rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-[11px] font-medium text-slate-500 shadow-sm backdrop-blur"
        >

          <Sparkles className="mr-2 inline h-3.5 w-3.5 text-blue-500" />

          Your personal AI study companion

        </motion.div>


        <motion.h1

          initial={{
            opacity: 0,
            y: 30,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            delay: 0.12,
            duration: 0.7,
          }}

          className="mt-7 max-w-5xl text-5xl font-bold leading-[1.02] tracking-[-0.055em] sm:text-6xl lg:text-7xl"
        >

          Stop studying harder.

          <br />

          <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-blue-500 bg-clip-text text-transparent">

            Start studying smarter.

          </span>

        </motion.h1>


        <motion.p

          initial={{
            opacity: 0,
            y: 20,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            delay: 0.25,
            duration: 0.6,
          }}

          className="mt-7 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg"
        >

          Upload your study material and let Study Buddy AI
          turn your PDFs into summaries, quizzes, important
          questions, flashcards, and an intelligent study companion.

        </motion.p>


        {/* =================================================
            MAIN CTA
        ================================================= */}

        <motion.button

          initial={{
            opacity: 0,
            y: 20,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            delay: 0.4,
            duration: 0.6,
          }}

          whileHover={{
            scale: 1.04,
            boxShadow:
              "0 20px 45px rgba(37, 99, 235, 0.25)",
          }}

          whileTap={{
            scale: 0.97,
          }}

          onClick={onStart}

          className="group mt-10 inline-flex items-center gap-3 rounded-2xl bg-[#172033] px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-slate-900/15"
        >

          <Upload className="h-4 w-4" />

          Start Studying

          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />

        </motion.button>


        <motion.p

          initial={{
            opacity: 0,
          }}

          animate={{
            opacity: 1,
          }}

          transition={{
            delay: 0.8,
          }}

          className="mt-4 text-[10px] uppercase tracking-[0.18em] text-slate-300"
        >

          Upload a PDF • Learn • Revise • Master

        </motion.p>


        {/* =================================================
            FLOATING VISUAL
        ================================================= */}

        <div className="relative mt-16 h-52 w-full max-w-4xl sm:mt-20">


          {/* Left card */}

          <FloatingFeature
            icon={<MessageSquare />}
            title="Ask your PDF"
            text="Get answers from your material"
            className="left-0 top-10 hidden sm:block"
            delay={0}
          />


          {/* Right card */}

          <FloatingFeature
            icon={<Target />}
            title="Study smarter"
            text="Focus on what matters"
            className="right-0 top-16 hidden sm:block"
            delay={1}
          />


          {/* Center document */}

          <motion.div

            animate={{
              y: [0, -12, 0],
              rotate: [0, 1.5, 0, -1.5, 0],
            }}

            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}

            className="absolute left-1/2 top-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[28px] border border-blue-100 bg-white shadow-[0_25px_70px_rgba(40,70,130,0.15)]"
          >

            <div className="relative">

              <FileText className="h-14 w-14 text-blue-500" />

              <motion.div

                animate={{
                  scale: [1, 1.35, 1],
                  opacity: [0.5, 1, 0.5],
                }}

                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}

                className="absolute -right-4 -top-4 flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 text-violet-600"
              >

                <Sparkles className="h-4 w-4" />

              </motion.div>

            </div>

          </motion.div>


          {/* Bottom cards */}

          <FloatingFeature
            icon={<Brain />}
            title="AI Quiz"
            text="Test your understanding"
            className="bottom-0 left-[15%] hidden md:block"
            delay={0.5}
          />


          <FloatingFeature
            icon={<FileText />}
            title="Smart Summary"
            text="Clear and focused notes"
            className="bottom-0 right-[15%] hidden md:block"
            delay={1.5}
          />

        </div>


        {/* =================================================
            FEATURES
        ================================================= */}

        <motion.div

          initial={{
            opacity: 0,
            y: 25,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            delay: 0.65,
            duration: 0.7,
          }}

          className="grid w-full max-w-4xl gap-4 sm:grid-cols-3"
        >

          <Feature
            icon={<FileText />}
            title="Smart Summaries"
            text="Turn long PDFs into focused study notes."
          />

          <Feature
            icon={<MessageSquare />}
            title="Ask Anything"
            text="Chat directly with your uploaded material."
          />

          <Feature
            icon={<Sparkles />}
            title="Active Learning"
            text="Generate quizzes, questions and flashcards."
          />

        </motion.div>


        <motion.div

          animate={{
            y: [0, 6, 0],
          }}

          transition={{
            duration: 2.5,
            repeat: Infinity,
          }}

          className="mt-10 text-slate-300"
        >

          <ChevronDown className="h-5 w-5" />

        </motion.div>

      </div>

    </motion.section>
  );
}


// =========================================================
// UPLOAD PAGE
// =========================================================

function UploadPage({
  uploading,
  error,
  fileInputRef,
  onBack,
  onUploadClick,
  onFileChange,
}: {
  uploading: boolean;
  error: string;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onBack: () => void;
  onUploadClick: () => void;
  onFileChange: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => void;
}) {

  return (

    <motion.section

      key="upload"

      initial={{
        opacity: 0,
        x: 30,
      }}

      animate={{
        opacity: 1,
        x: 0,
      }}

      exit={{
        opacity: 0,
        x: -30,
      }}

      transition={{
        duration: 0.45,
      }}

      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-12"
    >


      {/* Background */}

      <div className="pointer-events-none absolute inset-0">

        <motion.div

          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}

          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}

          className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-300/25 blur-[110px]"
        />

        <motion.div

          animate={{
            x: [0, -40, 0],
            y: [0, 30, 0],
          }}

          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}

          className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-violet-300/20 blur-[110px]"
        />

      </div>


      <div className="relative z-10 w-full max-w-2xl">


        {/* Back */}

        <motion.button

          whileHover={{
            x: -3,
          }}

          onClick={onBack}

          className="mb-6 flex items-center gap-2 text-sm text-slate-400 transition hover:text-slate-700"
        >

          ← Back to home

        </motion.button>


        {/* Card */}

        <div className="rounded-[32px] border border-slate-200 bg-white/90 p-4 shadow-[0_30px_90px_rgba(30,50,90,0.14)] backdrop-blur sm:p-6">


          <div className="rounded-[26px] border-2 border-dashed border-slate-200 bg-slate-50/70 px-6 py-16 text-center">


            <motion.div

              animate={
                uploading
                  ? {
                      rotate: 360,
                    }
                  : {
                      y: [0, -8, 0],
                    }
              }

              transition={
                uploading
                  ? {
                      duration: 1.2,
                      repeat: Infinity,
                      ease: "linear",
                    }
                  : {
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }

              className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-blue-600"
            >

              {uploading ? (
                <Zap className="h-8 w-8" />
              ) : (
                <Upload className="h-8 w-8" />
              )}

            </motion.div>


            <h1 className="mt-7 text-2xl font-bold tracking-tight sm:text-3xl">

              {uploading
                ? "Processing your PDF..."
                : "Upload your study material"}

            </h1>


            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-400">

              {uploading
                ? "Extracting text and building your AI knowledge base."
                : "Upload a PDF and Study Buddy will turn it into an interactive learning experience."}

            </p>


            <motion.button

              whileHover={{
                scale: uploading ? 1 : 1.04,
              }}

              whileTap={{
                scale: uploading ? 1 : 0.97,
              }}

              disabled={uploading}

              onClick={onUploadClick}

              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#172033] px-6 py-3.5 text-sm font-semibold text-white shadow-lg disabled:cursor-wait disabled:opacity-60"
            >

              {uploading
                ? "Processing..."
                : "Choose PDF"}

              {!uploading && (
                <ArrowRight className="h-4 w-4" />
              )}

            </motion.button>


            <p className="mt-5 text-[10px] uppercase tracking-[0.18em] text-slate-300">

              PDF files only

            </p>


            <input

              ref={fileInputRef}

              type="file"

              accept="application/pdf,.pdf"

              onChange={onFileChange}

              className="hidden"

            />

          </div>


          {error && (

            <motion.div

              initial={{
                opacity: 0,
                y: -5,
              }}

              animate={{
                opacity: 1,
                y: 0,
              }}

              className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
            >

              {error}

            </motion.div>

          )}


          <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[10px] uppercase tracking-[0.12em] text-slate-300">

            <span>
              ✓ Summary
            </span>

            <span>
              ✓ Quiz
            </span>

            <span>
              ✓ Flashcards
            </span>

            <span>
              ✓ Ask PDF
            </span>

          </div>

        </div>

      </div>

    </motion.section>
  );
}


// =========================================================
// FEATURE CARD
// =========================================================

function Feature({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {

  return (

    <motion.div

      whileHover={{
        y: -6,
      }}

      className="rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-shadow hover:border-blue-100 hover:shadow-xl"
    >

      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">

        {icon}

      </div>

      <h3 className="mt-4 text-sm font-semibold">

        {title}

      </h3>

      <p className="mt-2 text-xs leading-5 text-slate-400">

        {text}

      </p>

    </motion.div>
  );
}


// =========================================================
// FLOATING FEATURE
// =========================================================

function FloatingFeature({
  icon,
  title,
  text,
  className,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  className: string;
  delay: number;
}) {

  return (

    <motion.div

      animate={{
        y: [0, -8, 0],
      }}

      transition={{
        duration: 3.5,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}

      className={`absolute ${className} w-56 rounded-2xl border border-slate-200 bg-white/90 p-4 text-left shadow-[0_15px_45px_rgba(30,50,90,0.10)] backdrop-blur`}
    >

      <div className="flex items-center gap-3">

        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">

          {icon}

        </div>

        <div>

          <p className="text-xs font-semibold">

            {title}

          </p>

          <p className="mt-1 text-[10px] text-slate-400">

            {text}

          </p>

        </div>

      </div>

    </motion.div>
  );
}


export default App;