// NZC IM Simple Cookie System
// User-friendly and compliant

class NZCIMCookieSystem {
  constructor() {
    this.consentGiven = false;
    this.preferences = {
      necessary: true,
      analytics: false,
      marketing: false
    };
    this.init();
  }

  detectDevelopmentMode() {
    // Check if we're in development mode
    return window.location.hostname === 'localhost' || 
           window.location.hostname === '127.0.0.1' || 
           window.location.hostname.includes('file://') ||
           window.location.port === '8080';
  }

  init() {
    // Debug: Check current state
    console.log('🍪 Cookie System Init - Current state:', {
      consentGiven: localStorage.getItem('nzc-im-cookie-consent'),
      preferences: localStorage.getItem('nzc-im-cookie-preferences'),
      dismissed: localStorage.getItem('nzc-im-cookie-dismissed'),
      hostname: window.location.hostname,
      isDevelopment: this.detectDevelopmentMode()
    });

    // In development mode, always show banner for testing
    if (this.detectDevelopmentMode()) {
      console.log('🍪 Development mode detected - ALWAYS showing banner for testing');
      // Clear any existing consent in development mode
      localStorage.removeItem('nzc-im-cookie-consent');
      localStorage.removeItem('nzc-im-cookie-preferences');
      localStorage.removeItem('nzc-im-cookie-dismissed');
      
      // Show banner immediately
      setTimeout(() => this.showConsentBanner(), 500);
      return;
    }

    // Production mode - check if consent already given
    const savedConsent = localStorage.getItem('nzc-im-cookie-consent');
    
    if (savedConsent === 'given') {
      console.log('🍪 Cookie consent already given, applying preferences');
      this.consentGiven = true;
      const savedPreferences = localStorage.getItem('nzc-im-cookie-preferences');
      if (savedPreferences) {
        this.preferences = JSON.parse(savedPreferences);
      }
      this.applyConsent();
    } else {
      console.log('🍪 No consent found, showing banner in 1 second');
      // Show simple consent banner after short delay
      setTimeout(() => this.showConsentBanner(), 1000);
    }
  }

  showConsentBanner() {
    console.log('🍪 Creating cookie banner...');
    
    // Remove any existing banner
    const existingBanner = document.getElementById('cookie-banner');
    if (existingBanner) {
      existingBanner.remove();
    }

    // Create simple consent banner
    const banner = document.createElement('div');
    banner.id = 'cookie-banner';
    
    // Add development mode indicator
    const devIndicator = this.detectDevelopmentMode() ? 
      '<div style="background: #fbbf24; color: #111827; padding: 4px 8px; font-size: 11px; font-weight: 600; text-align: center; border-radius: 4px 4px 0 0;">🚧 DEVELOPMENT MODE - Testing Active</div>' : '';
    
    banner.innerHTML = `
      ${devIndicator}
      <div class="cookie-banner-inner">
        <div class="cookie-banner-content">
          <div class="cookie-icon">
            <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10 10-4.48 10-10S17.52 2 12 2zM12 4v1.5M12 6.5v1.5M6 12H18M6 9h12"/>
            </svg>
          </div>
          <div class="cookie-text">
            <h4>Cookie Tercihleri</h4>
            <p>Site deneyimini iyileştirmek için çerezler kullanırız.</p>
          </div>
        </div>
        <div class="cookie-buttons">
          <button class="cookie-btn cookie-accept" onclick="this.acceptAll()">
            Tümünü Kabul Et
          </button>
          <button class="cookie-btn cookie-necessary" onclick="this.acceptNecessary()">
            Gerekli Zorunlular
          </button>
          <button class="cookie-btn cookie-settings" onclick="showDetailedSettings()">
            Detaylı Ayarlar
          </button>
        </div>
        <button class="cookie-close" onclick="this.dismissBanner()" title="Kapat">
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
            <path fill-rule="evenodd" d="M6.707 5.293a1 1 0 010-1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414 1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
          </svg>
        </button>
      </div>
    `;

    document.body.appendChild(banner);
    console.log('🍪 Cookie banner added to DOM');
    
    // In development mode, auto-hide after 5 seconds for testing
    const autoHideTime = this.detectDevelopmentMode() ? 5000 : 10000;
    
    // Auto-hide after specified time if no action
    this.hideTimeout = setTimeout(() => {
      console.log('🍪 Auto-hiding banner after ' + (autoHideTime/1000) + ' seconds');
      this.dismissBanner();
    }, autoHideTime);
  }

  showDetailedSettings() {
    // Create detailed settings modal
    const modal = document.createElement('div');
    modal.id = 'cookie-settings-modal';
    modal.innerHTML = `
      <div class="cookie-modal-overlay" onclick="this.closeSettings()"></div>
      <div class="cookie-modal-content">
        <div class="cookie-modal-header">
          <h3>Cookie Ayarları</h3>
          <button class="cookie-modal-close" onclick="this.closeSettings()">×</button>
        </div>
        <div class="cookie-modal-body">
          <div class="cookie-category">
            <div class="cookie-category-header">
              <div class="cookie-category-icon">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2a8 8 0 100-16 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2V9z" clip-rule="evenodd"/>
                </svg>
              </div>
              <div class="cookie-category-info">
                <h4>Gerekli Zorunlu</h4>
                <p>Site'nin temel işleyişi için zorunludur.</p>
              </div>
            </div>
            <div class="cookie-category-toggle">
              <label class="toggle-switch">
                <input type="checkbox" checked disabled>
                <span class="toggle-slider"></span>
              </label>
            </div>
          </div>

          <div class="cookie-category">
            <div class="cookie-category-header">
              <div class="cookie-category-icon analytics-icon">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2V9zm2-6V9a2 2 0 10-2H9a2 2 0 00-2-2zm0 10a2 2 0 100-4 2 2 0 012 0zM9 4a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2V4z"/>
                </svg>
              </div>
              <div class="cookie-category-info">
                <4>Analitik ve Performans</h4>
                <p>Site kullanım istatistikleri ve performans verileri.</p>
              </div>
            </div>
            <div class="cookie-category-toggle">
              <label class="toggle-switch">
                <input type="checkbox" id="analytics-toggle">
                <span class="toggle-slider"></span>
              </label>
            </div>
          </div>

          <div class="cookie-category">
            <div class="cookie-category-header">
              <div class="cookie-category-icon marketing-icon">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M13 10V8H7v4h6m0 10v2h6m-6-2v-2h6"/>
                </svg>
              </div>
              <div class="cookie-category-info">
                <h4>Pazarlama</h4>
                <p>Reklam ve kişiselleştirilmiş içerikler.</p>
              </div>
            </div>
            <div class="cookie-category-toggle">
              <label class="toggle-switch">
                <input type="checkbox" id="marketing-toggle">
                <span class="toggle-slider"></span>
              </label>
            </div>
          </div>

          <div class="cookie-privacy-info">
            <p>
              <strong>Gizlilik:</strong> Tüm verileriniz gizlididir. 
              <a href="#" class="privacy-link">Gizlilik Politikası</a> ve 
              <a href="#" class="terms-link">Kullanım Şartları</a>.
            </p>
          </div>

          <div class="cookie-modal-footer">
            <button class="cookie-btn cookie-save" onclick="this.saveSettings()">
              Kaydet
            </button>
            <button class="cookie-btn cookie-cancel" onclick="this.closeSettings()">
              İptal
            </button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    
    // Set initial states
    document.getElementById('analytics-toggle').checked = this.preferences.analytics;
    document.getElementById('marketing-toggle').checked = this.preferences.marketing;
    
    // Add event listeners
    modal.querySelector('.cookie-save').addEventListener('click', () => this.saveSettings());
    modal.querySelector('.cookie-cancel').addEventListener('click', () => this.closeSettings());
    modal.querySelector('.cookie-modal-overlay').addEventListener('click', () => this.closeSettings());
    
    // Prevent modal close when clicking inside content
    modal.querySelector('.cookie-modal-content').addEventListener('click', (e) => {
      e.stopPropagation();
    });
  }

  acceptAll() {
    this.preferences = {
      necessary: true,
      analytics: true,
      marketing: true
    };
    this.saveConsent();
    this.hideBanner();
    this.showNotification('Tüm çerezler kabul edildi!', 'success');
  }

  acceptNecessary() {
    this.preferences = {
      necessary: true,
      analytics: false,
      marketing: false
    };
    this.saveConsent();
    this.hideBanner();
    this.showNotification('Sadecece zorunlu çerezleri kabul edildi.', 'info');
  }

  saveSettings() {
    // Get current states
    const analyticsToggle = document.getElementById('analytics-toggle');
    const marketingToggle = document.getElementById('marketing-toggle');
    
    if (analyticsToggle) {
      this.preferences.analytics = analyticsToggle.checked;
    }
    if (marketingToggle) {
      this.preferences.marketing = marketingToggle.checked;
    }
    
    this.saveConsent();
    this.closeSettings();
    this.showNotification('Cookie ayarları kaydedildi!', 'success');
  }

  saveConsent() {
    this.consentGiven = true;
    localStorage.setItem('nzc-im-cookie-consent', 'given');
    localStorage.setItem('nzc-im-cookie-preferences', JSON.stringify(this.preferences));
    localStorage.setItem('nzc-im-cookie-date', new Date().toISOString());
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
  }

  enableAnalytics() {
    // Enable Google Analytics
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
    // Example: Load Facebook Pixel
  }

  disableMarketing() {
    // Disable marketing cookies
    console.log('Marketing cookies disabled');
    // Example: Disable Facebook Pixel
  }

  hideBanner() {
    const banner = document.getElementById('cookie-banner');
    if (banner) {
      banner.style.opacity = '0';
      banner.style.transform = 'translateY(100%)';
      setTimeout(() => {
        if (banner && banner.parentNode) {
          document.body.removeChild(banner);
        }
      }, 300);
    }
    
    // Clear auto-hide timeout
    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
      this.hideTimeout = null;
    }
  }

  dismissBanner() {
    this.hideBanner();
    localStorage.setItem('nzc-im-cookie-dismissed', 'true');
  }

  closeSettings() {
    const modal = document.getElementById('cookie-settings-modal');
    if (modal) {
      modal.style.opacity = '0';
      modal.style.transform = 'scale(0.95)';
      setTimeout(() => {
        if (modal && modal.parentNode) {
          document.body.removeChild(modal);
        }
      }, 200);
    }
  }

  showNotification(message, type = 'info') {
    // Create notification
    const notification = document.createElement('div');
    notification.className = `cookie-notification cookie-notification-${type}`;
    notification.innerHTML = `
      <div class="cookie-notification-content">
        <div class="cookie-notification-icon">
          <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2V9z" clip-rule="evenodd"/>
          </svg>
        </div>
        <div class="cookie-notification-text">
          <strong>${message}</strong>
        </div>
        <button class="cookie-notification-close" onclick="this.hideNotification(this)">
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M4.293 5.293a1 1 0 011.414 0L10 10.586l4.293-4.293a1 1 0 011.414 1.414L10 12.586l-4.293 4.293a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
          </svg>
        </button>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto-hide after 4 seconds
    setTimeout(() => {
      if (notification && notification.parentNode) {
        notification.style.opacity = '0';
        setTimeout(() => {
          if (notification && notification.parentNode) {
            document.body.removeChild(notification);
          }
        }, 300);
    }, 4000);
  }

  hideNotification(notification) {
    if (notification && notification.parentNode) {
      notification.style.opacity = '0';
      setTimeout(() => {
        if (notification && notification.parentNode) {
          document.body.removeChild(notification);
        }
      }, 300);
    }
  }

  // Public methods
  hasConsent(category) {
    return this.consentGiven && this.preferences[category];
  }

  updatePreferences(newPreferences) {
    this.preferences = { ...this.preferences, ...newPreferences };
    this.saveConsent();
    this.applyConsent();
  }

  // Public method to show banner programmatically
  showBanner() {
    if (!this.consentGiven) {
      this.showConsentBanner();
    }
  }

  // Public method to hide banner programmatically
  hideBanner() {
    this.hideBanner();
  }
}

// Initialize cookie system
document.addEventListener('DOMContentLoaded', () => {
  window.NZCIMCookieSystem = new NZCIMCookieSystem();
});

// Export for external use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = NZCIMCookieSystem;
}
