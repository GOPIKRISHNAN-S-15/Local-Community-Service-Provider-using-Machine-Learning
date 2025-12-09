# UI Component Library

This directory contains reusable UI components for the Smart Community platform.

## Components

### Button
A versatile button component with multiple variants and sizes.

**Props:**
- `children`: Button content
- `variant`: primary | secondary | danger | success | outline
- `size`: small | medium | large
- `onClick`: Click handler
- `disabled`: Boolean to disable button
- `fullWidth`: Boolean to make button full width
- `type`: Button type (button | submit | reset)
- `className`: Additional CSS classes
- `ariaLabel`: Accessibility label

### Card
A flexible card component with hover effects and customizable styling.

**Props:**
- `children`: Card content
- `className`: Additional CSS classes
- `hoverEffect`: Boolean to enable hover effect
- `shadow`: Shadow size (sm | md | lg | xl | 2xl)
- `rounded`: Border radius (sm | md | lg | xl | 2xl)
- `padding`: Padding size (0 | 1 | 2 | 3 | 4 | 5 | 6 | 8)
- `role`: ARIA role
- `ariaLabel`: Accessibility label

### Input
A styled input component with validation support.

**Props:**
- `label`: Input label
- `id`: Input ID
- `type`: Input type (text | email | password | etc.)
- `placeholder`: Placeholder text
- `value`: Input value
- `onChange`: Change handler
- `error`: Error message
- `required`: Boolean for required field
- `className`: Additional CSS classes
- `ariaDescribedBy`: ARIA described by ID

### Select
A styled select component with option support.

**Props:**
- `label`: Select label
- `id`: Select ID
- `value`: Selected value
- `onChange`: Change handler
- `options`: Array of option objects { value, label }
- `error`: Error message
- `required`: Boolean for required field
- `className`: Additional CSS classes
- `placeholder`: Placeholder text
- `ariaDescribedBy`: ARIA described by ID

### LoadingSpinner
A customizable loading spinner component.

**Props:**
- `size`: Spinner size (sm | md | lg)
- `className`: Additional CSS classes
- `ariaLabel`: Accessibility label

### Skeleton
A skeleton loading component for content placeholders.

**Props:**
- `width`: Width of skeleton
- `height`: Height of skeleton
- `className`: Additional CSS classes
- `borderRadius`: Border radius

### Modal
A modal dialog component with animations.

**Props:**
- `isOpen`: Boolean to control visibility
- `onClose`: Close handler
- `title`: Modal title
- `children`: Modal content
- `size`: Modal size (sm | md | lg | xl)
- `ariaLabel`: Accessibility label

### LazyImage
An image component with lazy loading and error handling.

**Props:**
- `src`: Image source
- `alt`: Alt text
- `className`: Additional CSS classes
- `placeholder`: Placeholder image source

## Hooks

### useDebounce
A hook for debouncing values to optimize performance.

**Parameters:**
- `value`: Value to debounce
- `delay`: Debounce delay in milliseconds

**Returns:**
- Debounced value