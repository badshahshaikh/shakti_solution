# Adding Background Image to Hero Section

## Quick Setup Guide

Your Hero section is now ready for a background image! Follow these steps to add your custom image:

---

## Method 1: Add a Background Image (Recommended)

### Step 1: Prepare Your Image
- **Recommended Size**: 1920px × 1080px or larger
- **Format**: JPG, PNG, or WEBP
- **File Size**: Optimize to under 500KB for best performance
- **Content**: Choose an image that represents your business (office, team, technology, etc.)

### Step 2: Add Image to Project
1. Place your image file in the `public` folder
2. Name it something simple like `hero-background.jpg`

### Step 3: Update Hero Component
Open `components/Hero.tsx` and find line 20-26:

**Replace this:**
```tsx
<div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500">
  {/* Placeholder for background image - Add your image here */}
  {/* <Image 
    src="/hero-background.jpg" 
    alt="Saktis Solutions Background" 
    fill
    className="object-cover"
    priority
  /> */}
</div>
```

**With this:**
```tsx
<div className="absolute inset-0">
  <Image 
    src="/hero-background.jpg" 
    alt="Saktis Solutions Background" 
    fill
    className="object-cover"
    priority
  />
</div>
```

---

## Method 2: Use a Gradient Background (Current Setup)

The Hero section currently uses a beautiful blue gradient background. This works great if you don't have a background image yet!

**No changes needed** - it looks professional as-is.

---

## Method 3: Combination (Image + Gradient Overlay)

For a more sophisticated look, you can combine both:

```tsx
<div className="absolute inset-0">
  <Image 
    src="/hero-background.jpg" 
    alt="Saktis Solutions Background" 
    fill
    className="object-cover"
    priority
  />
  {/* Add gradient overlay on top of image */}
  <div className="absolute inset-0 bg-gradient-to-br from-blue-900/50 to-blue-600/30"></div>
</div>
```

---

## Adding Your Logo

### Step 1: Add Logo File
Place your logo in the `public` folder (e.g., `logo.png` or `logo.svg`)

### Step 2: Update Hero Component
Find line 42-51 in `components/Hero.tsx`:

**Replace this:**
```tsx
{/* Placeholder for logo - Add your logo image here */}
{/* <Image
  src="/logo.png"
  alt="Saktis Solutions Logo"
  width={150}
  height={50}
  priority
  className="h-auto w-auto max-h-12"
/> */}
<div className="text-2xl md:text-3xl font-bold text-white drop-shadow-lg">
  Saktis Solutions
</div>
```

**With this:**
```tsx
<Image
  src="/logo.png"
  alt="Saktis Solutions Logo"
  width={150}
  height={50}
  priority
  className="h-auto w-auto max-h-12"
/>
```

**Or keep both logo + text:**
```tsx
<div className="flex items-center gap-3">
  <Image
    src="/logo.png"
    alt="Saktis Solutions Logo"
    width={50}
    height={50}
    priority
    className="h-12 w-12"
  />
  <span className="text-2xl md:text-3xl font-bold text-white drop-shadow-lg">
    Saktis Solutions
  </span>
</div>
```

---

## Customizing the Overlay Darkness

The dark overlay helps text readability. You can adjust it in `components/Hero.tsx`:

**Current overlay (40% darkness):**
```tsx
<div className="absolute inset-0 bg-black/40"></div>
```

**Options:**
- Lighter: `bg-black/20` (20% darkness)
- Medium: `bg-black/40` (40% darkness - current)
- Darker: `bg-black/60` (60% darkness)
- Very dark: `bg-black/80` (80% darkness)

---

## Recommended Free Stock Images

If you need a professional background image, try these sources:

1. **Unsplash** - https://unsplash.com
   - Search: "business office", "technology", "team meeting"
   
2. **Pexels** - https://pexels.com
   - Search: "modern office", "business solutions", "corporate"
   
3. **Pixabay** - https://pixabay.com
   - Search: "business technology", "office workspace"

---

## Testing Your Changes

After making changes:

1. Save the file
2. The development server will auto-reload
3. Check http://localhost:3001 in your browser
4. Test on different screen sizes:
   - Desktop: Full view
   - Tablet: Resize browser window
   - Mobile: Use browser dev tools (F12 → Toggle device toolbar)

---

## Current Hero Features ✅

Your Hero section now includes:

- ✅ **Full-screen viewport height**
- ✅ **Integrated navigation menu**
- ✅ **Logo placeholder ready**
- ✅ **Background image support**
- ✅ **Dark overlay for readability**
- ✅ **Prominent headline & subheadline**
- ✅ **Descriptive text overlay**
- ✅ **Two CTA buttons** (Learn More, Contact Us)
- ✅ **Fully responsive design**
- ✅ **Mobile hamburger menu**
- ✅ **Scroll down indicator**
- ✅ **Smooth animations & hover effects**

---

## Troubleshooting

**Image not showing?**
- Check that the file is in the `public` folder
- Verify the filename matches exactly (case-sensitive)
- Make sure the file extension is correct (.jpg, .png, etc.)

**Text hard to read?**
- Increase overlay darkness: `bg-black/60` or `bg-black/80`
- Add gradient overlay for better contrast
- Choose a darker background image

**Logo too big/small?**
- Adjust `width` and `height` values
- Modify `max-h-12` to `max-h-16` (larger) or `max-h-8` (smaller)

---

## Next Steps

1. ✅ Choose your background image
2. ✅ Add it to the `public` folder
3. ✅ Update the Hero component code
4. ✅ Add your logo
5. ✅ Adjust overlay if needed
6. ✅ Test on all devices

Your Hero section is now production-ready! 🎉
