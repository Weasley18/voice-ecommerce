# Voice-Controlled E-Commerce Application

A cutting-edge voice-first e-commerce platform for fitness products, built with Next.js, TypeScript, and AI-powered natural language understanding.

## 🚀 Features

- **Voice Navigation**: Navigate through categories and products using natural voice commands
- **AI-Powered Understanding**: Powered by Google's Gemini API for accurate intent recognition
- **Smart Filtering**: Apply filters using voice commands like "filter by red color" or "show size large"
- **Voice Checkout**: Complete purchases using voice commands
- **Responsive Design**: Fully responsive and accessible UI built with Shadcn/ui
- **Real-time State Management**: Powered by Zustand for seamless state management
- **Modern Tech Stack**: Next.js 15, TypeScript, Tailwind CSS, and Web Speech API

## 🏗️ Tech Stack

- **Frontend**: Next.js 15 with App Router, TypeScript, Tailwind CSS
- **UI Components**: Shadcn/ui component library
- **State Management**: Zustand for global state management
- **Voice Recognition**: Web Speech API for voice input capture
- **AI/NLP**: Google Gemini API for natural language understanding
- **Icons**: Lucide React icons
- **Styling**: Tailwind CSS with custom design system

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18.0 or later
- npm or yarn package manager
- Modern web browser with Web Speech API support (Chrome, Edge, Safari)

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   Edit `.env.local` and add your Gemini API key:
   ```
   NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
   ```
   
   Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎤 Voice Commands

### Navigation Commands
- "Go home" or "Show me the homepage"
- "Go to categories" or "Browse categories"
- "Show me yoga products" or "Go to yoga"
- "Browse running gear" or "Show running products"
- "Go to gym equipment" or "Show gym products"
- "Go to cart" or "Show my cart"
- "Go to checkout" or "Proceed to payment"

### Product Filtering
- "Filter by [color]" (e.g., "filter by red color")
- "Show size [size]" (e.g., "show size large")
- "Filter by brand [brand]" (e.g., "filter by Nike")
- "Sort by price low to high"
- "Sort by highest rated"
- "Clear all filters"

### Product Interaction
- "Add to cart"
- "Select size [size]" (e.g., "select size medium")
- "Choose [color] color" (e.g., "choose blue color")
- "Increase quantity" or "Add one more"
- "Decrease quantity" or "Remove one"

### Cart Operations
- "Remove item"
- "Clear cart"
- "Update quantity to [number]"
- "Proceed to checkout"

Built with ❤️ using Next.js, TypeScript, and modern web technologies.
