from answer_generator import generate_answer

def generate_summary(text):

    context = text[:12000]

    question = """
    Summarize this document in clear bullet points.
    Include important concepts and key takeaways.
    """

    return generate_answer(
        context,
        question
    )