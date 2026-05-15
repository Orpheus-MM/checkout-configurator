# Checkout Configurator

A live preview and configuration tool for store merchants to customize checkout components before deployment.

## Features

✨ **Component Library** - Browse 6 pre-built checkout components  
🎨 **Live Configuration** - Real-time visual editing with instant preview  
📱 **Responsive Testing** - Preview mobile, tablet, and desktop layouts  
♿ **Accessible** - WCAG 2.1 AA compliant, built with SLDS  

## Quick Start

```bash
# Install dependencies
bun install

# Start dev server
bun dev

# Open in browser
open http://localhost:5173/
```

## Available Components

1. **Payment Button** - Customizable CTA with color, size, and text options
2. **Email Capture** - Input field with validation and help text
3. **Order Summary** - Itemized cart with pricing breakdown
4. **Trust Badges** - Security icons for customer confidence
5. **Upsell/Cross-sell** - Product recommendation widgets
6. **Progress Indicator** - Multi-step checkout visualization

## Design Resources

📐 **Figma Design**: [B2C Checkout Vision](https://www.figma.com/design/n0PfeC5lkVEalyuviXinWS/-258---260--B2C-BM---Checkout-Vision?node-id=9011-24889&t=pJpaKW0cuHBJOPYD-4)  
📘 **Design System**: Salesforce Lightning Design System (SLDS)  
🎨 **Design Tokens**: See `src/design-tokens.js`  
📖 **Design Guide**: See `DESIGN.md`

## Project Structure

```
checkout-configurator/
├── src/
│   ├── components/
│   │   ├── CheckoutConfigurator.jsx   # Main orchestrator
│   │   ├── ComponentLibrary.jsx       # Component selection
│   │   ├── ConfigPanel.jsx            # Configuration forms
│   │   └── PreviewPane.jsx            # Live preview
│   ├── design-tokens.js               # Design system tokens
│   └── App.jsx                        # Root component
├── mock-data/
│   └── components.json                # Component definitions
├── DESIGN.md                          # Design resources guide
├── TEST_PLAN.md                       # Comprehensive test plan
└── PROJECT_SUMMARY.md                 # Project documentation
```

## Tech Stack

- **React 19** - UI framework
- **Vite 8** - Build tool & dev server
- **Bun** - Package manager
- **SLDS 2** - Salesforce Lightning Design System
- **Mock Data** - JSON-based component configurations

## Documentation

- **Test Plan**: See `TEST_PLAN.md` for usability and compatibility testing
- **Project Summary**: See `PROJECT_SUMMARY.md` for development history
- **Design Guide**: See `DESIGN.md` for Figma integration workflow

## Development

### Adding New Components

1. Add component definition to `mock-data/components.json`
2. Implement render logic in `PreviewPane.jsx`
3. Test configuration in the live preview

### Updating Design Tokens

1. Open [Figma design file](https://www.figma.com/design/n0PfeC5lkVEalyuviXinWS/-258---260--B2C-BM---Checkout-Vision?node-id=9011-24889&t=pJpaKW0cuHBJOPYD-4)
2. Extract colors, spacing, typography from Developer mode
3. Update `src/design-tokens.js`
4. Components auto-update with new values

## Contributing

1. Review the test plan in `TEST_PLAN.md`
2. Follow SLDS design patterns
3. Ensure WCAG 2.1 AA accessibility compliance
4. Test across mobile, tablet, and desktop viewports

## License

Salesforce Internal Project
