## Tech Stack
- **React 18** with Next.js 14
- **Tailwind CSS v4** for styling
- **TypeScript** for type safety
- **Custom CSS** for authentic Windows 98 styling

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
2. Install dependencies:
npm install
# or
yarn install
3. Run the development server:
npm run dev
# or
yarn dev

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Customization

Edit the `projects` array in `app/page.tsx`:

Modify the `icons` array in `components/Desktop.tsx`:

const icons = [
  {
    id: 'your-icon',
    label: 'Your Icon',
    icon: '🎨', // Use any emoji or replace with custom icon
    position: { x: 20, y: 340 }
  },
  // Add more icons...
]


### Styling Customization

The Windows 98 color scheme is defined in `app/globals.css` using CSS custom properties:

- `--win98-desktop`: Desktop background color
- `--win98-taskbar`: Taskbar background
- `--win98-window-title`: Window title bar gradient
- `--win98-button-face`: Button and window background
- `--win98-button-shadow`: Button shadow colors

## Browser Support

- Chrome/Edge 88+
- Firefox 85+
- Safari 14+

## Mobile Experience

The app includes a responsive fallback for mobile devices,
stacking project cards vertically and adapting the interface for touch interaction.




