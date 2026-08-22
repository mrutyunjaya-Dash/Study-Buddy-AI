import os
from uuid import uuid4

from fastapi import APIRouter, File, HTTPException, UploadFile

from embeddings import get_embeddings
from pdf_processor import extract_text_from_pdf
from test_chunker import chunk_test
from vector_store import create_faiss_index

from backend.services.document_store import (
    save_document,
)


router = APIRouter(
    prefix="/api/documents",
    tags=["Documents"],
)


UPLOAD_DIR = "uploads"

os.makedirs(
    UPLOAD_DIR,
    exist_ok=True,
)


@router.post("/upload")
async def upload_document(
    file: UploadFile = File(...),
):
    if not file.filename:
        raise HTTPException(
            status_code=400,
            detail="Filename is required.",
        )

    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are supported.",
        )

    document_id = str(uuid4())

    filename = os.path.basename(
        file.filename
    )

    pdf_path = os.path.join(
        UPLOAD_DIR,
        f"{document_id}_{filename}",
    )

    try:
        contents = await file.read()

        if not contents:
            raise HTTPException(
                status_code=400,
                detail="Uploaded PDF is empty.",
            )

        with open(
            pdf_path,
            "wb",
        ) as output_file:
            output_file.write(contents)

        text = extract_text_from_pdf(
            pdf_path
        )

        if not text.strip():
            raise HTTPException(
                status_code=400,
                detail=(
                    "Could not extract text "
                    "from the PDF."
                ),
            )

        chunks = chunk_test(text)

        if not chunks:
            raise HTTPException(
                status_code=400,
                detail=(
                    "Could not create "
                    "document chunks."
                ),
            )

        embeddings = get_embeddings(
            chunks
        )

        index = create_faiss_index(
            embeddings
        )

        save_document(
            document_id=document_id,
            filename=filename,
            pdf_path=pdf_path,
            text=text,
            chunks=chunks,
            index=index,
        )

        return {
            "document_id": document_id,
            "filename": filename,
            "chunks": len(chunks),
            "embeddings": len(embeddings),
            "characters": len(text),
            "message": (
                "PDF processed successfully."
            ),
        }

    except HTTPException:
        if os.path.exists(pdf_path):
            os.remove(pdf_path)

        raise

    except Exception as exc:
        if os.path.exists(pdf_path):
            os.remove(pdf_path)

        raise HTTPException(
            status_code=500,
            detail="Failed to process PDF.",
        ) from exc