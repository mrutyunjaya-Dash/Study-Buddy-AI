from answer_generator import generate_answer

def generate_flashcards(text):

    context = text[:12000]

    question = """
    Create 20 flashcards from this document.

    Format:

    Flashcard 1
    Question:
    ...

    Answer:
    ...

    Flashcard 2
    Question:
    ...

    Answer:
    ...
    """

    return generate_answer(
        context,
        question
    )