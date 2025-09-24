# Profile Photo Setup Instructions

## How to Add Your Profile Photo to Navigation

Your portfolio site is now configured to display a profile photo in the navigation bar. Here's how to add your photo:

### Step 1: Prepare Your Photo
- Use a square photo (1:1 aspect ratio) for best results
- Recommended size: 200x200px or higher
- Supported formats: JPG, PNG, WebP
- Make sure the photo is well-lit and professional

### Step 2: Add Photo to Project
1. Copy your photo file to: `public/assets/images/`
2. Rename your photo to: `profile.jpg` (or update the path in Navigation.jsx)

### Step 3: File Structure
```
portfoliosite/
├── public/
│   └── assets/
│       └── images/
│           └── profile.jpg  ← Your photo goes here
├── src/
└── ...
```

### Features
- **Automatic Fallback**: If no photo is found, displays "SR" initials
- **Responsive Design**: Works on all screen sizes
- **Hover Effects**: Photo rotates and scales on hover
- **Border Styling**: Sunset-themed border that matches the site theme

### Troubleshooting
- If photo doesn't show: Check file path and name
- If photo looks stretched: Ensure it's square (1:1) ratio
- If photo is too large: Optimize to 200x200px for faster loading

### Customization
To change the photo path, edit line 57 in `src/components/Navigation.jsx`:
```jsx
<img 
  src="/assets/images/your-photo-name.jpg" 
  alt="Your Name" 
  onError={handleImageError}
/>
```