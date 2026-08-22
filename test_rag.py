from pdf_processor import extract_text_from_pdf
from test_chunker import chunk_test
from embeddings import get_embeddings
from vector_store import (
    create_faiss_index,
    search_index
)

text = extract_text_from_pdf(
    "uploads/The Ultimate Python Handbook.pdf"
)

chunks = chunk_test(text)

embeddings = get_embeddings(chunks)

index = create_faiss_index(
    embeddings
)

query = "What are Python data types?"

query_embedding = get_embeddings(
    [query]
)[0]

results = search_index(
    index,
    query_embedding,
    k=3
)

for idx in results:
    print("=" * 50)
    print(chunks[idx][:500])