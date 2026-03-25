# Alexander Voss — Luxury Photographer Portfolio

A modern, animated one-page photographer portfolio built with **React**, **Tailwind CSS**, and **Framer Motion**.

---

## 🚀 How to Run on Your PC

### Prerequisites

Install one of these first:

- **Node.js** (v18+): [https://nodejs.org](https://nodejs.org)
- **Bun** (faster alternative): [https://bun.sh](https://bun.sh)

### Steps

1. **Unzip** the downloaded project folder
2. **Open a terminal** (Command Prompt, PowerShell, or Terminal) and navigate to the project folder:
   ```bash
   cd path/to/your-project-folder
   ```
3. **Install dependencies:**
   ```bash
   # Using npm:
   npm install

   # OR using Bun:
   bun install
   ```
4. **Start the development server:**
   ```bash
   # Using npm:
   npm run dev

   # OR using Bun:
   bun run dev
   ```
5. **Open your browser** and go to: [http://localhost:8080](http://localhost:8080)

### Build for Production

To create an optimized version for hosting:

```bash
npm run build
```

The output will be in the `dist/` folder — upload that folder to any web host (Netlify, Vercel, shared hosting, etc.).

---

## 🖼️ How to Replace Images

All images are located in the `src/assets/` folder:

```
src/assets/
├── hero-photographer.jpg      ← Hero background image
└── gallery/
    ├── wedding-1.jpg
    ├── wedding-2.jpg
    ├── wedding-3.jpg
    ├── event-1.jpg
    ├── event-2.jpg
    ├── portrait-1.jpg
    ├── portrait-2.jpg
    ├── travel-1.jpg
    ├── travel-2.jpg
    ├── commercial-1.jpg
    └── commercial-2.jpg
```

### To replace an image:

1. **Name your new image the same** as the one you want to replace (e.g., `wedding-1.jpg`)
2. **Copy it** into the correct folder (`src/assets/` or `src/assets/gallery/`)
3. The website will automatically update

### To add a NEW gallery image:

1. Place your image in `src/assets/gallery/` (e.g., `wedding-4.jpg`)
2. Open `src/components/GallerySection.tsx`
3. Add an import at the top:
   ```tsx
   import wedding4 from "@/assets/gallery/wedding-4.jpg";
   ```
4. Add an entry to the `images` array:
   ```tsx
   const images: GalleryImage[] = [
     // ... existing images ...
     { src: wedding4, category: "wedding", title: "Your Photo Title" },
   ];
   ```

### Image Tips

- Use **JPG** format for photos (smaller file size)
- Recommended sizes: **1200–1920px wide** for best quality
- Hero image works best at **1920×1280px** or similar landscape ratio
- Gallery images can be any aspect ratio (the masonry layout adapts)

---

## ✏️ How to Customize Text

### Photographer Name & Bio

Open `src/components/HeroSection.tsx`:

```tsx
// Change the name (around line 60):
Alexander
<br />
<span className="...">Voss</span>

// Change the bio text (around line 71):
Crafting timeless visual narratives through the lens...

// Change the stats (around line 9):
const stats = [
  { icon: Camera, value: "350+", label: "Projects" },
  { icon: Award, value: "12+", label: "Years Experience" },
  { icon: Users, value: "200+", label: "Clients Served" },
];
```

### Contact Information

Open `src/components/ContactSection.tsx` and update:

- Phone number
- Email address
- Social media links (Instagram, Facebook, LinkedIn, Twitter)

### Gallery Photo Titles

Open `src/components/GallerySection.tsx` and edit the `title` field in the `images` array:

```tsx
{ src: wedding1, category: "wedding", title: "Your Custom Title" },
```

### Page Title & SEO

Open `index.html` and update:

```html
<title>Your Name — Photographer</title>
<meta name="description" content="Your description here" />
```

---

## 🎨 How to Customize Animations

All animations use **Framer Motion**. The animation style is slow, smooth, and luxurious.

### Global Animation Settings

In each component file, you'll find these constants:

```tsx
const ease = [0.25, 0.1, 0.25, 1]; // Smooth cubic-bezier easing
const smooth = { duration: 1, ease };  // 1 second transition
```

### Adjust Animation Speed

Change `duration` values (in seconds):

| Feel        | Duration |
|-------------|----------|
| Faster      | `0.4–0.6s` |
| Default     | `0.8–1.2s` |
| Slower      | `1.5–2.0s` |

### Adjust Animation Movement

Change `y` values in `initial` prop to control how far elements slide up:

```tsx
// Subtle movement:
initial={{ opacity: 0, y: 10 }}

// Medium movement (default):
initial={{ opacity: 0, y: 20 }}

// More dramatic:
initial={{ opacity: 0, y: 40 }}
```

### Gallery Hover Effect

In `src/index.css`, the hover zoom is controlled by:

```css
.gallery-item:hover img {
  transform: scale(1.03); /* Change to 1.05 for more zoom */
}
```

### Colors

All colors are defined in `src/index.css` under `:root`. Key colors:

```css
--background: 0 0% 4%;        /* Dark background */
--foreground: 40 10% 92%;     /* Light text */
--primary: 38 60% 55%;        /* Gold accent */
--gold-light: 38 50% 70%;     /* Light gold */
--gold-dark: 38 70% 40%;      /* Dark gold */
```

Colors use **HSL format**: `hue saturation% lightness%`

### Fonts

Fonts are defined in `src/index.css`:

```css
--font-display: 'Cormorant Garamond', serif;  /* Headings */
--font-body: 'Montserrat', sans-serif;         /* Body text */
```

To change fonts, update the Google Fonts import at the top of `src/index.css` and these variables.

---

## 📁 Project Structure

```
src/
├── assets/              ← All images
├── components/
│   ├── HeroSection.tsx      ← Hero banner
│   ├── GallerySection.tsx   ← Photo gallery + lightbox
│   ├── ContactSection.tsx   ← Contact info + socials
│   └── ui/                  ← Reusable UI components
├── pages/
│   └── Index.tsx            ← Main page layout
├── index.css                ← Colors, fonts, global styles
└── App.tsx                  ← App routing
```

---

## 🌐 Deployment Options

After running `npm run build`, upload the `dist/` folder to:

- **Netlify**: Drag & drop the `dist` folder at [netlify.com/drop](https://app.netlify.com/drop)
- **Vercel**: Connect your GitHub repo at [vercel.com](https://vercel.com)
- **GitHub Pages**: Push to a repo and enable Pages
- **Any web host**: Upload the `dist` folder contents via FTP

---

## ❓ Need Help?

- React docs: [https://react.dev](https://react.dev)
- Tailwind CSS: [https://tailwindcss.com](https://tailwindcss.com)
- Framer Motion: [https://www.framer.com/motion](https://www.framer.com/motion)
"# portfolio" 
