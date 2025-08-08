# 🚀 Deployment Guide

## Vercel Deployment

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/birthday-countdown.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository
   - Vercel will automatically detect it's a Vite project
   - Click "Deploy"

## Netlify Deployment

1. **Push to GitHub** (same as above)

2. **Deploy on Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Sign in with GitHub
   - Click "New site from Git"
   - Choose your repository
   - Set build command: `npm run build`
   - Set publish directory: `dist`
   - Click "Deploy site"

## Environment Variables

No environment variables are required for this project.

## Custom Domain

Both Vercel and Netlify allow you to add custom domains:
- Vercel: Go to Project Settings > Domains
- Netlify: Go to Site Settings > Domain Management

## Performance Tips

- The project is already optimized for production
- Images are automatically optimized by Vercel/Netlify
- CSS and JS are minified automatically
- Consider using a CDN for better global performance

## Troubleshooting

### Build Errors
- Make sure all dependencies are installed: `npm install`
- Check that your photo is named `me.jpg` and placed in `public/`
- Ensure Node.js version is 16 or higher

### Runtime Errors
- Check browser console for JavaScript errors
- Verify all imports are correct
- Ensure the target date is in the correct format

## Monitoring

- Vercel: Built-in analytics and performance monitoring
- Netlify: Built-in analytics and form handling
- Both platforms provide detailed deployment logs
