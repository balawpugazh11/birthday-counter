# 🎉 Birthday Countdown Website

A beautiful, responsive birthday countdown website built with Vite, React, and Tailwind CSS. Features a live countdown timer that transforms into a full-screen birthday celebration when the countdown reaches zero.

## ✨ Features

- **Live Countdown Timer**: Real-time countdown to August 9, 2025
- **Responsive Design**: Optimized for both mobile and desktop
- **Smooth Animations**: Powered by Framer Motion
- **Birthday Celebration**: Full-screen celebration with confetti and balloons
- **Mobile-Friendly**: Touch-optimized interactions
- **Beautiful UI**: Gradient backgrounds and modern design

## 🚀 Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Add Your Photo**
   - Place your photo as `me.jpg` in the `public/` directory
   - The image will be displayed during the birthday celebration

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   ```

## 📱 Mobile Optimization

- Responsive countdown cards
- Touch-friendly interactions
- Optimized animations for mobile devices
- Portrait and landscape support

## 🎨 Customization

### Changing the Birthday Date
Edit the `targetDate` in `src/App.jsx`:
```javascript
const targetDate = new Date('2025-08-09T00:00:00')
```

### Customizing Colors
Modify the gradient classes in `src/index.css`:
```css
@apply bg-gradient-to-br from-purple-900 via-pink-900 to-red-900
```

### Adding More Animations
The project uses Framer Motion for animations. You can add more animations by modifying the `variants` objects in the components.

## 🚀 Deployment

### Vercel
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Netlify
1. Push your code to GitHub
2. Connect your repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`

## 📁 Project Structure

```
birthday-countdown/
├── public/
│   └── me.jpg (your photo)
├── src/
│   ├── components/
│   │   ├── CountdownTimer.jsx
│   │   ├── BirthdayWish.jsx
│   │   └── ConfettiEffect.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🛠️ Technologies Used

- **Vite**: Fast build tool
- **React**: UI framework
- **Tailwind CSS**: Styling
- **Framer Motion**: Animations
- **React Confetti**: Confetti effects

## 🎯 Features Breakdown

### CountdownTimer Component
- Live countdown with days, hours, minutes, seconds
- Responsive grid layout
- Smooth entrance animations
- Glassmorphism design

### BirthdayWish Component
- Full-screen celebration scene
- Animated photo display
- Floating balloons
- Gradient text effects
- Staggered animations

### ConfettiEffect Component
- Dynamic confetti generation
- Random colors and sizes
- Smooth falling animations
- Performance optimized

## 📱 Mobile Features

- Touch-optimized buttons
- Responsive typography
- Mobile-first design
- Smooth scrolling
- Optimized animations

## 🎨 Design Features

- Gradient backgrounds
- Glassmorphism effects
- Smooth transitions
- Colorful animations
- Modern typography

## 🔧 Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📝 License

MIT License - feel free to use this project for your own birthday countdown!

---

**Happy Birthday! 🎉🎂🎈**
