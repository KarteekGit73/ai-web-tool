from flask import Blueprint, request, jsonify
from services.openai_service import get_ai_response

chat_bp = Blueprint("chat", __name__)

@chat_bp.route("/ask", methods=["POST"])
def ask_question():
    data = request.get_json()
    user_message = data.get("message")

    if not user_message:
        return jsonify({"error": "Message is required"}), 400

    ai_reply = get_ai_response(user_message)

    return jsonify({"response": ai_reply})