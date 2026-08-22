from pdf_processor import extract_text_from_pdf
from test_chunker import chunk_test
from sentence_transformers import SentenceTransformer
import faiss
import numpy as np

# Load model
model = SentenceTransformer(
    "sentence-transformers/all-MiniLM-L6-v2"
)

# Extract and chunk
text = extract_text_from_pdf(
    "uploads/The Ultimate Python Handbook.pdf"
)

chunks = chunk_test(text)

# Create embeddings
embeddings = model.encode(chunks)

embeddings = np.array(embeddings).astype("float32")

# Create FAISS index
index = faiss.IndexFlatL2(embeddings.shape[1])

index.add(embeddings)

# User question
query = "What are Python data types?"

# Convert question to embedding
query_embedding = model.encode([query])

query_embedding = np.array(query_embedding).astype("float32")

# Search top 1 result
distances, indices = index.search(query_embedding, k=3)

print("Top 3 Matches:\n")

for i in indices[0]:
    print("=" * 50)
    print(chunks[i][:500])
    print()
