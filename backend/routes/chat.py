from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from embeddings import get_embeddings
from vector_store import search_index
from answer_generator import generate_answer

from backend.services.document_store import load_document


router = APIRouter(
    prefix="/api/chat",
    tags=["Chat"],
)


class ChatRequest(BaseModel):
    document_id: str
    question: str


class ChatResponse(BaseModel):
    answer: str
    sources: list[int]


@router.post(
    "",
    response_model=ChatResponse,
)
def chat_with_document(
    data: ChatRequest,
):
    document = load_document(
        data.document_id
    )

    if not document:
        raise HTTPException(
            status_code=404,
            detail="Document not found.",
        )

    if not data.question.strip():
        raise HTTPException(
            status_code=400,
            detail="Question cannot be empty.",
        )

    try:
        # -------------------------
        # QUERY EMBEDDING
        # -------------------------

        query_embedding = get_embeddings(
            [data.question]
        )[0]

        # -------------------------
        # FAISS SEARCH
        # -------------------------

        k = min(
            5,
            len(document["chunks"]),
        )

        results = search_index(
            document["index"],
            query_embedding,
            k=k,
        )

        # -------------------------
        # RETRIEVE CHUNKS
        # -------------------------

        retrieved_chunks = [
            document["chunks"][int(idx)]
            for idx in results
            if int(idx) >= 0
        ]

        # -------------------------
        # BUILD CONTEXT
        # -------------------------

        context = "\n\n".join(
            retrieved_chunks
        )

        # -------------------------
        # GENERATE ANSWER
        # -------------------------

        answer = generate_answer(
            context,
            data.question,
        )

        return ChatResponse(
            answer=answer,
            sources=[
                int(idx)
                for idx in results
                if int(idx) >= 0
            ],
        )

    except Exception as exc:
        print(
            f"\nCHAT ERROR: "
            f"{type(exc).__name__}: {exc}\n"
        )

        raise HTTPException(
            status_code=500,
            detail=(
                f"{type(exc).__name__}: {exc}"
            ),
        ) from exc