from flask import Flask, render_template, jsonify, request
from data import QUESTIONS, calculate_result

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/questions', methods=['GET'])
def get_questions():
    # Return questions without the traits weight to prevent cheating (optional)
    safe_questions = []
    for q in QUESTIONS:
        safe_q = {
            "id": q["id"],
            "title": q["title"],
            "options": [{"id": o["id"], "image_url": o["image_url"], "label": o["label"]} for o in q["options"]]
        }
        safe_questions.append(safe_q)
    return jsonify({"questions": safe_questions})

@app.route('/api/result', methods=['POST'])
def get_result():
    data = request.json
    answers = data.get('answers', [])
    
    if not answers:
        return jsonify({"error": "No answers provided"}), 400
        
    result = calculate_result(answers)
    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
