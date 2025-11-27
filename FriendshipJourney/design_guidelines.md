# Design Guidelines: Birthday Wishes Memory Journey

## Design Approach
This is a **playful, personalized birthday website** with an informal, celebratory tone. The design should feel like a digital birthday party - fun, vibrant, and full of personal touches. This is NOT a professional/corporate site - embrace casual, friendly aesthetics throughout.

## Typography
- **Primary Font**: Use a fun, rounded Google Font like "Pacifico", "Caveat", or "Dancing Script" for headings and special messages
- **Secondary Font**: "Poppins" or "Quicksand" for body text - still friendly but readable
- **Text Sizes**: Large, bold headings (text-4xl to text-6xl), comfortable body text (text-lg to text-xl)
- **Casual Tone**: Embrace emojis, informal language, and playful formatting throughout

## Layout & Spacing
Use generous spacing units: **p-6, p-8, gap-6, gap-8** for comfortable, breathing layouts. The site should feel spacious and celebratory, not cramped.

## Component Structure

### Landing Page (Quiz Screen)
- **Full-screen centered layout** with festive background
- Large, playful question: "Who is always wrong?"
- Two prominent option buttons (Nikhil / Mrunmayaa)
- Floating balloon/confetti decorations around edges
- Error popup modal for "Nikhil" option - dramatic, playful error styling with shake animation

### Main Birthday Site (Post-Entry)
**Persistent Party Theme Elements:**
- Animated floating balloons in corners/edges (CSS animations)
- Confetti particles or sparkles scattered throughout
- Birthday-themed stickers (gifts, cakes, party hats) as decorative elements
- Festive border treatments or corner decorations on sections

### 12-Stage Journey Interface
**Progress Visualization:**
- Visual path/roadmap showing 12 stages
- Locked stages shown as grayed/dimmed with lock icons
- Current stage highlighted with glow/pulse effect
- Completed stages marked with checkmarks or stars

**Stage Card Layout:**
- Each stage is a card/container with:
  - WhatsApp chat screenshot image (centered, prominent)
  - Memory text below image in casual, fancy font
  - Navigation buttons at bottom (Back/Next)
  - Stage number indicator
  - Birthday decorations framing the content

**Stage Content Format:**
- Image takes center focus (max-w-md to max-w-lg)
- Text in playful font, large enough to read comfortably
- Generous padding around all elements
- Soft shadow or border on image containers

## Party Theme Implementation

**Balloon Elements:**
- Use colorful balloon SVGs or emojis (🎈🎉🎊) floating on sides
- Subtle float/bounce animations

**Decorative Stickers:**
- Birthday cake 🎂, gifts 🎁, party popper 🎉, flowers 💐
- Scatter strategically - don't overcrowd
- Can use as section dividers or corner decorations

**Background Treatments:**
- Soft gradient backgrounds (playful colors like pastel pinks, purples, blues)
- Optional: subtle confetti pattern or party-themed background texture
- Keep backgrounds light enough to not interfere with content readability

## Navigation & Interactions

**Stage Progression:**
- "Next" button only enabled when current stage is complete
- "Back" button always available to revisit memories
- Smooth transitions between stages (fade or slide)
- Lock icon UI for unreached stages

**Button Styling:**
- Large, friendly buttons with rounded corners (rounded-full or rounded-2xl)
- Vibrant colors matching party theme
- Clear hover states (slight scale or brightness change)

## Images Section
- **Landing Page**: No hero image - decorative elements only
- **Stage Images**: 4 WhatsApp chat screenshots provided (img1-img4)
  - Display at comfortable mobile screenshot size
  - Center-aligned in stage cards
  - Add subtle border or shadow for depth
  - Maintain aspect ratio, don't stretch

## Color Palette Direction
Think birthday party: vibrant but not overwhelming
- Bright accent colors for buttons/highlights
- Soft pastels for backgrounds
- White/light containers for content cards
- Colorful decorative elements (balloons, confetti)

## Key Design Principles
1. **Informal & Personal**: This is a gift between friends - embrace casualness
2. **Celebratory Atmosphere**: Every page should feel like a party
3. **Progressive Disclosure**: Journey unlocks reveal memories one at a time
4. **Mobile-Friendly**: Chat screenshots are mobile format - design should accommodate
5. **Playful Interactions**: Error popup, unlock animations, hover effects
6. **Readable Content**: Despite fun fonts, text must remain legible

## Minimal Dependencies
- Use CSS animations for balloons/confetti (no heavy libraries)
- Emoji/Unicode for decorative icons where possible
- Pure CSS for transitions and hover effects
- Keep JavaScript minimal - just for quiz logic and stage unlocking