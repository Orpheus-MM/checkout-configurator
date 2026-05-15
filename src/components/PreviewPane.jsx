import { useState } from 'react';
import { tokens } from '../design-tokens';

function PreviewPane({ component, config }) {
  const [viewport, setViewport] = useState('desktop');

  const viewportWidths = {
    mobile: '375px',
    tablet: '768px',
    desktop: '100%'
  };

  const renderPreview = () => {
    if (!component) {
      return (
        <div className="slds-text-align_center slds-p-vertical_x-large">
          <p className="slds-text-heading_small slds-text-color_weak">
            Select a component to preview
          </p>
          <p className="slds-text-body_small slds-text-color_weak slds-m-top_small">
            Choose a component from the library and configure it
          </p>
        </div>
      );
    }

    const mergedConfig = { ...component.defaultConfig, ...config };

    switch (component.id) {
      case 'payment-button':
        return renderPaymentButton(mergedConfig);
      case 'email-capture':
        return renderEmailCapture(mergedConfig);
      case 'order-summary':
        return renderOrderSummary(mergedConfig);
      case 'trust-badges':
        return renderTrustBadges(mergedConfig);
      case 'upsell-cross-sell':
        return renderUpsell(mergedConfig);
      case 'progress-indicator':
        return renderProgressIndicator(mergedConfig);
      default:
        return <p>Preview not available for this component</p>;
    }
  };

  const renderPaymentButton = (config) => {
    const sizeClasses = {
      small: 'slds-button_small',
      medium: '',
      large: 'slds-button_large'
    };

    const variantClasses = {
      brand: 'slds-button_brand',
      neutral: 'slds-button_neutral',
      destructive: 'slds-button_destructive'
    };

    const customStyle = {
      fontFamily: tokens.typography.fontFamily.base,
      fontWeight: tokens.typography.fontWeight.medium,
      boxShadow: tokens.shadows.small,
    };

    // Use design tokens for colors unless overridden by config
    if (config.backgroundColor) {
      customStyle.backgroundColor = config.backgroundColor;
    } else if (config.variant === 'brand') {
      customStyle.backgroundColor = tokens.colors.primary;
    }

    if (config.textColor) {
      customStyle.color = config.textColor;
    } else {
      customStyle.color = tokens.colors.text.inverse;
    }

    if (config.borderRadius) {
      customStyle.borderRadius = config.borderRadius;
    } else {
      customStyle.borderRadius = tokens.borderRadius.medium;
    }

    return (
      <button
        className={`slds-button ${variantClasses[config.variant]} ${sizeClasses[config.size]}`}
        style={{
          ...customStyle,
          width: config.fullWidth ? '100%' : 'auto',
          padding: `${tokens.spacing.small} ${tokens.spacing.large}`,
        }}
        type="button"
      >
        {config.label}
      </button>
    );
  };

  const renderEmailCapture = (config) => {
    return (
      <div className="slds-form-element">
        <label
          className="slds-form-element__label"
          htmlFor="email-preview"
          style={{
            color: tokens.colors.text.primary,
            fontSize: tokens.typography.fontSize.medium,
            fontWeight: tokens.typography.fontWeight.medium,
          }}
        >
          {config.required && <abbr className="slds-required" title="required">*</abbr>}
          {config.label}
        </label>
        <div className="slds-form-element__control">
          <input
            type="email"
            id="email-preview"
            className="slds-input"
            placeholder={config.placeholder}
            style={{
              borderColor: tokens.colors.border.default,
              borderRadius: tokens.borderRadius.medium,
              padding: tokens.spacing.small,
              fontSize: tokens.typography.fontSize.medium,
            }}
          />
        </div>
        {config.helpText && (
          <div
            className="slds-form-element__help"
            style={{
              color: tokens.colors.text.secondary,
              fontSize: tokens.typography.fontSize.small,
              marginTop: tokens.spacing.xxSmall,
            }}
          >
            {config.helpText}
          </div>
        )}
      </div>
    );
  };

  const renderOrderSummary = (config) => {
    const mockItems = [
      { name: 'Premium Widget', price: 49.99, quantity: 2, image: '📦' },
      { name: 'Deluxe Gadget', price: 79.99, quantity: 1, image: '🎁' },
      { name: 'Standard Tool', price: 29.99, quantity: 3, image: '🔧' }
    ];

    const visibleItems = mockItems.slice(0, config.maxItemsVisible);
    const subtotal = mockItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = subtotal * 0.08;
    const shipping = 9.99;
    const total = subtotal + tax + shipping;

    return (
      <div
        className="slds-card"
        style={{
          backgroundColor: config.backgroundColor || tokens.checkout.orderSummary.backgroundColor,
          borderColor: tokens.checkout.orderSummary.borderColor,
          borderRadius: tokens.borderRadius.medium,
          boxShadow: tokens.shadows.card,
        }}
      >
        <div className="slds-card__header" style={{ padding: tokens.spacing.medium }}>
          <h3
            className="slds-text-heading_small"
            style={{
              fontSize: tokens.typography.fontSize.heading.small,
              fontWeight: tokens.typography.fontWeight.bold,
              color: tokens.colors.text.primary,
            }}
          >
            {config.title}
          </h3>
        </div>
        <div className="slds-card__body slds-card__body_inner">
          <ul
            className="slds-has-dividers_bottom-space"
            style={{
              maxHeight: config.maxItemsVisible * 60 + 'px',
              overflowY: 'auto'
            }}
          >
            {visibleItems.map((item, index) => (
              <li key={index} className="slds-item slds-p-vertical_small">
                <div className="slds-grid slds-grid_align-spread">
                  <div className="slds-col slds-has-flexi-truncate">
                    {config.showThumbnails && (
                      <span className="slds-m-right_small" style={{ fontSize: '1.5rem' }}>
                        {item.image}
                      </span>
                    )}
                    <span className="slds-text-body_regular">{item.name}</span>
                    {config.showQuantity && (
                      <span className="slds-text-color_weak slds-m-left_small">
                        × {item.quantity}
                      </span>
                    )}
                  </div>
                  <div className="slds-col slds-no-flex">
                    <span className="slds-text-body_regular">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="slds-m-top_medium slds-border-top">
            {config.showSubtotal && (
              <div className="slds-grid slds-grid_align-spread slds-p-top_small">
                <span className="slds-text-body_regular">Subtotal</span>
                <span className="slds-text-body_regular">${subtotal.toFixed(2)}</span>
              </div>
            )}
            {config.showTax && (
              <div className="slds-grid slds-grid_align-spread slds-p-top_x-small">
                <span className="slds-text-body_regular">Tax</span>
                <span className="slds-text-body_regular">${tax.toFixed(2)}</span>
              </div>
            )}
            {config.showShipping && (
              <div className="slds-grid slds-grid_align-spread slds-p-top_x-small">
                <span className="slds-text-body_regular">Shipping</span>
                <span className="slds-text-body_regular">${shipping.toFixed(2)}</span>
              </div>
            )}
            <div className="slds-grid slds-grid_align-spread slds-p-top_small slds-border-top">
              <span className="slds-text-heading_small">Total</span>
              <span className="slds-text-heading_small">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderTrustBadges = (config) => {
    const badgeIcons = {
      'secure-checkout': '🔒',
      'money-back': '💰',
      'verified': '✓',
      'ssl': '🛡️',
      'payment-methods': '💳'
    };

    const layoutClasses = {
      horizontal: 'slds-grid slds-grid_align-center slds-wrap',
      vertical: 'slds-grid slds-grid_vertical slds-grid_align-center',
      grid: 'slds-grid slds-wrap slds-grid_pull-padded'
    };

    const sizeStyles = {
      small: { fontSize: '1rem' },
      medium: { fontSize: '1.5rem' },
      large: { fontSize: '2rem' }
    };

    return (
      <div className={layoutClasses[config.layout]} style={{ gap: '1rem' }}>
        {config.badges.map(badge => (
          <div key={badge} className="slds-text-align_center">
            <div style={sizeStyles[config.size]}>
              {badgeIcons[badge] || '✓'}
            </div>
            {config.showLabels && (
              <div className="slds-text-body_small slds-m-top_x-small">
                {badge.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderUpsell = (config) => {
    const mockProducts = [
      { name: 'Related Product A', price: 39.99 },
      { name: 'Related Product B', price: 49.99 },
      { name: 'Related Product C', price: 59.99 }
    ].slice(0, config.maxProducts);

    return (
      <div>
        <h3 className="slds-text-heading_small slds-m-bottom_medium">{config.title}</h3>
        <div className={config.layout === 'grid' ? 'slds-grid slds-wrap' : ''}>
          {mockProducts.map((product, index) => (
            <div key={index} className="slds-card slds-m-bottom_small" style={{ minWidth: '150px' }}>
              <div className="slds-card__body slds-card__body_inner">
                <div className="slds-text-align_center">
                  <div style={{ fontSize: '3rem' }}>📦</div>
                  <p className="slds-text-body_regular slds-m-top_small">{product.name}</p>
                  {config.showPrices && (
                    <p className="slds-text-heading_small slds-m-top_x-small">${product.price}</p>
                  )}
                  {config.showAddToCart && (
                    <button className="slds-button slds-button_neutral slds-m-top_small">
                      Add to Cart
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderProgressIndicator = (config) => {
    const steps = config.steps || [
      { label: 'Step 1', completed: true },
      { label: 'Step 2', completed: true },
      { label: 'Step 3', completed: false },
      { label: 'Step 4', completed: false }
    ];

    return (
      <div className="slds-progress slds-progress_shade">
        <ol className="slds-progress__list">
          {steps.map((step, index) => (
            <li
              key={index}
              className={`slds-progress__item ${
                index === config.currentStep ? 'slds-is-active' : step.completed ? 'slds-is-completed' : ''
              }`}
            >
              <button className="slds-button slds-progress__marker">
                {config.showNumbers && <span className="slds-assistive-text">{index + 1}</span>}
              </button>
              {config.showLabels && (
                <div className="slds-progress__item_content slds-text-body_small">
                  {step.label}
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    );
  };

  return (
    <div className="slds-card" style={{ height: '100%' }}>
      <div className="slds-card__header slds-grid slds-grid_align-spread">
        <header className="slds-media slds-media_center">
          <div className="slds-media__body">
            <h2 className="slds-card__header-title">
              <span className="slds-text-heading_small">Live Preview</span>
            </h2>
          </div>
        </header>
        <div className="slds-no-flex">
          <div className="slds-button-group" role="group">
            <button
              className={`slds-button slds-button_neutral ${viewport === 'mobile' ? 'slds-is-selected' : ''}`}
              onClick={() => setViewport('mobile')}
              title="Mobile (375px)"
            >
              📱
            </button>
            <button
              className={`slds-button slds-button_neutral ${viewport === 'tablet' ? 'slds-is-selected' : ''}`}
              onClick={() => setViewport('tablet')}
              title="Tablet (768px)"
            >
              📱
            </button>
            <button
              className={`slds-button slds-button_neutral ${viewport === 'desktop' ? 'slds-is-selected' : ''}`}
              onClick={() => setViewport('desktop')}
              title="Desktop"
            >
              🖥️
            </button>
          </div>
        </div>
      </div>
      <div
        className="slds-card__body"
        style={{
          backgroundColor: '#f3f3f3',
          minHeight: '400px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          padding: '2rem'
        }}
      >
        <div
          style={{
            width: viewportWidths[viewport],
            maxWidth: '100%',
            backgroundColor: 'white',
            padding: '1.5rem',
            borderRadius: '4px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            transition: 'width 0.3s ease'
          }}
        >
          {renderPreview()}
        </div>
      </div>
    </div>
  );
}

export default PreviewPane;
