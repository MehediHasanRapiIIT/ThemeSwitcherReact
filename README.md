# Theme Switcher React Application

A comprehensive React application that demonstrates advanced theme switching functionality between light and dark modes. This project showcases modern React development practices including Context API, custom hooks, and responsive design with Tailwind CSS.

## 🌟 Project Overview

This Theme Switcher application is built to demonstrate how to implement a robust theme switching system in a React application. The project features a beautiful product card interface that dynamically adapts its appearance based on the selected theme, providing users with both light and dark mode experiences.

## ✨ Key Features

### Theme Management
- **Dynamic Theme Switching**: Seamlessly toggle between light and dark themes
- **Persistent Theme State**: Theme preference is maintained across component re-renders
- **HTML Class Manipulation**: Automatically adds/removes CSS classes to enable theme switching
- **Real-time Updates**: All components instantly reflect theme changes

### User Interface
- **Interactive Toggle Button**: Custom-styled toggle switch with smooth animations
- **Product Card Display**: Responsive product card showcasing Apple Watch with:
  - Dynamic background colors (white in light mode, dark gray in dark mode)
  - Adaptive text colors (dark text in light mode, white text in dark mode)
  - Theme-aware star ratings and pricing
  - Responsive image display
- **Smooth Transitions**: CSS transitions provide smooth theme switching animations

### Technical Architecture
- **React Context API**: Global state management for theme across all components
- **Custom Hook**: `useTheme` hook for easy theme state access
- **Component Composition**: Modular component structure for maintainability
- **Modern React Patterns**: Uses functional components with hooks

## 🏗️ Component Architecture

### Core Components

#### 1. **App.jsx** - Main Application Container
- Manages global theme state using `useState`
- Provides theme switching functions (`lightTheme`, `darkTheme`)
- Implements `useEffect` to manipulate HTML classes for theme switching
- Wraps the application with `ThemeProvider` context

#### 2. **ThemeBtn.jsx** - Theme Toggle Button
- Interactive checkbox-style toggle button
- Uses `useTheme` hook to access current theme state
- Handles user interactions and triggers theme changes
- Features custom styling with Tailwind CSS classes
- Includes visual feedback and accessibility features

#### 3. **Card.jsx** - Product Display Card
- Responsive product card component
- Showcases theme-aware styling throughout all elements
- Displays product information including:
  - Product image with responsive design
  - Product title with theme-adaptive text colors
  - Star rating system with yellow stars
  - Pricing information
  - Call-to-action button with theme-specific styling

#### 4. **Theme.js** - Context and Hook Implementation
- Creates `ThemeContext` with default values
- Exports `ThemeProvider` for context provision
- Provides `useTheme` custom hook for consuming theme state
- Defines theme interface with `theme`, `lightTheme`, and `darkTheme` properties

## 🛠️ Technologies & Tools

### Frontend Framework
- **React 19.1.1**: Latest React version with modern hooks and features
- **Vite 7.1.0**: Fast build tool and development server
- **JavaScript (ES6+)**: Modern JavaScript with ES modules

### Styling & Design
- **Tailwind CSS 4.1.11**: Utility-first CSS framework with built-in dark mode support
- **@tailwindcss/vite**: Vite plugin for Tailwind CSS integration
- **Responsive Design**: Mobile-first approach with responsive utilities
- **Dark Mode Classes**: Tailwind's `dark:` prefix classes for theme-specific styling

### Development Tools
- **ESLint**: Code linting with React-specific rules
- **Vite Plugin React**: Fast refresh and optimized React development
- **Modern Module System**: ES6 imports/exports throughout

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation & Setup

1. **Clone the repository** (or navigate to project directory):
   ```bash
   cd themeSwitcher
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Open application**:
   - Navigate to `http://localhost:5173` (or the port shown in terminal)
   - The application will automatically reload on file changes

### Available Scripts
- `npm run dev` - Start development server with hot module replacement
- `npm run build` - Build production-ready application
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality checks

## 🎯 How Theme Switching Works

### State Management Flow
1. **Initial State**: Application starts with "light" theme by default
2. **User Interaction**: User clicks the toggle button in `ThemeBtn` component
3. **Event Handling**: Toggle triggers `onChangeBtn` function based on checkbox state
4. **Theme Function Call**: Either `lightTheme()` or `darkTheme()` function is called
5. **State Update**: Theme state is updated using `setThemeMode`
6. **Effect Trigger**: `useEffect` in App component detects theme change
7. **DOM Manipulation**: HTML element classes are updated (`dark` class added/removed)
8. **Style Application**: Tailwind CSS applies theme-specific styles based on HTML class

### Technical Implementation Details

#### Context Provider Setup
```javascript
<ThemeProvider value={{theme: themeMode, lightTheme, darkTheme}}>
  {/* Application components */}
</ThemeProvider>
```

#### Theme State Management
```javascript
const [themeMode, setThemeMode] = useState("light");

useEffect(() => {
  document.querySelector('html').classList.remove('dark', 'light');
  document.querySelector('html').classList.add(themeMode);
}, [themeMode]);
```

#### Component Theme Consumption
```javascript
const {theme, lightTheme, darkTheme} = useTheme();
```

## 🎨 Styling Approach

### Tailwind CSS Configuration
- **Class-based Dark Mode**: Uses `darkMode: 'class'` configuration
- **Responsive Design**: Mobile-first breakpoints
- **Custom Styling**: Component-specific styles with utility classes

### Theme-Aware Classes
- `bg-white dark:bg-gray-800` - Background color switching
- `text-gray-900 dark:text-white` - Text color adaptation
- `border-gray-200 dark:border-gray-700` - Border color changes
- `bg-blue-700 dark:bg-blue-600` - Button color variations

## 🔧 Project Structure
```
src/
├── components/
│   ├── Card.jsx          # Product card component
│   └── ThemeBtn.jsx      # Theme toggle button
├── contexts/
│   └── Theme.js          # Theme context and hook
├── App.jsx               # Main application component
├── App.css               # Application-specific styles
├── index.css             # Global styles and Tailwind imports
└── main.jsx              # Application entry point
```

## 🌐 Browser Compatibility
- Modern browsers supporting ES6+ features
- Responsive design works on desktop, tablet, and mobile devices
- Dark mode support across all major browsers

## 🤝 Contributing
This project serves as a demonstration of React theme switching patterns and can be extended with additional features such as:
- Theme persistence using localStorage
- Multiple theme options beyond light/dark
- Theme transition animations
- System theme detection
- Custom color scheme configurations
