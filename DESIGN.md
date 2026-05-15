# Design Resources

## Figma Design File

**B2C Checkout Vision**  
🔗 [View in Figma](https://www.figma.com/design/n0PfeC5lkVEalyuviXinWS/-258---260--B2C-BM---Checkout-Vision?node-id=9011-24889&t=pJpaKW0cuHBJOPYD-4)

This Figma file contains the checkout vision designs that influence this configurator prototype.

## Design System

- **Primary**: Salesforce Lightning Design System (SLDS)
- **Custom Tokens**: See `src/design-tokens.js` for project-specific overrides

## How to Use

### 1. Reference the Figma Design
- Open the Figma link above
- Navigate to the specific checkout flows and components
- Use Developer mode (Shift + D) to inspect spacing, colors, and typography

### 2. Extract Design Tokens
When you need to update component styles to match Figma:

1. In Figma, select a component
2. Switch to Developer mode (top right)
3. Copy color hex codes, spacing values, font sizes
4. Update `src/design-tokens.js` with the values

### 3. Apply to Components
The design tokens automatically apply to all components that import them.

## Design Token Workflow

```bash
# When Figma designs update:
1. Open Figma link above
2. Copy new color/spacing values
3. Update src/design-tokens.js
4. Components auto-update - no code changes needed!
```

## Component Mapping

| Figma Frame | Configurator Component | Status |
|-------------|------------------------|--------|
| Payment Button | PaymentButton in PreviewPane | ✅ Implemented |
| Email Capture | EmailCapture in PreviewPane | ✅ Implemented |
| Order Summary | OrderSummary in PreviewPane | ✅ Implemented |
| Trust Badges | TrustBadges in PreviewPane | ✅ Implemented |
| Upsell Section | Upsell in PreviewPane | ✅ Implemented |
| Progress Steps | ProgressIndicator in PreviewPane | ✅ Implemented |

## Next Steps

1. **Review Figma designs** - Familiarize yourself with the checkout vision
2. **Extract tokens** - Copy colors, spacing, and typography from Figma
3. **Update components** - Apply extracted tokens to match the vision
4. **Test responsiveness** - Verify mobile/tablet/desktop layouts match Figma

## Notes

- SLDS provides the base design system
- Custom tokens override SLDS where needed to match Figma vision
- Keep this document updated as designs evolve
