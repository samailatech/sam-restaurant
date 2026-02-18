# Live Preview Deployment Checklist

## Vercel
1. Push this project to GitHub, GitLab, or Bitbucket.
2. Go to Vercel Dashboard, click `Add New...` -> `Project`.
3. Import the repository and select the `sam-restaurant` project.
4. Verify build settings:
- Framework Preset: `Next.js`
- Build Command: `npm run build`
- Install Command: `npm install`
5. Click `Deploy`.
6. After deployment, open the production URL and verify all sections load.
7. Copy that public URL into ThemeForest `Live Preview URL`.

## Netlify
1. Push this project to a Git repository.
2. Go to Netlify, click `Add new site` -> `Import an existing project`.
3. Connect the repository and set:
- Build command: `npm run build`
- Publish directory: `.next`
4. Confirm `netlify.toml` is present and keep the Next.js plugin enabled.
5. Click `Deploy site`.
6. Open the deployed URL and verify the homepage and booking panel interactions.
7. Copy that public URL into ThemeForest `Live Preview URL`.

## Final Pre-Submission Checks
1. Confirm preview images are final in `themeforest/images/`.
2. Confirm item ZIP is final: `/home/samaila/Desktop/projects/sam-restaurant-themeforest.zip`.
3. Confirm preview ZIP is final: `sam-restaurant/themeforest/theme-preview.zip`.
4. Paste `themeforest/ITEM_DESCRIPTION.md` text into the ThemeForest description field.
5. Paste tags from `themeforest/TAGS.txt` into the tags field.
