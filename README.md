# Actually this is my first project iam sorry for the project structure.

# 📚 Study Buddy AI

Study Buddy AI is an AI-powered study assistant that helps students learn directly from their PDF documents.

Instead of reading through a long document and manually creating notes, questions, or revision material, Study Buddy AI lets you upload a PDF and interact with its content using AI.

You can ask questions about the document, generate summaries, create quizzes, generate important questions, create flashcards, and export study material as a PDF.

I built this project to understand how Retrieval-Augmented Generation (RAG), embeddings, vector search, LLMs, document processing, and full-stack development can be combined into a practical AI application.

## 🚀 What is Study Buddy AI?

Study Buddy AI turns a PDF into an interactive knowledge base.

The basic workflow is:

```text
PDF
 │
 ▼
Text Extraction
 │
 ▼
Text Chunking
 │
 ▼
Embeddings
 │
 ▼
FAISS Vector Store
 │
 ▼
Semantic Search
 │
 ▼
Relevant Context
 │
 ▼
AI Response
```

The same document context can also be used to generate summaries, quizzes, important questions, and flashcards.

## ✨ Features

### 📄 PDF Upload

Upload a PDF and use it as the source of your study material.

The application processes the document and prepares it for semantic search.

### 💬 Chat With Your PDF

Ask questions about the uploaded document.

Instead of sending the entire document to the AI for every question, Study Buddy AI searches for the most relevant chunks first and uses those chunks as context.

### 🧠 Retrieval-Augmented Generation

When a user asks a question:

1. The question is converted into an embedding.
2. FAISS searches the vector index.
3. The most relevant document chunks are retrieved.
4. The retrieved chunks are combined into context.
5. The AI generates an answer using that context.

This allows the AI to answer questions using information from the user's document rather than relying only on general knowledge.

### 🔎 Semantic Search

Document chunks and user questions are represented as vectors using embeddings.

The vectors are stored in a FAISS index, allowing the application to find relevant content based on meaning rather than requiring an exact keyword match.

### 📖 Summary Generation

Generate a summary of the uploaded document and export the generated summary as a PDF for later revision.

### 🧠 Quiz Generation

Generate quizzes from uploaded study material to test understanding after reading a document.

### 🎯 Important Questions

Generate important questions from the document to help focus revision on useful topics.

### 🗂️ Flashcards

Generate flashcards from uploaded content for quick revision of concepts and important information.

### 📥 PDF Export

Export generated study material as a PDF.

## 🧠 How the RAG Pipeline Works

```text
                    User
                      │
                      ▼
                Ask a Question
                      │
                      ▼
              Generate Embedding
                      │
                      ▼
                 FAISS Search
                      │
                      ▼
              Top Relevant Chunks
                      │
                      ▼
                Build Context
                      │
                      ▼
                AI Generator
                      │
                      ▼
                   Answer
```

For example, if a PDF contains a chapter about Python functions and the user asks:

```text
What is a lambda function?
```

the system searches the document for the most relevant chunks and provides those chunks to the answer-generation component.

## 🏗️ Project Architecture

The project uses a FastAPI backend and a React frontend.

```text
                    React Frontend
                          │
                          ▼
                    FastAPI Backend
                          │
             ┌────────────┼────────────┐
             ▼            ▼            ▼
          Chat API    Documents API   Study API
             │            │            │
             ▼            ▼            ▼
       Vector Search   PDF Processing  AI Generation
             │            │            │
             └────────────┼────────────┘
                          ▼
                     FAISS Index
                          │
                          ▼
                       AI Model
```

## 🛠️ Tech Stack

### Frontend

- React
- TypeScript
- Vite
- CSS

### Backend

- Python
- FastAPI
- Uvicorn

### AI / NLP

- Groq
- Sentence Transformers
- Transformers
- PyTorch

### Retrieval

- FAISS
- Embeddings
- Semantic similarity search

### Document Processing

- PyMuPDF
- ReportLab

### Data / Machine Learning

- NumPy
- Scikit-learn

### Development

- Git
- GitHub
- VS Code

## 📁 Project Structure

```text
Study-Buddy-AI/
│
├── backend/
│   ├── routes/
│   │   ├── chat.py
│   │   ├── documents.py
│   │   ├── export.py
│   │   └── study.py
│   │
│   ├── services/
│   │   └── document_store.py
│   │
│   ├── __init__.py
│   └── main.py
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── App.tsx
│       ├── App.css
│       ├── StudyWorkspace.tsx
│       ├── index.css
│       └── main.tsx
│
├── answer_generator.py
├── embeddings.py
├── flashcards.py
├── important_questions.py
├── pdf_exporter.py
├── pdf_processor.py
├── quiz_generator.py
├── summarizer.py
├── text_chunk.py
├── vector_store.py
│
├── test_chunker.py
├── test_embedding.py
├── test_embeddings_chunks.py
├── test_faiss.py
├── test_llm.py
├── test_pdf.py
├── test_rag.py
├── test_save.py
├── test_search.py
│
├── requirements.txt
├── .gitignore
└── README.md
```

## 🔌 Backend API

The backend provides separate routes for different parts of the application.

### Chat

`/backend/routes/chat.py`

Handles questions asked about the uploaded document and performs the retrieval-and-generation workflow.

### Documents

`/backend/routes/documents.py`

Handles document upload and processing.

### Study

`/backend/routes/study.py`

Handles generation of:

- Summaries
- Quizzes
- Important questions
- Flashcards

### Export

`/backend/routes/export.py`

Handles exporting generated study material.

## 🧪 Testing

The project includes tests covering different parts of the system, including document processing, embeddings, vector search, PDF handling, and AI functionality.

Examples:

```text
test_chunker.py
test_embedding.py
test_embeddings_chunks.py
test_faiss.py
test_llm.py
test_pdf.py
test_rag.py
test_save.py
test_search.py
```

## 🚀 Running Locally

### 1. Clone the repository

```bash
git clone https://github.com/mrutyunjaya-Dash/Study-Buddy-AI.git
cd Study-Buddy-AI
```

### 2. Create a virtual environment

On Windows:

```powershell
python -m venv .venv
```

Activate it:

```powershell
.venv\Scripts\Activate.ps1
```

### 3. Install Python dependencies

```powershell
pip install -r requirements.txt
```

### 4. Configure environment variables

Create a `.env` file in the project root and add the required API configuration.

For example:

```env
GROQ_API_KEY=your_api_key_here
```

Do not commit your `.env` file to GitHub.

### 5. Start the backend

From the project root:

```powershell
uvicorn backend.main:app --reload
```

The API will normally be available at:

```text
http://127.0.0.1:8000
```

### 6. Start the frontend

Open another terminal:

```powershell
cd frontend
npm install
npm run dev
```

The frontend will normally be available at:

```text
http://localhost:5173
```

## 🔐 Security

API keys and other sensitive configuration should be stored in environment variables.

The repository uses `.gitignore` to prevent local secrets, virtual environments, generated files, and other development artifacts from being committed.

Never commit:

```text
.env
```

or any API key directly into the source code.

## 📚 What I Learned

Building Study Buddy AI helped me understand how different AI components work together inside a real application.

Some of the main things I worked with were:

- PDF text extraction
- Text chunking
- Embeddings
- Semantic search
- FAISS vector databases
- Retrieval-Augmented Generation
- LLM-based question answering
- AI-generated summaries
- Quiz generation
- Flashcard generation
- PDF generation
- FastAPI
- React and TypeScript
- API integration
- Frontend/backend communication
- Debugging AI pipelines
- Structuring an AI application

The project also helped me understand an important concept in AI applications:

> An LLM becomes much more useful when it is connected to the right data and retrieval system.

## 🔮 Future Improvements

Some features I would like to explore in the future include:

- Better document chunking
- Multi-document support
- Conversation history
- Improved source citations
- More accurate answer evaluation
- Better study analytics
- User accounts
- Persistent document storage
- More advanced quiz modes
- Difficulty levels
- Spaced-repetition flashcards
- Better document visualization
- Production deployment

## ⚠️ Disclaimer

Study Buddy AI is a personal AI/ML project created for learning, experimentation, and study assistance.

AI-generated answers, summaries, questions, and flashcards may contain mistakes. Important academic information should always be verified against the original source material.

## 👨‍💻 Author

**Mrutyunjaya Dash**

Built as a personal AI/ML project to explore Retrieval-Augmented Generation, semantic search, document processing, LLMs, and full-stack application development.

If you find the project interesting, feel free to explore the repository and experiment with it.
