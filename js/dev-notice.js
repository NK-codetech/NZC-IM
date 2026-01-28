// NZC IM Development Notice System
// Shows development notice on page refresh/reload

class NZCIMDevNotice {
  constructor() {
    this.notice = null;
    this.isDevelopment = this.detectDevelopmentMode();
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
    if (this.isDevelopment) {
      this.showNotice();
      this.addVisibilityToggle();
      this.addPageUnloadListener();
    }
  }

  showNotice() {
    // Create development notice
    this.notice = document.createElement('div');
    this.notice.id = 'dev-notice';
    this.notice.className = 'dev-notice';
    this.notice.innerHTML = `
      <div class="dev-notice-content">
        <div class="dev-notice-header">
          <div class="dev-notice-icon">
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2V9z" clip-rule="evenodd"/>
            </svg>
          </div>
          <div class="dev-notice-text">
            <strong>Development Mode</strong>
            <span class="dev-notice-url">${window.location.href}</span>
          </div>
        </div>
        <div class="dev-notice-body">
          <p>🚀 Site geliştirme aşamasında</p>
          <p class="dev-notice-time">Son güncelleme: ${new Date().toLocaleTimeString()}</p>
          <div class="dev-notice-actions">
            <button class="dev-notice-btn dev-accept" onclick="this.acceptNotice()">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010-1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
              <span>Anladım</span>
            </button>
            <button class="dev-notice-btn dev-dismiss" onclick="this.dismissNotice()">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
              </svg>
              <span>Gizle</span>
            </button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(this.notice);
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
      this.hideNotice();
    }, 5000);
  }

  hideNotice() {
    if (this.notice) {
      this.notice.style.transform = 'translateY(100%)';
      this.notice.style.opacity = '0';
      setTimeout(() => {
        if (this.notice && this.notice.parentNode) {
          document.body.removeChild(this.notice);
          this.notice = null;
        }
      }, 300);
    }
  }

  dismissNotice() {
    this.hideNotice();
    localStorage.setItem('nzc-im-dev-notice-dismissed', 'true');
  }

  acceptNotice() {
    this.hideNotice();
    localStorage.setItem('nzc-im-dev-notice-accepted', 'true');
  }

  addVisibilityToggle() {
    // Add keyboard shortcut to toggle notice
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.key === 'd') {
        e.preventDefault();
        if (this.notice) {
          this.hideNotice();
        } else {
          this.showNotice();
        }
      }
    });
  }

  addPageUnloadListener() {
    // Show notice briefly when page is about to unload
    window.addEventListener('beforeunload', (e) => {
      if (this.isDevelopment && !localStorage.getItem('nzc-im-dev-notice-dismissed') && !localStorage.getItem('nzc-im-dev-notice-accepted')) {
        // Briefly show notice during unload
        const tempNotice = document.createElement('div');
        tempNotice.className = 'dev-notice dev-notice-unload';
        tempNotice.innerHTML = `
          <div class="dev-notice-content">
            <div class="dev-notice-header">
              <div class="dev-notice-icon">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2V9z" clip-rule="rule="evenodd"/>
                </svg>
              </div>
              <div class="dev-notice-text">
                <strong>Değişiklikler kaydedilmedi!</strong>
              </div>
            </div>
            <div class="dev-notice-body">
              <p>💾 Sayfa yenileniyor...</p>
            </div>
          </div>
        `;
        tempNotice.style.cssText = `
          position: fixed;
          top: 20px;
          right: 20px;
          background: #fbbf24;
          color: #111827;
          padding: 12px 16px;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(251, 191, 36, 0.3);
          z-index: 99999;
          font-size: 14px;
          animation: slideIn 0.3s ease-out;
        `;
        document.body.appendChild(tempNotice);
        
        // Remove after page unload
        setTimeout(() => {
          if (tempNotice.parentNode) {
            document.body.removeChild(tempNotice);
          }
        }, 100);
      }
    });
  }

  // Public methods
  show() {
    if (this.isDevelopment) {
      this.showNotice();
    }
  }

  hide() {
    this.hideNotice();
  }

  toggle() {
    if (this.notice) {
      this.hideNotice();
    } else {
      this.showNotice();
    }
  }
}

// Initialize development notice system
document.addEventListener('DOMContentLoaded', () => {
  window.NZCIMDevNotice = new NZCIMDevNotice();
});

// Export for external use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = NZCIMDevNotice;
}
