# Teacher Guide — Live AI Camera Station

## Learning objectives (Grades 7–8)
Students will be able to:
- Explain that a camera supplies image frames to an AI model.
- Describe object detection as locating and naming objects in an image.
- Interpret a confidence score as a model prediction score, not certainty.
- Identify real-world factors that affect model performance.

## Demonstration flow (10–15 minutes)
1. Ask students to predict what the camera will recognise.
2. Start the camera and show one object.
3. Point out the label, bounding box and confidence percentage.
4. Move the object farther away and closer.
5. Change the angle and lighting.
6. Show two objects together.
7. Discuss why the model may fail on unusual objects or unsupported categories.

## Key vocabulary
- **Computer vision:** AI methods that interpret images and video.
- **Object detection:** Finding objects and locating them in an image.
- **Label/class:** The category predicted by the model.
- **Bounding box:** A rectangle showing the predicted object's location.
- **Confidence score:** A numerical score associated with a prediction.

## Suggested student worksheet
Record the results for at least five tests.

| Test | Object / condition | Predicted label | Confidence | Correct? |
|---|---|---|---|---|
| 1 | Object close to camera | | | |
| 2 | Object farther away | | | |
| 3 | Object at an angle | | | |
| 4 | Dim lighting | | | |
| 5 | Two objects together | | | |

## Extension activities
- Add a counter for how many times each category is detected.
- Add a snapshot button (with consent) and discuss privacy.
- Compare predictions at different confidence thresholds.
- Build a cardboard camera stand and a marked object display zone.
- Research how a custom model could be trained for school-specific objects.

## Important teaching note
This project uses a pre-trained model. Students are using an existing AI model, not training one from scratch. COCO-SSD recognises a limited set of common categories. It may not recognise specific school supplies, local objects, brands or unusual items.
