import { useState } from 'react';
import ComponentLibrary from './ComponentLibrary';
import ConfigPanel from './ConfigPanel';
import PreviewPane from './PreviewPane';

function CheckoutConfigurator() {
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [componentConfig, setComponentConfig] = useState({});

  const handleSelectComponent = (component) => {
    setSelectedComponent(component);
    setComponentConfig(component.defaultConfig);
  };

  const handleConfigChange = (newConfig) => {
    setComponentConfig(newConfig);
  };

  return (
    <div className="slds-m-around_medium">
      <div className="slds-page-header slds-m-bottom_medium">
        <div className="slds-page-header__row">
          <div className="slds-page-header__col-title">
            <div className="slds-media">
              <div className="slds-media__body">
                <div className="slds-page-header__name">
                  <div className="slds-page-header__name-title">
                    <h1>
                      <span className="slds-page-header__title slds-truncate" title="Checkout Configurator">
                        Checkout Configurator
                      </span>
                    </h1>
                  </div>
                </div>
                <p className="slds-page-header__name-meta">
                  Build and preview your checkout components
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="slds-grid slds-wrap slds-grid_pull-padded">
        <div className="slds-col slds-size_1-of-1 slds-medium-size_1-of-4 slds-p-horizontal_small slds-m-bottom_medium">
          <ComponentLibrary
            onSelectComponent={handleSelectComponent}
            selectedComponentId={selectedComponent?.id}
          />
        </div>

        <div className="slds-col slds-size_1-of-1 slds-medium-size_1-of-4 slds-p-horizontal_small slds-m-bottom_medium">
          <ConfigPanel
            component={selectedComponent}
            config={componentConfig}
            onConfigChange={handleConfigChange}
          />
        </div>

        <div className="slds-col slds-size_1-of-1 slds-medium-size_1-of-2 slds-p-horizontal_small slds-m-bottom_medium">
          <PreviewPane
            component={selectedComponent}
            config={componentConfig}
          />
        </div>
      </div>
    </div>
  );
}

export default CheckoutConfigurator;
