from pdf_processor import extract_text_from_pdf
from test_chunker import chunk_test

text = extract_text_from_pdf(
    "uploads/The Ultimate Python Handbook.pdf"
)

chunks  = chunk_test(text)

print("Total Chunks:", len(chunks))
print()
print(chunks[0][:500])