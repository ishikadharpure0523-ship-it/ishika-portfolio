# Ishika Dharpure: Portfolio with FAQ Chatbot

A static website built with HTML, CSS, and vanilla JavaScript. No build step, API, or database is required.

## How to Run

1. **Run:** Open `index.html` in a browser.
2. **Photo:** Replace `assets/profile.jpg` with your portrait (3:4 aspect ratio).
3. **Screenshots:** Add the image to `assets/projects/`, then replace the text inside that card's `<div class="preview">` with:

   ```html
   <img src="assets/projects/eventra.png" alt="Eventra home page">
   ```

   Remove the `aria-hidden` attribute from the element.

4. **Content and skills:** Edit `index.html`.
5. **New chatbot answers:** Add `{k:["keyword"],p:3,a:"Answer"}` to `KB` in `script.js`. Higher `p` values take priority.
6. **Test the chatbot:** Try each suggested question, an empty message, and an unrelated question.

## GitHub Setup

Create a repository, then run these commands in your project folder:

```bash
git init
git add .
git commit -m "Portfolio"
git branch -M main
git remote add origin <url>
git push -u origin main
```

Replace `<url>` with your GitHub repository URL.

## Free Hosting

- **GitHub Pages:** Go to **Settings → Pages**, select deployment from the `main` branch and the root folder.
- **Netlify:** Drag your website folder into Netlify Drop.

## Future AI Upgrade

Update `getReply()` to call your own serverless function, which securely holds the API key. **Never put an API key in your HTML, CSS, or JavaScript files.**

## Certificates

Certificates are stored in `assets/certificates/`. They will become publicly accessible when the website is deployed.