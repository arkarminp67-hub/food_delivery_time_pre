# FoodTime — ICT336 Food Delivery Time Predictor

A user-friendly website for the ICT336 Food Delivery Time Prediction project.

## What is included

- `index.html` — website structure
- `style.css` — responsive UI
- `app.js` — prediction logic using the trained Linear Regression model

## Model

The JavaScript predictor reproduces the project's Linear Regression pipeline:

- 80/20 train-test split
- `random_state=42`
- Median imputation for numerical values
- Most-frequent imputation for categorical values
- StandardScaler for numerical features
- One-hot encoding for categorical features
- Linear Regression

The current project results are:

- Test MAE: 6.06 minutes
- Test R²: 0.821
- Best model so far: Linear Regression

## Run locally

Just open `index.html` in a browser.

For a better local server, from this folder run:

```bash
python -m http.server 8000
```

Then open:

http://localhost:8000

## GitHub Pages

1. Create a new GitHub repository.
2. Upload `index.html`, `style.css`, and `app.js`.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`.
6. Save.
7. GitHub will provide the public Pages URL.

## Important

The website does not collect or store user inputs. The prediction is an estimate and is not a guaranteed delivery time. The project report also notes that prediction error is higher for High traffic conditions.
