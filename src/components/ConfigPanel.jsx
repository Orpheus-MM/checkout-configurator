function ConfigPanel({ component, config, onConfigChange }) {
  if (!component) {
    return (
      <div className="slds-card">
        <div className="slds-card__body slds-card__body_inner">
          <div className="slds-text-align_center slds-p-vertical_x-large">
            <p className="slds-text-body_regular slds-text-color_weak">
              Select a component to configure
            </p>
          </div>
        </div>
      </div>
    );
  }

  const handleChange = (fieldName, value) => {
    onConfigChange({
      ...config,
      [fieldName]: value
    });
  };

  const renderField = (field) => {
    const value = config[field.name] ?? component.defaultConfig[field.name];

    switch (field.type) {
      case 'text':
        return (
          <div key={field.name} className="slds-form-element slds-m-bottom_medium">
            <label className="slds-form-element__label" htmlFor={`field-${field.name}`}>
              {field.required && <abbr className="slds-required" title="required">*</abbr>}
              {field.label}
            </label>
            <div className="slds-form-element__control">
              <input
                type="text"
                id={`field-${field.name}`}
                className="slds-input"
                placeholder={field.placeholder}
                value={value || ''}
                onChange={(e) => handleChange(field.name, e.target.value)}
              />
            </div>
            {field.description && (
              <div className="slds-form-element__help">{field.description}</div>
            )}
          </div>
        );

      case 'number':
        return (
          <div key={field.name} className="slds-form-element slds-m-bottom_medium">
            <label className="slds-form-element__label" htmlFor={`field-${field.name}`}>
              {field.label}
            </label>
            <div className="slds-form-element__control">
              <input
                type="number"
                id={`field-${field.name}`}
                className="slds-input"
                value={value || ''}
                min={field.min}
                max={field.max}
                onChange={(e) => handleChange(field.name, parseInt(e.target.value, 10))}
              />
            </div>
            {field.description && (
              <div className="slds-form-element__help">{field.description}</div>
            )}
          </div>
        );

      case 'color':
        return (
          <div key={field.name} className="slds-form-element slds-m-bottom_medium">
            <label className="slds-form-element__label" htmlFor={`field-${field.name}`}>
              {field.label}
            </label>
            <div className="slds-form-element__control slds-grid slds-grid_align-spread">
              <input
                type="color"
                id={`field-${field.name}`}
                value={value || '#000000'}
                onChange={(e) => handleChange(field.name, e.target.value)}
                style={{ width: '60px', height: '36px', border: 'none', cursor: 'pointer' }}
              />
              <input
                type="text"
                className="slds-input"
                value={value || '#000000'}
                onChange={(e) => handleChange(field.name, e.target.value)}
                style={{ width: 'calc(100% - 70px)' }}
              />
            </div>
            {field.description && (
              <div className="slds-form-element__help">{field.description}</div>
            )}
          </div>
        );

      case 'select':
        return (
          <div key={field.name} className="slds-form-element slds-m-bottom_medium">
            <label className="slds-form-element__label" htmlFor={`field-${field.name}`}>
              {field.label}
            </label>
            <div className="slds-form-element__control">
              <div className="slds-select_container">
                <select
                  id={`field-${field.name}`}
                  className="slds-select"
                  value={value || ''}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                >
                  {field.options.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        );

      case 'toggle':
        return (
          <div key={field.name} className="slds-form-element slds-m-bottom_medium">
            <div className="slds-form-element__control">
              <div className="slds-checkbox">
                <input
                  type="checkbox"
                  id={`field-${field.name}`}
                  checked={value || false}
                  onChange={(e) => handleChange(field.name, e.target.checked)}
                />
                <label className="slds-checkbox__label" htmlFor={`field-${field.name}`}>
                  <span className="slds-checkbox_faux"></span>
                  <span className="slds-form-element__label">{field.label}</span>
                </label>
              </div>
            </div>
            {field.description && (
              <div className="slds-form-element__help slds-m-left_large">{field.description}</div>
            )}
          </div>
        );

      case 'multiselect':
        return (
          <div key={field.name} className="slds-form-element slds-m-bottom_medium">
            <label className="slds-form-element__label">
              {field.label}
            </label>
            <div className="slds-form-element__control">
              {field.options.map(option => (
                <div key={option.value} className="slds-checkbox slds-m-bottom_x-small">
                  <input
                    type="checkbox"
                    id={`field-${field.name}-${option.value}`}
                    checked={(value || []).includes(option.value)}
                    onChange={(e) => {
                      const currentValues = value || [];
                      const newValues = e.target.checked
                        ? [...currentValues, option.value]
                        : currentValues.filter(v => v !== option.value);
                      handleChange(field.name, newValues);
                    }}
                  />
                  <label className="slds-checkbox__label" htmlFor={`field-${field.name}-${option.value}`}>
                    <span className="slds-checkbox_faux"></span>
                    <span className="slds-form-element__label">{option.label}</span>
                  </label>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="slds-card">
      <div className="slds-card__header slds-grid">
        <header className="slds-media slds-media_center slds-has-flexi-truncate">
          <div className="slds-media__body">
            <h2 className="slds-card__header-title">
              <span className="slds-text-heading_small">Configure: {component.name}</span>
            </h2>
          </div>
        </header>
      </div>
      <div className="slds-card__body slds-card__body_inner">
        <form>
          {component.configSchema.map(field => renderField(field))}
        </form>
      </div>
    </div>
  );
}

export default ConfigPanel;
