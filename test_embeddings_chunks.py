from pdf_processor import extract_text_from_pdf
from test_chunker import chunk_test
from sentence_transformers import SentenceTransformer

# Load model
model = SentenceTransformer(
    "sentence-transformers/all-MiniLM-L6-v2"
)

# Extract PDF text
text = extract_text_from_pdf(
    "uploads/The Ultimate Python Handbook.pdf"
)

# Create chunks
chunks = chunk_test(text)

# Create embeddings
embeddings = model.encode(chunks)

print("Total Chunks:", len(chunks))
print("Total Embeddings:", len(embeddings))
print("Embedding Shape:", len(embeddings[0]))