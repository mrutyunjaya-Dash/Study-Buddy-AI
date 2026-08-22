from answer_generator import generate_answer

context = """
Python has 5 data types:
Integer
Float
String
Boolean
None
"""

question = "What are Python data types?"

answer = generate_answer(
    context,
    question
)

print(answer)