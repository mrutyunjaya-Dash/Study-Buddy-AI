from vector_store import save_index, save_chunks
from test_faiss import index, chunks

save_index(
    index,
    "faiss_db/python.index"
)

save_chunks(
    chunks,
    "chunk_store/python.pkl"
)

print("Saved")