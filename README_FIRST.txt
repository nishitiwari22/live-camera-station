LIVE AI CAMERA STATION — START HERE
===================================

WHAT THIS PROJECT DOES
- Opens a live camera feed in a browser.
- Uses the pre-trained COCO-SSD object detection model.
- Displays object labels, bounding boxes and confidence scores.
- Shows multiple detected objects in the results panel.

REQUIREMENTS
1. A laptop/desktop with a webcam.
2. Google Chrome or Microsoft Edge (recommended).
3. Python 3 installed.
4. Internet connection for the first load/model download (and for the CDN libraries).

HOW TO RUN ON WINDOWS
1. Extract the ZIP folder completely.
2. Open the extracted folder.
3. Double-click START_WINDOWS.bat.
4. Your browser should open http://localhost:8000.
   If it does not, open Chrome/Edge and type: http://localhost:8000
5. Click "Start camera & AI".
6. Allow camera access in the browser permission prompt.
7. Hold a familiar object in view: bottle, cup, book, chair, laptop, phone, person, etc.
8. Wait a moment for the label and confidence score.
9. Close the server window when finished.

IMPORTANT
- Do not open index.html by double-clicking it. Use the START file so the page runs on localhost.
- Keep the black command window open while using the project.
- The first model load may take a little time.
- The app does not upload or save camera frames. Detection runs in the browser.
- The model recognises categories from the COCO dataset, not every object or brand.
- It may label a similar-looking object incorrectly. Confidence is a model score, not a guarantee.
- If the laptop has no webcam, connect a USB webcam.

TROUBLESHOOTING
Camera blocked:
- Click the camera/lock icon beside the browser address bar.
- Set Camera to Allow, then reload and start again.
- Check Windows Settings > Privacy & security > Camera and allow desktop apps.
- Close other apps that may be using the webcam.

AI model does not load:
- Check internet connection.
- Reload the page and wait 30–60 seconds.
- Try Chrome or Edge.
- If your school network blocks jsDelivr, try another network/hotspot.

Page does not open:
- Make sure the command window is still open.
- If port 8000 is already in use, change 8000 to 8001 in START_WINDOWS.bat and visit http://localhost:8001.

CLASSROOM DEMONSTRATION
Try these objects:
- Bottle, cup, book, chair, laptop, keyboard, mouse, backpack, sports ball, banana, apple.
Some items may not be in the model's supported categories.

STUDENT CHALLENGE
1. Test the same object at different distances.
2. Change the lighting and compare the confidence score.
3. Place two supported objects in the frame.
4. Partially hide an object and observe what changes.
5. Explain the difference between object detection and image classification.

TECHNICAL DETAILS
Frontend: HTML, CSS, JavaScript
AI runtime: TensorFlow.js
Pre-trained model: COCO-SSD (Lite MobileNet V2)
No API key and no Python packages required. Python is used only as a local web server.
