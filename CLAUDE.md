# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Build and Development
- `npm run dev` - Start development server with Vite hot reload
- `npm run build` - Build production bundle using Vite
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

### Testing
No test framework is currently configured in this project.

## Project Architecture

This is a React + TypeScript e-commerce checkout page built with Vite, focusing on payment processing and user experience.

### Tech Stack
- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with PostCSS
- **Icons**: Lucide React
- **Linting**: ESLint with React-specific rules

### Code Structure

**Core Application**
- `src/App.tsx` - Main application component containing checkout flow logic
- `src/main.tsx` - Application entry point
- `src/index.css` - Global styles with Tailwind imports

**Components Architecture**
- `src/components/` - Reusable UI components following single responsibility principle
  - Payment-related: `PaymentMethodCard`, `PaymentMethodIcon`, `Card3D`, `QRCodeDisplay`
  - Layout: `CollapsibleOrderSummary`, `StickyPayButton` 
  - Address: `AddressSelector`, `AddressSection`, `ContactInformation`

**Custom Hooks**
- `src/hooks/usePaymentMethods.ts` - Payment method management with localStorage persistence
- `src/hooks/usePaymentValidation.ts` - Form validation with "Reward Early, Punish Late" UX pattern

### Key Architectural Patterns

**State Management**: Uses React's built-in useState with custom hooks for complex logic. Payment history persisted in localStorage.

**Validation Strategy**: Implements immediate positive feedback for valid inputs and delayed error messages (500ms) for better UX.

**Payment Methods**: Dynamic sorting based on user history - recently used methods appear first, falling back to default priority order.

**Component Design**: Each payment method (UPI, cards, wallets, etc.) renders conditionally within the main PaymentMethodCard component.

### Configuration Files
- `vite.config.ts` - Vite configuration with React plugin and lucide-react optimization
- `tailwind.config.js` - Tailwind CSS configuration
- `tsconfig.json` - TypeScript project references setup
- `tsconfig.app.json` - App-specific TypeScript configuration
- `tsconfig.node.json` - Node.js TypeScript configuration
- `eslint.config.js` - ESLint configuration with React and TypeScript rules

### Data Models
- PaymentMethod interface with id, title, subtitle, icon type, priority, and lastUsed tracking
- Form validation supports card numbers (Luhn algorithm), UPI IDs, emails, phone numbers, CVV, and expiry dates
- Supports multiple Indian payment methods: UPI, cards, digital wallets, net banking, BNPL, EMI