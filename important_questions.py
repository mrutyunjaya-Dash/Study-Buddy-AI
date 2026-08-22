from answer_generator import generate_answer

def generate_important_questions(text):

    context = text[:12000]

    question = """
    Based on this document, generate the 15 most important
    exam questions.

    Mix:
    - Short questions
    - Long questions
    - Theory questions

    Format clearly.
    """

    return generate_answer(
        context,
        question
    )