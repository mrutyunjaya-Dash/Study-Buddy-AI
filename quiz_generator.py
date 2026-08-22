from answer_generator import generate_answer

def generate_quiz(text):

    context = text[:12000]

    question = """
    Create 10 multiple-choice questions (MCQs)
    from this document.

    Format:

    Q1.
    A.
    B.
    C.
    D.

    Correct Answer:
    """
    
    return generate_answer(
        context,
        question
    )