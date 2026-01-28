// NZC IM Cookie Consent System
// Modern, GDPR-compliant, and user-friendly

class NZCIMCookieConsent {
  constructor() {
    this.consentGiven = false;
    this.preferences = {
      necessary: true,
      analytics: false,
      marketing: false,
      functional: false
    };
    this.init();
  }

  init() {
    // Check if consent already given
    const savedConsent = localStorage.getItem('nzc-im-cookie-consent');
    const savedPreferences = localStorage.getItem('nzc-im-cookie-preferences');
    
    if (savedConsent === 'given') {
      this.consentGiven = true;
      if (savedPreferences) {
        this.preferences = JSON.parse(savedPreferences);
      }
      this.applyConsent();
    } else {
      // Show consent banner after a short delay
      setTimeout(() => this.showConsentBanner(), 1000);
    }

    // Add cookie settings listener
    this.addSettingsListener();
  }

  showConsentBanner() {
    // Create consent banner
    const banner = document.createElement('div');
    banner.id = 'cookie-consent-banner';
    banner.className = 'cookie-consent-banner';
    banner.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div class="flex-1">
            <div class="flex items-center gap-2 mb-2">
              <svg class="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 4 10 4s8.268 1.943 9.542 6c-1.274 4.057-5.064 6-9.542 6S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd"/>
              </svg>
              <span class="font-semibold">Cookie Preferences</span>
            </div>
            <p class="text-sm text-gray-300">
              We use cookies to enhance your experience, analyze site traffic, and personalize content. 
              <a href="#" class="text-green-400 hover:text-green-300 underline ml-1 cookie-settings-trigger">
                Customize preferences
              </a>
            </p>
          </div>
          
          <div class="flex items-center gap-3">
            <button class="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors cookie-accept-all">
              Accept All
            </button>
            <button class="bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 rounded-lg font-medium transition-colors cookie-accept-necessary">
              Necessary Only
            </button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(banner);
    
    // Add event listeners
    banner.querySelector('.cookie-settings-trigger').addEventListener('click', (e) => {
      e.preventDefault();
      this.showSettings();
    });
    banner.querySelector('.cookie-accept-all').addEventListener('click', () => this.acceptAll());
    banner.querySelector('.cookie-accept-necessary').addEventListener('click', () => this.acceptNecessary());
  }

  showSettings() {
    // Create settings modal
    const modal = document.createElement('div');
    modal.id = 'cookie-settings-modal';
    modal.className = 'cookie-settings-modal';
    modal.innerHTML = `
      <div class="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div class="p-6 sm:p-8">
          <div class="flex items-center justify-between mb-6">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                  <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 4 10 4s8.268 1.943 9.542 6c-1.274 4.057-5.064 6-9.542 6S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd"/>
                </svg>
              </div>
              <div>
                <h2 class="text-2xl font-bold text-gray-900">Cookie Settings</h2>
                <p class="text-gray-600 text-sm">Manage your cookie preferences</p>
              </div>
            </div>
            <button onclick="this.closeSettings()" class="text-gray-400 hover:text-gray-600">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>

          <div class="space-y-6">
            <!-- Necessary Cookies -->
            <div class="border border-gray-200 rounded-lg p-4">
              <div class="flex items-center justify-between mb-3">
                <div class="flex items-center gap-3">
                  <input type="checkbox" id="necessary-cookies" checked disabled class="w-4 h-4 text-green-600 rounded focus:ring-green-500">
                  <div>
                    <label for="necessary-cookies" class="font-semibold text-gray-900">Necessary Cookies</label>
                    <p class="text-sm text-gray-600">Required for the site to function properly</p>
                  </div>
                </div>
                <span class="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Always Active</span>
              </div>
              <div class="text-sm text-gray-600 space-y-2">
                <p>• User authentication and session management</p>
                <p>• Shopping cart and payment processing</p>
                <p>• Security and fraud prevention</p>
              </div>
            </div>

            <!-- Analytics Cookies -->
            <div class="border border-gray-200 rounded-lg p-4">
              <div class="flex items-center justify-between mb-3">
                <div class="flex items-center gap-3">
                  <input type="checkbox" id="analytics-cookies" class="w-4 h-4 text-green-600 rounded focus:ring-green-500">
                  <div>
                    <label for="analytics-cookies" class="font-semibold text-gray-900">Analytics Cookies</label>
                    <p class="text-sm text-gray-600">Help us understand how visitors interact with our site</p>
                  </div>
                </div>
              </div>
              <div class="text-sm text-gray-600 space-y-2">
                <p>• Page views and user behavior tracking</p>
                <p>• Performance monitoring and error tracking</p>
                <p>• A/B testing and conversion optimization</p>
              </div>
            </div>

            <!-- Marketing Cookies -->
            <div class="border border-gray-200 rounded-lg p-4">
              <div class="flex items-center justify-between mb-3">
                <div class="flex items-center gap-3">
                  <input type="checkbox" id="marketing-cookies" class="w-4 h-4 text-green-600 rounded focus:ring-green-500">
                  <div>
                    <label for="marketing-cookies" class="font-semibold text-gray-900">Marketing Cookies</label>
                    <p class="text-sm text-gray-600">Used to deliver personalized advertisements</p>
                  </div>
                </div>
              </div>
              <div class="text-sm text-gray-600 space-y-2">
                <p>• Social media integration and sharing</p>
                <p>• Retargeting and personalized ads</p>
                <p>• Cross-site behavioral tracking</p>
              </div>
            </div>

            <!-- Functional Cookies -->
            <div class="border border-gray-200 rounded-lg p-4">
              <div class="flex items-center justify-between mb-3">
                <div class="flex items-center gap-3">
                  <input type="checkbox" id="functional-cookies" class="w-4 h-4 text-green-600 rounded focus:ring-green-500">
                  <div>
                    <label for="functional-cookies" class="font-semibold text-gray-900">Functional Cookies</label>
                    <p class="text-sm text-gray-600">Enhanced functionality and personalization</p>
                  </div>
                </div>
              </div>
              <div class="text-sm text-gray-600 space-y-2">
                <p>• Language and region preferences</p>
                <p>• Custom themes and display settings</p>
                <p>• Third-party integrations and widgets</p>
              </div>
            </div>
          </div>

          <!-- Privacy Policy Link -->
          <div class="bg-gray-50 rounded-lg p-4">
            <div class="flex items-start gap-3">
              <svg class="w-5 h-5 text-blue-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
              </svg>
              <div class="text-sm text-gray-600">
                <p class="mb-1">For more information about how we use cookies and your rights, please read our 
                  <a href="#" class="text-blue-600 hover:text-blue-800 underline">Privacy Policy</a> and 
                  <a href="#" class="text-blue-600 hover:text-blue-800 underline">Cookie Policy</a>.</p>
                <p>Your privacy is important to us. You can change your cookie preferences at any time.</p>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-col sm:flex-row gap-3 pt-6 border-t">
            <button onclick="this.savePreferences()" class="flex-1 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
              Save Preferences
            </button>
            <button onclick="this.acceptAll()" class="flex-1 bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium transition-colors">
              Accept All
            </button>
            <button onclick="this.acceptNecessary()" class="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium transition-colors">
              Necessary Only
            </button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    
    // Add event listeners
    const necessaryCheckbox = modal.querySelector('#necessary-cookies');
    const analyticsCheckbox = modal.querySelector('#analytics-cookies');
    const marketingCheckbox = modal.querySelector('#marketing-cookies');
    const functionalCheckbox = modal.querySelector('#functional-cookies');
    
    // Set initial states
    analyticsCheckbox.checked = this.preferences.analytics;
    marketingCheckbox.checked = this.preferences.marketing;
    functionalCheckbox.checked = this.preferences.functional;
    
    // Add listeners
    modal.querySelector('button[onclick*="savePreferences"]').onclick = () => this.savePreferences();
    modal.querySelector('button[onclick*="acceptAll"]').onclick = () => this.acceptAll();
    modal.querySelector('button[onclick*="acceptNecessary"]').onclick = () => this.acceptNecessary();
    modal.querySelector('button[onclick*="closeSettings"]').onclick = () => this.closeSettings();
  }

  acceptAll() {
    this.preferences = {
      necessary: true,
      analytics: true,
      marketing: true,
      functional: true
    };
    this.saveConsent();
    this.hideConsentBanner();
    this.closeSettings();
    this.showNotification('All cookies accepted. You can change preferences anytime.', 'success');
  }

  acceptNecessary() {
    this.preferences = {
      necessary: true,
      analytics: false,
      marketing: false,
      functional: false
    };
    this.saveConsent();
    this.hideConsentBanner();
    this.closeSettings();
    this.showNotification('Only necessary cookies accepted. Some features may be limited.', 'info');
  }

  savePreferences() {
    // Get current checkbox states
    const modal = document.getElementById('cookie-settings-modal');
    if (modal) {
      this.preferences.analytics = modal.querySelector('#analytics-cookies').checked;
      this.preferences.marketing = modal.querySelector('#marketing-cookies').checked;
      this.preferences.functional = modal.querySelector('#functional-cookies').checked;
    }
    
    this.saveConsent();
    this.hideConsentBanner();
    this.closeSettings();
    this.showNotification('Cookie preferences saved successfully!', 'success');
  }

  saveConsent() {
    this.consentGiven = true;
    localStorage.setItem('nzc-im-cookie-consent', 'given');
    localStorage.setItem('nzc-im-cookie-preferences', JSON.stringify(this.preferences));
    localStorage.setItem('nzc-im-cookie-consent-date', new Date().toISOString());
    this.applyConsent();
  }

  applyConsent() {
    // Apply consent to actual cookie usage
    if (this.preferences.analytics) {
      this.enableAnalytics();
    } else {
      this.disableAnalytics();
    }
    
    if (this.preferences.marketing) {
      this.enableMarketing();
    } else {
      this.disableMarketing();
    }
    
    if (this.preferences.functional) {
      this.enableFunctional();
    } else {
      this.disableFunctional();
    }
  }

  enableAnalytics() {
    // Enable Google Analytics, Hotjar, etc.
    console.log('Analytics cookies enabled');
    // Example: Load Google Analytics
    if (typeof gtag !== 'undefined') {
      gtag('consent', 'default');
      gtag('consent', 'update');
    }
  }

  disableAnalytics() {
    // Disable analytics tracking
    console.log('Analytics cookies disabled');
    // Example: Disable Google Analytics
    if (typeof gtag !== 'undefined') {
      gtag('consent', 'denied');
    }
  }

  enableMarketing() {
    // Enable marketing cookies
    console.log('Marketing cookies enabled');
    // Example: Load Facebook Pixel, Google Ads
  }

  disableMarketing() {
    // Disable marketing cookies
    console.log('Marketing cookies disabled');
  }

  enableFunctional() {
    // Enable functional cookies
    console.log('Functional cookies enabled');
    // Example: Load third-party widgets
  }

  disableFunctional() {
    // Disable functional cookies
    console.log('Functional cookies disabled');
  }

  hideConsentBanner() {
    const banner = document.getElementById('cookie-consent-banner');
    if (banner) {
      banner.style.transform = 'translateY(100%)';
      setTimeout(() => {
        document.body.removeChild(banner);
      }, 300);
    }
  }

  closeSettings() {
    const modal = document.getElementById('cookie-settings-modal');
    if (modal) {
      document.body.removeChild(modal);
    }
  }

  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-0 transition-all duration-300`;
    
    const colors = {
      success: 'bg-green-600 text-white',
      error: 'bg-red-600 text-white',
      info: 'bg-blue-600 text-white',
      warning: 'bg-yellow-600 text-white'
    };
    
    notification.className += ` ${colors[type]}`;
    notification.innerHTML = `
      <div class="flex items-center gap-2">
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
        </svg>
        <span>${message}</span>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.transform = 'translateX(400px)';
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  }

  addSettingsListener() {
    // Add cookie settings link to footer
    const footer = document.querySelector('.footer');
    if (footer) {
      const settingsLink = document.createElement('a');
      settingsLink.href = '#';
      settingsLink.className = 'text-gray-400 hover:text-white transition-colors';
      settingsLink.innerHTML = 'Cookie Settings';
      settingsLink.onclick = (e) => {
        e.preventDefault();
        this.showSettings();
      };
      
      const footerRight = footer.querySelector('.footer-right');
      if (footerRight) {
        footerRight.appendChild(settingsLink);
      }
    }
  }

  // Public method to check consent
  hasConsent(category) {
    return this.consentGiven && this.preferences[category];
  }

  // Public method to update preferences
  updatePreferences(newPreferences) {
    this.preferences = { ...this.preferences, ...newPreferences };
    this.saveConsent();
    this.applyConsent();
  }
}

// Initialize cookie consent system
document.addEventListener('DOMContentLoaded', () => {
  window.NZCIMCookieConsent = new NZCIMCookieConsent();
});

// Export for external use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = NZCIMCookieConsent;
}
