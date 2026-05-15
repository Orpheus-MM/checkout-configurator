# Figma Developer Mode - Token Extraction Guide

This guide shows you how to extract design tokens from your Figma file and apply them to the configurator.

## Step 1: Open Figma Developer Mode

1. Open your Figma file: [B2C Checkout Vision](https://www.figma.com/design/n0PfeC5lkVEalyuviXinWS/-258---260--B2C-BM---Checkout-Vision?node-id=9011-24889&t=pJpaKW0cuHBJOPYD-4)
2. Press **Shift + D** or click the **"Dev Mode"** toggle in the top right
3. You should see a panel on the right showing code/specs

## Step 2: Extract Colors

### Primary Button Color
1. In Figma, click on your **primary payment button**
2. In the Dev Mode panel, look for **"Fill"** or **"Background"**
3. Copy the hex color (e.g., `#0176D3` or `#FF6B35`)
4. Paste into `src/design-tokens.js`:

```javascript
colors: {
  primary: '#YOUR_HEX_HERE',  // ← Paste from Figma
}
```

### Background Colors
1. Click on the **order summary card** background
2. Copy the background color
3. Update:

```javascript
checkout: {
  orderSummary: {
    backgroundColor: '#YOUR_HEX_HERE',
  }
}
```

### Text Colors
1. Click on any **heading text**
2. Copy the text color
3. Update:

```javascript
text: {
  primary: '#YOUR_HEX_HERE',
}
```

## Step 3: Extract Spacing

### Padding/Margins
1. Select a **button** in Figma
2. In Dev Mode, look for **"Padding"** values
3. Note: Figma shows pixels (e.g., "24px")
4. Convert to rem: 24px ÷ 16 = 1.5rem
5. Update:

```javascript
spacing: {
  large: '1.5rem',  // 24px from Figma
}
```

### Common Spacing Values
- 8px → 0.5rem (xSmall)
- 12px → 0.75rem (small)
- 16px → 1rem (medium)
- 24px → 1.5rem (large)
- 32px → 2rem (xLarge)

## Step 4: Extract Typography

### Font Sizes
1. Click on a **heading** in Figma
2. Look for **"Font size"** in Dev Mode
3. Convert to rem (divide by 16)
4. Update:

```javascript
typography: {
  fontSize: {
    heading: {
      large: '1.75rem',  // 28px from Figma
    }
  }
}
```

### Font Weights
1. Look for **"Font weight"** (e.g., Regular, Medium, Bold)
2. Convert:
   - Regular → 400
   - Medium → 500
   - Bold → 700

## Step 5: Extract Border Radius

1. Click on a **button or card**
2. Look for **"Corner radius"** or **"Border radius"**
3. Convert to rem or use px
4. Update:

```javascript
borderRadius: {
  medium: '0.25rem',  // 4px from Figma
}
```

## Step 6: Extract Shadows

1. Click on a **card or elevated element**
2. Look for **"Effects"** → **"Drop shadow"**
3. Copy the shadow values
4. Update:

```javascript
shadows: {
  card: '0 2px 4px 0 rgba(0, 0, 0, 0.1)',
}
```

## Quick Extraction Checklist

Use this checklist to extract all needed values:

### Colors
- [ ] Primary button color
- [ ] Primary button hover color
- [ ] Secondary button color
- [ ] Success color (for completed states)
- [ ] Error color (for validation)
- [ ] Background colors (canvas, container)
- [ ] Border colors
- [ ] Text colors (primary, secondary, weak)

### Spacing
- [ ] Button padding (horizontal, vertical)
- [ ] Card padding
- [ ] Gap between elements
- [ ] Margin between sections

### Typography
- [ ] Heading font sizes (small, medium, large)
- [ ] Body font sizes
- [ ] Font weights
- [ ] Line heights

### Components
- [ ] Button heights (small, medium, large)
- [ ] Border radius values
- [ ] Shadow values for cards
- [ ] Icon sizes

## Example: Complete Extraction Flow

Let's extract the **Payment Button** completely:

1. **Click payment button in Figma**
2. **In Dev Mode panel, you'll see:**
   ```
   Fill: #0176D3
   Padding: 12px 24px
   Corner radius: 4px
   Font size: 16px
   Font weight: Medium
   Height: 40px
   ```

3. **Convert and update in `src/design-tokens.js`:**
   ```javascript
   colors: {
     primary: '#0176D3',
   },
   checkout: {
     paymentButton: {
       height: {
         medium: '2.5rem',  // 40px
       },
       padding: {
         horizontal: '1.5rem',  // 24px
         vertical: '0.75rem',   // 12px
       }
     }
   },
   borderRadius: {
     medium: '0.25rem',  // 4px
   },
   typography: {
     fontSize: {
       large: '1rem',  // 16px
     },
     fontWeight: {
       medium: 500,
     }
   }
   ```

4. **Save the file** - Hot reload will update the button automatically!

## Tips

- **Start with colors first** - They have the biggest visual impact
- **Use Developer mode keyboard shortcut**: `Shift + D`
- **Copy values directly** - No need to type them out
- **Convert px to rem**: Divide by 16 (e.g., 24px = 1.5rem)
- **Test incrementally** - Update one component at a time
- **Use browser DevTools** - Compare Figma vs. localhost side-by-side

## Need Help?

If you're stuck:
1. Take a screenshot of the Figma Dev Mode panel
2. Ask which value to use
3. I can help you format it correctly for the tokens file

## Next Steps

After extracting values:
1. Open `src/design-tokens.js`
2. Replace placeholder values with Figma values
3. Save the file
4. Check http://localhost:5173/ - components update automatically!
