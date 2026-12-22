# Live AI Camera Station

**Audience:** Grades 7–8  
**Type:** Browser-based computer vision demonstration  
**Difficulty:** Beginner / intermediate  
**Estimated setup:** 5–10 minutes after prerequisites are installed

## User journey
Camera permission → live video → COCO-SSD prediction → object label + confidence → bounding-box overlay.

## Folder contents
- `index.html` — page structure and TensorFlow.js / COCO-SSD library imports.
- `style.css` — responsive interface styling.
- `app.js` — camera access, model loading, inference loop, bounding boxes and results.
- `START_WINDOWS.bat` — starts a local Python web server and opens the browser.
- `START_MAC_LINUX.sh` — starts a local server on macOS/Linux.
- `README_FIRST.txt` — installation and troubleshooting.
- `TEACHER_GUIDE.md` — lesson plan, vocabulary and student challenge.

## Architecture
Webcam → HTML video element → TensorFlow.js → COCO-SSD → predictions → UI + canvas overlay.

## Privacy
The app requests camera permission and processes frames locally in the browser. It does not contain code to record, save or upload camera frames. The TensorFlow.js and model libraries are downloaded from public CDNs.

## Limitations
- Recognition is limited to categories supported by COCO-SSD.
- Performance depends on the browser, webcam, lighting and computer.
- Confidence is a model score and should not be presented as a guarantee.
- Internet access is needed to load the external libraries/model.
