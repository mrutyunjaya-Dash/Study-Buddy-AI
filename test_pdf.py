from pdf_exporter import create_pdf

content = """
Python Notes

1. Data Types
2. Loops
3. Functions
"""

create_pdf(
    content,
    "notes.pdf"
)

print("PDF Created")