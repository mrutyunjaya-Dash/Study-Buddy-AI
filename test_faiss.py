from pdf_processor import extract_text_from_pdf
from test_chunker import chunk_test
from sentence_transformers import SentenceTransformer
import faiss
import numpy as np

# Load model
model = SentenceTransformer(
    "sentence-transformers/all-MiniLM-L6-v2"
)

# Extract text
text = extract_text_from_pdf(
    "uploads/The Ultimate Python Handbook.pdf"
)

# Create chunks
chunks = chunk_test(text)

# Create embeddings
embeddings = model.encode(chunks)

# Convert to numpy float32
embeddings = np.array(embeddings).astype("float32")

# Create FAISS index
dimension = embeddings.shape[1]

index = faiss.IndexFlatL2(dimension)

# Add embeddings
index.add(embeddings)

print("Chunks:", len(chunks))
print("Vectors in FAISS:", index.ntotal)