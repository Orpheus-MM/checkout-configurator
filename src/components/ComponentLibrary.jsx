import { useState, useEffect } from 'react';

function ComponentLibrary({ onSelectComponent, selectedComponentId }) {
  const [components, setComponents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/mock-data/components.json')
      .then(res => res.json())
      .then(data => {
        setComponents(data.components);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load components:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="slds-spinner_container">
        <div role="status" className="slds-spinner slds-spinner_medium">
          <span className="slds-assistive-text">Loading components</span>
          <div className="slds-spinner__dot-a"></div>
          <div className="slds-spinner__dot-b"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="slds-card">
      <div className="slds-card__header slds-grid">
        <header className="slds-media slds-media_center slds-has-flexi-truncate">
          <div className="slds-media__body">
            <h2 className="slds-card__header-title">
              <span className="slds-text-heading_small">Component Library</span>
            </h2>
          </div>
        </header>
      </div>
      <div className="slds-card__body slds-card__body_inner">
        {components.length === 0 ? (
          <div className="slds-text-align_center slds-p-vertical_large">
            <p className="slds-text-body_regular slds-text-color_weak">
              No components available
            </p>
          </div>
        ) : (
          <ul className="slds-has-dividers_bottom-space">
            {components.map(component => (
              <li
                key={component.id}
                className="slds-item slds-p-vertical_small"
              >
                <article
                  className={`slds-tile slds-media ${
                    selectedComponentId === component.id ? 'slds-is-selected' : ''
                  }`}
                  style={{ cursor: 'pointer' }}
                  onClick={() => onSelectComponent(component)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectComponent(component);
                    }
                  }}
                  aria-pressed={selectedComponentId === component.id}
                >
                  <div className="slds-media__figure">
                    <span
                      className="slds-icon_container slds-icon-utility-checkout"
                      title={component.name}
                    >
                      <svg
                        className="slds-icon slds-icon_small"
                        aria-hidden="true"
                      >
                        <use xlinkHref="/assets/icons/utility-sprite/svg/symbols.svg#add"></use>
                      </svg>
                    </span>
                  </div>
                  <div className="slds-media__body">
                    <div className="slds-tile__title slds-truncate">
                      <h3 className="slds-text-heading_small">{component.name}</h3>
                    </div>
                    <div className="slds-tile__detail">
                      <p className="slds-text-body_small slds-text-color_weak">
                        {component.description}
                      </p>
                    </div>
                    {component.category && (
                      <div className="slds-m-top_x-small">
                        <span className="slds-badge slds-badge_lightest">
                          {component.category}
                        </span>
                      </div>
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default ComponentLibrary;
