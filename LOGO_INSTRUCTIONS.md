# Instructions for Adding Your Logo

## Quick Steps:

1. **Prepare Your Logo**
   - Ensure your logo is in PNG, SVG, or WEBP format
   - Recommended size: 150-200px width, maintaining aspect ratio
   - Transparent background works best

2. **Add Logo to Project**
   - Place your logo file in the `public` folder
   - Name it something simple like `logo.png` or `saktis-logo.svg`

3. **Update the Header Component**
   - Open `components/Header.tsx`
   - Find line 17 where it says "Saktis Solutions"
   - Replace with this code:

\`\`\`tsx
import Image from 'next/image';

// In the Header component, replace the logo div with:
<div className="flex items-center">
  <Image
    src="/logo.png"  // Change to your logo filename
    alt="Saktis Solutions Logo"
    width={150}
    height={50}
    priority
    className="h-auto w-auto max-h-12"
  />
</div>
\`\`\`

4. **Alternative: Keep Text + Logo**
\`\`\`tsx
<div className="flex items-center gap-3">
  <Image
    src="/logo.png"
    alt="Saktis Solutions Logo"
    width={40}
    height={40}
    priority
    className="h-10 w-10"
  />
  <span className="text-2xl font-bold text-blue-600">
    Saktis Solutions
  </span>
</div>
\`\`\`

## Current Logo Placeholder

The header currently uses text: **"Saktis Solutions"** in blue.

When you add your logo, you can either:
- Replace the text completely with your logo
- Keep both the logo icon and company name
- Customize the styling to match your brand

## Example Logo Sizes:
- **Desktop**: 150px × 50px (width × height)
- **Mobile**: Automatically scales down
- **Icon only**: 40px × 40px
