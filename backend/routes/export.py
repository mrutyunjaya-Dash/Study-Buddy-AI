import os
import tempfile

from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse
from pydantic import BaseModel

from pdf_exporter import create_pdf

from backend.services.document_store import (
    document_exists,
)


router = APIRouter(
    prefix="/api/study",
    tags=["Study Tools"],
)


class ExportRequest(BaseModel):
    document_id: str
    content: str
    filename: str = "study-notes.pdf"


@router.post("/export")
def export_study_material(
    data: ExportRequest,
):
    if not document_exists(
        data.document_id
    ):
        raise HTTPException(
            status_code=404,
            detail="Document not found.",
        )

    if not data.content.strip():
        raise HTTPException(
            status_code=400,
            detail="Content cannot be empty.",
        )

    filename = os.path.basename(
        data.filename
    )

    if not filename.lower().endswith(".pdf"):
        filename += ".pdf"

    temp_dir = tempfile.mkdtemp(
        prefix="study_buddy_"
    )

    pdf_path = os.path.join(
        temp_dir,
        filename,
    )

    try:
        create_pdf(
            data.content,
            pdf_path,
        )

        return FileResponse(
            path=pdf_path,
            media_type="application/pdf",
            filename=filename,
        )

    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail="Failed to generate PDF.",
        ) from exc