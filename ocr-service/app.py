# from flask import Flask, request, jsonify
# import easyocr
# from PIL import Image
# import io

# app = Flask(__name__)

# # Initialize EasyOCR once (supports handwritten text)
# reader = easyocr.Reader(['en'])

# @app.route('/extract-text', methods=['POST'])
# def extract_text():
#     if 'image' not in request.files:
#         return jsonify({'error': 'No image uploaded'}), 400

#     image = request.files['image']
#     image_bytes = image.read()
#     img = Image.open(io.BytesIO(image_bytes))

#     # OCR extraction
#     result = reader.readtext(image_bytes, detail=0)
#     text_output = " ".join(result) if result else "No text detected"

#     return jsonify({'text': text_output})

# if __name__ == '__main__':
#     app.run(port=5001)


from flask import Flask, request, jsonify
from flask_cors import CORS
import easyocr
from PIL import Image
import io

app = Flask(__name__)
CORS(app)  # allow cross-origin requests from React

# Initialize EasyOCR once
reader = easyocr.Reader(['en'])

@app.route('/extract-text', methods=['POST'])
def extract_text():
    if 'image' not in request.files:
        return jsonify({'error': 'No image uploaded'}), 400

    image = request.files['image']
    image_bytes = image.read()
    img = Image.open(io.BytesIO(image_bytes))

    # OCR extraction
    result = reader.readtext(image_bytes, detail=0)
    text_output = " ".join(result) if result else "No text detected"

    return jsonify({'text': text_output})

if __name__ == '__main__':
    app.run(port=5001)
