import json
import os
from typing import Any

from vector_store import (
    load_chunks,
    load_index,
    save_chunks,
    save_index,
)


BASE_DIR = os.path.dirname(
    os.path.dirname(
        os.path.dirname(
            os.path.abspath(__file__)
        )
    )
)


CHUNK_DIR = os.path.join(
    BASE_DIR,
    "chunk_store",
)


FAISS_DIR = os.path.join(
    BASE_DIR,
    "faiss_db",
)


DOCUMENT_DIR = os.path.join(
    BASE_DIR,
    "uploads",
)


METADATA_FILE = os.path.join(
    BASE_DIR,
    "document_store.json",
)


os.makedirs(
    CHUNK_DIR,
    exist_ok=True,
)

os.makedirs(
    FAISS_DIR,
    exist_ok=True,
)

os.makedirs(
    DOCUMENT_DIR,
    exist_ok=True,
)


def _load_metadata() -> dict[str, Any]:

    if not os.path.exists(
        METADATA_FILE
    ):
        return {}

    try:

        with open(
            METADATA_FILE,
            "r",
            encoding="utf-8",
        ) as file:

            return json.load(file)

    except (
        json.JSONDecodeError,
        OSError,
    ):

        return {}


def _save_metadata(
    metadata: dict[str, Any],
) -> None:

    temp_file = (
        f"{METADATA_FILE}.tmp"
    )

    with open(
        temp_file,
        "w",
        encoding="utf-8",
    ) as file:

        json.dump(
            metadata,
            file,
            indent=2,
        )

    os.replace(
        temp_file,
        METADATA_FILE,
    )


def save_document(
    document_id: str,
    filename: str,
    pdf_path: str,
    text: str,
    chunks: list[str],
    index,
) -> None:

    chunk_path = os.path.join(
        CHUNK_DIR,
        f"{document_id}.pkl",
    )

    index_path = os.path.join(
        FAISS_DIR,
        f"{document_id}.index",
    )


    # Save chunks

    save_chunks(
        chunks,
        chunk_path,
    )


    # Save FAISS index

    save_index(
        index,
        index_path,
    )


    # Load existing metadata

    metadata = _load_metadata()


    # Save document metadata

    metadata[document_id] = {
        "document_id": document_id,
        "filename": filename,
        "pdf_path": pdf_path,
        "chunk_path": chunk_path,
        "index_path": index_path,

        # Store extracted text
        # for summary, quiz,
        # questions and flashcards.

        "text": text,

        "characters": len(text),
        "chunks": len(chunks),
    }


    _save_metadata(
        metadata
    )


def load_document(
    document_id: str,
) -> dict[str, Any] | None:

    metadata = _load_metadata()


    document = metadata.get(
        document_id
    )


    if not document:
        return None


    required_paths = [
        document["pdf_path"],
        document["chunk_path"],
        document["index_path"],
    ]


    if not all(
        os.path.exists(path)
        for path in required_paths
    ):
        return None


    chunks = load_chunks(
        document["chunk_path"]
    )


    index = load_index(
        document["index_path"]
    )


    return {
        **document,
        "chunks": chunks,
        "index": index,
    }


def document_exists(
    document_id: str,
) -> bool:

    return (
        load_document(
            document_id
        )
        is not None
    )