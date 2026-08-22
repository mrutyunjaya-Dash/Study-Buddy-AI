from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from summarizer import generate_summary
from quiz_generator import generate_quiz
from important_questions import generate_important_questions
from flashcards import generate_flashcards

from backend.services.document_store import (
    load_document,
)


router = APIRouter(
    prefix="/api/study",
    tags=["Study Tools"],
)


class StudyRequest(BaseModel):
    document_id: str


class StudyResponse(BaseModel):
    content: str


def get_document(document_id: str):
    document = load_document(
        document_id
    )

    if not document:
        raise HTTPException(
            status_code=404,
            detail="Document not found.",
        )

    return document


@router.post(
    "/summary",
    response_model=StudyResponse,
)
def create_summary(
    data: StudyRequest,
):
    document = get_document(
        data.document_id
    )

    try:
        summary = generate_summary(
            document["text"]
        )

        return StudyResponse(
            content=summary
        )

    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"{type(exc).__name__}: {exc}",
        ) from exc


@router.post(
    "/quiz",
    response_model=StudyResponse,
)
def create_quiz(
    data: StudyRequest,
):
    document = get_document(
        data.document_id
    )

    try:
        quiz = generate_quiz(
            document["text"]
        )

        return StudyResponse(
            content=quiz
        )

    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail="Failed to generate quiz.",
        ) from exc


@router.post(
    "/questions",
    response_model=StudyResponse,
)
def create_important_questions(
    data: StudyRequest,
):
    document = get_document(
        data.document_id
    )

    try:
        questions = generate_important_questions(
            document["text"]
        )

        return StudyResponse(
            content=questions
        )

    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail="Failed to generate important questions.",
        ) from exc


@router.post(
    "/flashcards",
    response_model=StudyResponse,
)
def create_flashcards(
    data: StudyRequest,
):
    document = get_document(
        data.document_id
    )

    try:
        flashcards = generate_flashcards(
            document["text"]
        )

        return StudyResponse(
            content=flashcards
        )

    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail="Failed to generate flashcards.",
        ) from exc