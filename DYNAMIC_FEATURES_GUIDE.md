# Dynamic Website Features Guide

## Overview
Your temple website has been enhanced with modern, dynamic features to make it more interactive and engaging. This document explains all the dynamic features added and how to use them.

---

## 🎨 **Animation Components**

### 1. **FadeIn Component**
Smoothly fades in content when it enters the viewport.

**Usage:**
```jsx
import { FadeIn } from '../components/AnimatedSection.jsx'

<FadeIn delay={200}>
  <div className="card">Your content here</div>
</FadeIn>
```

**Props:**
- `delay` (number): Delay in milliseconds before animation starts (default: 0)
- `className` (string): Additional CSS classes

---

### 2. **SlideUp Component**
Content slides up from below when it becomes visible.

**Usage:**
```jsx
import { SlideUp } from '../components/AnimatedSection.jsx'

<SlideUp delay={400}>
  <div>Content slides up smoothly</div>
</SlideUp>
```

---

### 3. **ScaleIn Component**
Content scales in from 90% to 100% size.

**Usage:**
```jsx
import { ScaleIn } from '../components/AnimatedSection.jsx'

<ScaleIn>
  <div>Content scales in</div>
</ScaleIn>
```

---

### 4. **StaggerContainer Component**
Animates children elements one after another with a delay.

**Usage:**
```jsx
import { StaggerContainer } from '../components/AnimatedSection.jsx'

<StaggerContainer className="grid" staggerDelay={150}>
  {items.map(item => (
    <div key={item.id}>{item.content}</div>
  ))}
</StaggerContainer>
```

**Props:**
- `staggerDelay` (number): Delay between each child animation in milliseconds (default: 100)
- `className` (string): CSS classes for the container

---

### 5. **AnimatedCounter Component**
Counts up to a target number with animation.

**Usage:**
```jsx
import { AnimatedCounter } from '../components/AnimatedSection.jsx'

<AnimatedCounter 
  value={1000} 
  duration={2000} 
  prefix="₹" 
  suffix="+" 
/>
```

**Props:**
- `value` (number): Target number to count to
- `duration` (number): Animation duration in milliseconds (default: 2000)
- `prefix` (string): Text before the number
- `suffix` (string): Text after the number

---

## 🎭 **CSS Animation Classes**

### Interactive Hover Effects

#### 1. **card-lift**
Lifts and scales cards on hover.

```jsx
<div className="card modern-card card-lift">
  Content that lifts on hover
</div>
```

#### 2. **hover-glow**
Adds a glowing effect on hover.

```jsx
<div className="icon-card hover-glow">
  Glowing hover effect
</div>
```

#### 3. **ripple**
Creates a ripple effect on click.

```jsx
<button className="btn ripple">Click me</button>
```

#### 4. **float**
Continuous floating animation.

```jsx
<div className="icon-circle float">Floating element</div>
```

#### 5. **pulse**
Pulsing animation effect.

```jsx
<div className="pulse">Pulsing element</div>
```

---

## 📜 **Scroll-Based Features**

### 1. **Scroll Progress Indicator**
A progress bar at the top of the page shows scroll progress.

**Location:** Automatically added in `App.jsx`

### 2. **Dynamic Header**
Header changes appearance when scrolling down.

**Location:** Automatically added in `App.jsx`

### 3. **Parallax Effect**
Background images move at different speeds for depth.

**Location:** `PageHero.jsx` - Hero backgrounds have parallax effect

---

## 🖼️ **Image Enhancements**

### Lazy Loading with Fade-In
Images fade in smoothly when loaded.

**Usage:**
```jsx
<img 
  src="image.jpg" 
  className="lazy-image"
  onLoad={(e) => e.target.classList.add('loaded')}
  alt="Description"
/>
```

---

## 🎯 **Page-Specific Features**

### Home Page
- ✅ Hero section with parallax effect
- ✅ Fade-in welcome section
- ✅ Staggered event cards animation
- ✅ Floating icon animations
- ✅ Smooth hover effects on quick links

### Events Page
- ✅ Animated filter tabs
- ✅ Staggered event card animations
- ✅ Smooth search input transitions
- ✅ Ripple effects on buttons

### Committee Page
- ✅ Staggered member card animations
- ✅ Animated timeline milestones
- ✅ Smooth section transitions
- ✅ Lazy-loaded member photos

---

## 🛠️ **Animation Utilities**

Located in `client/src/utils/animations.js`:

### Available Functions:

1. **useIntersectionObserver()** - Create intersection observers for scroll animations
2. **smoothScrollTo()** - Smooth scroll to an element
3. **animateCounter()** - Animate number counting
4. **parallaxEffect()** - Apply parallax to elements
5. **fadeInOnScroll()** - Fade in elements on scroll
6. **staggerAnimation()** - Animate list items with delay
7. **typeWriter()** - Typing effect animation
8. **lazyLoadImage()** - Lazy load images with fade-in

---

## 🎨 **CSS Animations Available**

All defined in `client/src/styles.css`:

1. **fadeIn** - Fade in animation
2. **slideUp** - Slide up from bottom
3. **scaleIn** - Scale from 90% to 100%
4. **slideInLeft** - Slide in from left
5. **slideInRight** - Slide in from right
6. **pulse** - Pulsing effect
7. **shimmer** - Shimmer loading effect
8. **float** - Floating animation
9. **rotate** - Rotation animation
10. **gradientShift** - Animated gradient background

---

## 📱 **Mobile Optimizations**

- Reduced animations on mobile for better performance
- Touch-friendly interactions
- Optimized animation delays

---

## 🚀 **How to Add Animations to New Pages**

### Step 1: Import Animation Components
```jsx
import { FadeIn, SlideUp, StaggerContainer } from '../components/AnimatedSection.jsx'
```

### Step 2: Wrap Your Content
```jsx
<FadeIn delay={200}>
  <div className="card modern-card card-lift">
    Your content here
  </div>
</FadeIn>
```

### Step 3: Use Stagger for Lists
```jsx
<StaggerContainer className="grid" staggerDelay={150}>
  {items.map(item => (
    <div key={item.id} className="card-lift">
      {item.content}
    </div>
  ))}
</StaggerContainer>
```

### Step 4: Add Interactive Classes
```jsx
<button className="btn ripple hover-glow">
  Click Me
</button>
```

---

## 🎯 **Best Practices**

1. **Use appropriate delays** - Don't make animations too fast or too slow
2. **Stagger animations** - Use StaggerContainer for lists to avoid overwhelming users
3. **Performance** - Reduce animations on mobile devices
4. **Accessibility** - Ensure animations don't interfere with user experience
5. **Test thoroughly** - Check animations on different devices and browsers

---

## 🔧 **Customization**

### Adjust Animation Speed
Modify the `transition` property in CSS:
```css
.card {
  transition: all 0.4s ease; /* Change 0.4s to your preferred duration */
}
```

### Change Stagger Delay
```jsx
<StaggerContainer staggerDelay={200}> {/* Increase for slower, decrease for faster */}
```

### Modify Parallax Speed
In `PageHero.jsx`, change the multiplier:
```jsx
const rate = scrolled * 0.5; // Change 0.5 to adjust speed
```

---

## 📊 **Performance Tips**

1. **Use `will-change` sparingly** - Only on elements that will animate
2. **Lazy load images** - Always use lazy loading for images
3. **Reduce animations on mobile** - Already implemented
4. **Use CSS transforms** - More performant than position changes
5. **Debounce scroll events** - Already handled in components

---

## 🐛 **Troubleshooting**

### Animations not working?
- Check browser console for errors
- Ensure components are imported correctly
- Verify CSS classes are applied

### Performance issues?
- Reduce number of animated elements
- Increase animation delays
- Check for heavy images

### Mobile issues?
- Animations are automatically reduced on mobile
- Check viewport settings

---

## 📝 **Summary of Changes**

### Files Created:
1. `client/src/utils/animations.js` - Animation utility functions
2. `client/src/components/AnimatedSection.jsx` - Reusable animation components

### Files Modified:
1. `client/src/styles.css` - Added dynamic CSS animations
2. `client/src/pages/Home.jsx` - Added animations
3. `client/src/pages/Events.jsx` - Added animations
4. `client/src/pages/Committee.jsx` - Added animations
5. `client/src/App.jsx` - Added scroll progress and dynamic header
6. `client/src/components/PageHero.jsx` - Added parallax effect

---

## 🎉 **What's New**

✅ Smooth scroll animations
✅ Fade-in effects on scroll
✅ Staggered list animations
✅ Parallax hero backgrounds
✅ Interactive hover effects
✅ Ripple click effects
✅ Floating animations
✅ Progress indicator
✅ Dynamic header on scroll
✅ Lazy-loaded images with fade-in
✅ Smooth page transitions
✅ Animated counters
✅ Enhanced button interactions

---

Your website is now much more dynamic and engaging! All animations are smooth, performant, and enhance the user experience without being overwhelming.

