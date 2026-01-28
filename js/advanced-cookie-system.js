// NZC IM Advanced Cookie System
// Professional, feature-rich and compliant with multi-language support

class NZCIMAdvancedCookieSystem {
  constructor() {
    this.consentGiven = false;
    this.preferences = {
      necessary: true,
      analytics: false,
      marketing: false,
      functional: false,
      personalization: false
    };
    this.banner = null;
    this.modal = null;
    this.isDevelopment = this.detectDevelopmentMode();
    this.currentLanguage = this.detectLanguage();
    this.init();
  }

  detectLanguage() {
    // Get current language from global translations
    if (typeof currentLang !== 'undefined') {
      console.log('🍪 Using site language:', currentLang);
      return currentLang;
    }
    
    // Fallback to browser language
    const browserLang = navigator.language.split('-')[0];
    const supportedLangs = ['en', 'tr', 'de', 'es', 'it'];
    const detectedLang = supportedLangs.includes(browserLang) ? browserLang : 'en';
    
    console.log('🍪 Browser language detected:', detectedLang);
    return detectedLang;
  }

  detectDevelopmentMode() {
    return window.location.hostname === 'localhost' || 
           window.location.hostname === '127.0.0.1' || 
           window.location.hostname.includes('file://') ||
           window.location.port === '8080';
  }

  // Multi-language translations
  getTranslations() {
    return {
      en: {
        title: 'Cookie Preferences',
        description: 'We use cookies to enhance your experience and improve our site.',
        acceptAll: 'Accept All',
        necessaryOnly: 'Necessary Only',
        customize: 'Customize',
        close: 'Close',
        settingsTitle: 'Cookie Settings',
        settingsDescription: 'Select your cookie preferences to personalize your site experience.',
        categories: {
          necessary: {
            title: 'Necessary Cookies',
            description: 'Required for the site to function properly. Cannot be disabled.',
            status: 'Active'
          },
          analytics: {
            title: 'Analytics and Performance Cookies',
            description: 'Site usage statistics, performance data and error tracking.',
            status: 'Off'
          },
          marketing: {
            title: 'Marketing Cookies',
            description: 'Advertising, social media and personalized content.',
            status: 'Off'
          },
          functional: {
            title: 'Functional Cookies',
            description: 'Theme, language preferences and personalization settings.',
            status: 'Off'
          },
          personalization: {
            title: 'Personalization Cookies',
            description: 'User profiles, favorites and personalized experiences.',
            status: 'Off'
          }
        },
        privacy: {
          title: 'Privacy Information',
          description: 'Data Security: All your cookie data is private and securely stored. Your personal information is always protected and never shared with third parties.',
          links: {
            privacyPolicy: 'Privacy Policy',
            terms: 'Terms & Conditions',
            cookiePolicy: 'Cookie Policy'
          }
        },
        buttons: {
          save: 'Save',
          cancel: 'Cancel'
        },
        notifications: {
          acceptAll: 'All cookies accepted!',
          necessaryOnly: 'Only necessary cookies accepted.',
          settingsSaved: 'Cookie settings saved!'
        },
        continue: {
          title: 'Continue',
          description: 'Continue to site'
        }
      },
      tr: {
        title: 'Çerez Tercihleri',
        description: 'Site deneyiminizi kişiselleştirmek ve iyileştirmek için çerezleri kullanıyoruz.',
        acceptAll: 'Tümünü Kabul Et',
        necessaryOnly: 'Sadecece Zorunlular',
        customize: 'Özelleştir',
        close: 'Kapat',
        settingsTitle: 'Çerez Ayarları',
        settingsDescription: 'Site deneyiminizi kişiselleştirmek için çerez tercihlerinizi seçin.',
        categories: {
          necessary: {
            title: 'Gerekli Zorunlu Çerezler',
            description: 'Site\'nin temel işlevişi için zorunludur. Devre dışı bırakılamaz.',
            status: 'Aktif'
          },
          analytics: {
            title: 'Analitik ve Performans Çerezleri',
            description: 'Site kullanım istatistikleri, performans verileri ve hata takibi.',
            status: 'Kapalı'
          },
          marketing: {
            title: 'Pazarlama Çerezleri',
            description: 'Reklam, sosyal medya ve kişiselleştirilmiş içerikler.',
            status: 'Kapalı'
          },
          functional: {
            title: 'İşlevsel Çerezleri',
            description: 'Tema, dil tercihleri ve kişiselleştirme ayarları.',
            status: 'Kapalı'
          },
          personalization: {
            title: 'Kişiselleştirme Çerezleri',
            description: 'Kullanıcı profili, favoriler ve kişiselleştirilmiş deneyimler.',
            status: 'Kapalı'
          }
        },
        privacy: {
          title: 'Gizlilik Bilgileri',
          description: 'Veri Güvenliği: Tüm çerez verileriniz gizlidir ve güvenli bir şekilde saklanır. Kişisel bilgileriniz asla korunur ve üçüncü taraflarla paylaşılmaz.',
          links: {
            privacyPolicy: 'Gizlilik Politikası',
            terms: 'Kullanım Şartları',
            cookiePolicy: 'Çerez Politikası'
          }
        },
        buttons: {
          save: 'Kaydet',
          cancel: 'İptal'
        },
        notifications: {
          acceptAll: 'Tüm çerezler kabul edildi!',
          necessaryOnly: 'Sadecece zorunlu çerezleri kabul edildi.',
          settingsSaved: 'Çerez ayarları kaydedildi!'
        },
        continue: {
          title: 'Sımdık',
          description: 'Devam etmeye devam et'
        }
      },
      de: {
        title: 'Cookie-Präferenzen',
        description: 'Wir verwenden Cookies, um Ihr Erlebnis zu verbessern und unsere Site zu optimieren.',
        acceptAll: 'Alle Akzeptieren',
        necessaryOnly: 'Nur Notwendige',
        customize: 'Anpassen',
        close: 'Schließen',
        settingsTitle: 'Cookie-Einstellungen',
        settingsDescription: 'Wählen Sie Ihre Cookie-Präferenzen, um Ihr Site-Erlebnis zu personalisieren.',
        categories: {
          necessary: {
            title: 'Notwendige Cookies',
            description: 'Erforderlich für die ordnungsgemäße Funktion der Site. Kann nicht deaktiviert werden.',
            status: 'Aktiv'
          },
          analytics: {
            title: 'Analyse- und Performance-Cookies',
            description: 'Site-Nutzungsstatistiken, Leistungsdaten und Fehlerverfolgung.',
            status: 'Aus'
          },
          marketing: {
            title: 'Marketing-Cookies',
            description: 'Werbung, soziale Medien und personalisierte Inhalte.',
            status: 'Aus'
          },
          functional: {
            title: 'Funktionale Cookies',
            description: 'Design, Spracheinstellungen und Personalisierungseinstellungen.',
            status: 'Aus'
          },
          personalization: {
            title: 'Personalisierungs-Cookies',
            description: 'Benutzerprofile, Favoriten und personalisierte Erlebnisse.',
            status: 'Aus'
          }
        },
        privacy: {
          title: 'Datenschutz-Informationen',
          description: 'Datensicherheit: Alle Ihre Cookie-Daten sind privat und sicher gespeichert. Ihre persönlichen Informationen werden immer geschützt und niemals an Dritte weitergegeben.',
          links: {
            privacyPolicy: 'Datenschutzerklärung',
            terms: 'Nutzungsbedingungen',
            cookiePolicy: 'Cookie-Richtlinie'
          }
        },
        buttons: {
          save: 'Speichern',
          cancel: 'Abbrechen'
        },
        notifications: {
          acceptAll: 'Alle Cookies akzeptiert!',
          necessaryOnly: 'Nur notwendige Cookies akzeptiert.',
          settingsSaved: 'Cookie-Einstellungen gespeichert!'
        },
        continue: {
          title: 'Weiter',
          description: 'Weiter zur Site'
        }
      },
      es: {
        title: 'Preferencias de Cookies',
        description: 'Usamos cookies para mejorar su experiencia y optimizar nuestro sitio.',
        acceptAll: 'Aceptar Todo',
        necessaryOnly: 'Solo Necesarios',
        customize: 'Personalizar',
        close: 'Cerrar',
        settingsTitle: 'Configuración de Cookies',
        settingsDescription: 'Seleccione sus preferencias de cookies para personalizar su experiencia en el sitio.',
        categories: {
          necessary: {
            title: 'Cookies Necesarios',
            description: 'Requerido para que el sitio funcione correctamente. No se puede desactivar.',
            status: 'Activo'
          },
          analytics: {
            title: 'Cookies de Análisis y Rendimiento',
            description: 'Estadísticas de uso del sitio, datos de rendimiento y seguimiento de errores.',
            status: 'Desactivado'
          },
          marketing: {
            title: 'Cookies de Marketing',
            description: 'Publicidad, redes sociales y contenido personalizado.',
            status: 'Desactivado'
          },
          functional: {
            title: 'Cookies Funcionales',
            description: 'Tema, preferencias de idioma y configuraciones de personalización.',
            status: 'Desactivado'
          },
          personalization: {
            title: 'Cookies de Personalización',
            description: 'Perfiles de usuario, favoritos y experiencias personalizadas.',
            status: 'Desactivado'
          }
        },
        privacy: {
          title: 'Información de Privacidad',
          description: 'Seguridad de Datos: Todos sus datos de cookies son privados y se almacenan de forma segura. Su información personal siempre está protegida y nunca se comparte con terceros.',
          links: {
            privacyPolicy: 'Política de Privacidad',
            terms: 'Términos y Condiciones',
            cookiePolicy: 'Política de Cookies'
          }
        },
        buttons: {
          save: 'Guardar',
          cancel: 'Cancelar'
        },
        notifications: {
          acceptAll: '¡Todos los cookies aceptados!',
          necessaryOnly: 'Solo cookies necesarios aceptados.',
          settingsSaved: '¡Configuración de cookies guardada!'
        },
        continue: {
          title: 'Continuar',
          description: 'Continuar al sitio'
        }
      },
      it: {
        title: 'Preferenze Cookie',
        description: 'Utilizziamo i cookie per migliorare la tua esperienza e ottimizzare il nostro sito.',
        acceptAll: 'Accetta Tutto',
        necessaryOnly: 'Solo Necessari',
        customize: 'Personalizza',
        close: 'Chiudi',
        settingsTitle: 'Impostazioni Cookie',
        settingsDescription: 'Seleziona le tue preferenze cookie per personalizzare la tua esperienza sul sito.',
        categories: {
          necessary: {
            title: 'Cookie Necessari',
            description: 'Richiesto per il corretto funzionamento del sito. Non può essere disabilitato.',
            status: 'Attivo'
          },
          analytics: {
            title: 'Cookie di Analisi e Performance',
            description: 'Statistiche di utilizzo del sito, dati di performance e tracciamento errori.',
            status: 'Disattivato'
          },
          marketing: {
            title: 'Cookie di Marketing',
            description: 'Pubblicità, social media e contenuti personalizzati.',
            status: 'Disattivato'
          },
          functional: {
            title: 'Cookie Funzionali',
            description: 'Tema, preferenze di lingua e impostazioni di personalizzazione.',
            status: 'Disattivato'
          },
          personalization: {
            title: 'Cookie di Personalizzazione',
            description: 'Profili utente, preferiti ed esperienze personalizzate.',
            status: 'Disattivato'
          }
        },
        privacy: {
          title: 'Informazioni sulla Privacy',
          description: 'Sicurezza Dati: Tutti i tuoi dati cookie sono privati e archiviati in modo sicuro. Le tue informazioni personali sono sempre protette e mai condivise con terze parti.',
          links: {
            privacyPolicy: 'Politica sulla Privacy',
            terms: 'Termini e Condizioni',
            cookiePolicy: 'Politica sui Cookie'
          }
        },
        buttons: {
          save: 'Salva',
          cancel: 'Annulla'
        },
        notifications: {
          acceptAll: 'Tutti i cookie accettati!',
          necessaryOnly: 'Solo cookie necessari accettati.',
          settingsSaved: 'Impostazioni cookie salvate!'
        },
        continue: {
          title: 'Continua',
          description: 'Continua al sito'
        }
      }
    };
  }

  t(key) {
    const translations = this.getTranslations();
    const keys = key.split('.');
    let value = translations[this.currentLanguage];
    
    for (const k of keys) {
      if (value && value[k]) {
        value = value[k];
      } else {
        // Fallback to English
        value = translations.en;
        for (const k of keys) {
          if (value && value[k]) {
            value = value[k];
          } else {
            return key; // Final fallback
          }
        }
        break;
      }
    }
    
    return value;
  }

  init() {
    console.log('🍪 Advanced Cookie System Initialized');
    console.log('🔍 Development Mode:', this.isDevelopment);
    console.log('🌍 Current Language:', this.currentLanguage);
    
    // Listen for language changes
    this.setupLanguageChangeListener();
    
    // In development mode, always show for testing
    if (this.isDevelopment) {
      console.log('🚧 Development Mode - Always showing banner');
      this.clearAllCookieData();
      setTimeout(() => this.showAdvancedBanner(), 800);
      return;
    }

    // Production mode - check existing consent
    this.checkExistingConsent();
  }

  setupLanguageChangeListener() {
    // Manual refresh approach - check for language changes and refresh banner
    setInterval(() => {
      const newLang = this.detectLanguage();
      if (newLang !== this.currentLanguage) {
        console.log('🍪 Language changed from', this.currentLanguage, 'to', newLang);
        this.currentLanguage = newLang;
        
        // Simple refresh approach - recreate banner
        if (this.banner) {
          console.log('🍪 Recreating banner for new language');
          this.hideBanner();
          setTimeout(() => {
            this.showAdvancedBanner();
          }, 500);
        }
        
        // Refresh modal if open
        if (this.modal) {
          this.closeSettings();
          setTimeout(() => {
            this.showDetailedSettings();
          }, 500);
        }
      }
    }, 500); // Check every 500ms for faster response
  }

  updateBannerLanguage() {
    if (!this.banner) return;
    
    console.log('🍪 Updating banner language to:', this.currentLanguage);
    
    // Update banner content
    const titleElement = this.banner.querySelector('.cookie-title h3');
    const descElement = this.banner.querySelector('.cookie-title p');
    const acceptAllBtn = this.banner.querySelector('.cookie-accept-all span');
    const necessaryBtn = this.banner.querySelector('.cookie-necessary span');
    const customizeBtn = this.banner.querySelector('.cookie-customize span');
    const closeBtn = this.banner.querySelector('.cookie-close');
    
    if (titleElement) titleElement.textContent = this.t('title');
    if (descElement) descElement.textContent = this.t('description');
    if (acceptAllBtn) acceptAllBtn.textContent = this.t('acceptAll');
    if (necessaryBtn) necessaryBtn.textContent = this.t('necessaryOnly');
    if (customizeBtn) customizeBtn.textContent = this.t('customize');
    if (closeBtn) closeBtn.setAttribute('title', this.t('close'));
  }

  updateModalLanguage() {
    if (!this.modal) return;
    
    console.log('🍪 Updating modal language to:', this.currentLanguage);
    
    // Update modal content
    const modalTitle = this.modal.querySelector('.cookie-modal-title h2');
    const modalDesc = this.modal.querySelector('.cookie-modal-title p');
    const saveBtn = this.modal.querySelector('.cookie-save span');
    const cancelBtn = this.modal.querySelector('.cookie-cancel span');
    
    if (modalTitle) modalTitle.textContent = this.t('settingsTitle');
    if (modalDesc) modalDesc.textContent = this.t('settingsDescription');
    if (saveBtn) saveBtn.textContent = this.t('buttons.save');
    if (cancelBtn) cancelBtn.textContent = this.t('buttons.cancel');
    
    // Update categories
    const categories = ['necessary', 'analytics', 'marketing', 'functional', 'personalization'];
    categories.forEach(cat => {
      const catTitle = this.modal.querySelector(`#${cat}-toggle`).closest('.cookie-category').querySelector('.category-info h4');
      const catDesc = this.modal.querySelector(`#${cat}-toggle`).closest('.cookie-category').querySelector('.category-info p');
      const catStatus = this.modal.querySelector(`#${cat}-toggle`).closest('.category-toggle').querySelector('.toggle-label');
      
      if (catTitle) catTitle.textContent = this.t(`categories.${cat}.title`);
      if (catDesc) catDesc.textContent = this.t(`categories.${cat}.description`);
      if (catStatus) {
        const isChecked = this.modal.querySelector(`#${cat}-toggle`).checked;
        catStatus.textContent = isChecked ? this.t('categories.necessary.status') : this.t('categories.analytics.status');
      }
    });
    
    // Update privacy section
    const privacyTitle = this.modal.querySelector('.privacy-header h4');
    const privacyDesc = this.modal.querySelector('.privacy-content p');
    const privacyLinks = this.modal.querySelectorAll('.privacy-links a');
    
    if (privacyTitle) privacyTitle.textContent = this.t('privacy.title');
    if (privacyDesc) privacyDesc.textContent = this.t('privacy.description');
    if (privacyLinks.length >= 3) {
      privacyLinks[0].textContent = this.t('privacy.links.privacyPolicy');
      privacyLinks[1].textContent = this.t('privacy.links.terms');
      privacyLinks[2].textContent = this.t('privacy.links.cookiePolicy');
    }
  }

  clearAllCookieData() {
    localStorage.removeItem('nzc-im-cookie-consent');
    localStorage.removeItem('nzc-im-cookie-preferences');
    localStorage.removeItem('nzc-im-cookie-dismissed');
    localStorage.removeItem('nzc-im-cookie-date');
    console.log('🧹 All cookie data cleared');
  }

  checkExistingConsent() {
    const savedConsent = localStorage.getItem('nzc-im-cookie-consent');
    
    if (savedConsent === 'given') {
      console.log('✅ Existing consent found');
      this.consentGiven = true;
      const savedPreferences = localStorage.getItem('nzc-im-cookie-preferences');
      if (savedPreferences) {
        this.preferences = JSON.parse(savedPreferences);
      }
      this.applyConsent();
    } else {
      console.log('📋 No consent found, showing banner');
      setTimeout(() => this.showAdvancedBanner(), 1500);
    }
  }

  showAdvancedBanner() {
    // Remove any existing banner
    if (this.banner) {
      this.banner.remove();
    }

    // Create advanced banner
    this.banner = document.createElement('div');
    this.banner.id = 'nzc-advanced-cookie-banner';
    
    // Development mode indicator
    const devIndicator = this.isDevelopment ? 
      '<div class="dev-indicator">🚧 DEVELOPMENT MODE</div>' : '';
    
    this.banner.innerHTML = `
      ${devIndicator}
      <div class="cookie-banner-container">
        <div class="cookie-banner-header">
          <div class="cookie-icon">
            <svg width="32" height="32" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10 10-4.48 10-10S17.52 2 12 2zM12 4v1.5M12 6.5v1.5M6 12H18M6 9h12"/>
            </svg>
          </div>
          <div class="cookie-title">
            <h3>${this.t('title')}</h3>
            <p>${this.t('description')}</p>
          </div>
        </div>
        
        <div class="cookie-banner-body">
          <div class="cookie-info">
            <div class="cookie-info-item">
              <span class="cookie-info-icon">📊</span>
              <div class="cookie-info-text">
                <strong>${this.t('categories.analytics.title')}</strong>
                <span>${this.t('categories.analytics.description')}</span>
              </div>
            </div>
          </div>
          
          <div class="cookie-banner-actions">
            <button class="cookie-btn cookie-accept-all" onclick="this.acceptAll()">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2V9z" clip-rule="evenodd"/>
              </svg>
              <span>${this.t('acceptAll')}</span>
            </button>
            <button class="cookie-btn cookie-necessary" onclick="this.acceptNecessary()">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path fill-rule="evenodd" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" clip-rule="evenodd"/>
              </svg>
              <span>${this.t('necessaryOnly')}</span>
            </button>
            <button class="cookie-btn cookie-customize" onclick="this.showDetailedSettings()">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path fill-rule="evenodd" d="M11.49 3.17c-.38-.36-.83-.36-1.2 0-.37.36-.76.36-1.2 0l-6.53 6.54c-.39.38-.39 1.02-.39 1.41 0l5.85-5.85c.37-.36.37-.99.37-1.36 0l-6.52 6.52c-.39.39-1.02.39-1.41 0L2.12 2.12c-.39.39-.39 1.02-.39 1.41 0l5.85-5.86c.39-.38.39-1.01.39-1.4 0L11.49 3.17zM12 6.9l-2.83 2.83c-.39.39-1.02.39-1.41 0L5.76 6.76c-.39.39-.39 1.02-.39 1.41 0L12 6.9zm-1.41 1.41L6.88 12.08c-.39.39-.39 1.02-.39 1.41 0L12 8.41l2.12 2.12c.39.39.39 1.02.39 1.41 0l-2.12-2.12z" clip-rule="evenodd"/>
              </svg>
              <span>${this.t('customize')}</span>
            </button>
          </div>
          
          <button class="cookie-close" onclick="this.dismissBanner()" title="${this.t('close')}">
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
              <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 011.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
            </svg>
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(this.banner);
    console.log('🍪 Advanced cookie banner added to DOM with language:', this.currentLanguage);
    
    // Auto-hide after specified time
    const autoHideTime = this.isDevelopment ? 8000 : 15000;
    this.hideTimeout = setTimeout(() => {
      console.log('🍪 Auto-hiding banner after ' + (autoHideTime/1000) + ' seconds');
      this.dismissBanner();
    }, autoHideTime);
  }

  showDetailedSettings() {
    // Remove any existing modal
    if (this.modal) {
      this.modal.remove();
    }

    // Create detailed settings modal
    this.modal = document.createElement('div');
    this.modal.id = 'nzc-advanced-cookie-modal';
    this.modal.innerHTML = `
      <div class="cookie-modal-overlay" onclick="this.closeSettings()"></div>
      <div class="cookie-modal-content">
        <div class="cookie-modal-header">
          <div class="cookie-modal-title">
            <h2>Çerez Ayarları</h2>
            <p>Site deneyiminizi kişiselleştirmek için çerez tercihlerinizi seçin.</p>
          </div>
          <button class="cookie-modal-close" onclick="this.closeSettings()">×</button>
        </div>
        
        <div class="cookie-modal-body">
          <!-- Necessary Cookies -->
          <div class="cookie-category">
            <div class="category-header">
              <div class="category-icon necessary-icon">
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10 10-4.48 10-10S17.52 2 12 2zM12 4v1.5M12 6.5v1.5M6 12H18M6 9h12"/>
                </svg>
              </div>
              <div class="category-info">
                <h4>Gerekli Zorunlu Çerezler</h4>
                <p>Site'nin temel işlevişi için zorunludur. Devre dışı bırakılamaz.</p>
              </div>
            </div>
            <div class="category-toggle">
              <label class="toggle-switch">
                <input type="checkbox" checked disabled>
                <span class="toggle-slider"></span>
              </label>
              <span class="toggle-label">Aktif</span>
            </div>
          </div>

          <!-- Analytics Cookies -->
          <div class="cookie-category">
            <div class="category-header">
              <div class="category-icon analytics-icon">
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002 2V9zm2-6V9a2 2 0 10-2H9a2 2 0 00-2-2zm0 10a2 2 0 100-4 2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                </svg>
              </div>
              <div class="category-info">
                <h4>Analitik ve Performans Çerezleri</h4>
                <p>Site kullanım istatistikleri, performans verileri ve hata takibi.</p>
              </div>
            </div>
            <div class="category-toggle">
              <label class="toggle-switch">
                <input type="checkbox" id="analytics-toggle">
                <span class="toggle-slider"></span>
              </label>
              <span class="toggle-label">Kapalı</span>
            </div>
          </div>

          <!-- Marketing Cookies -->
          <div class="cookie-category">
            <div class="category-header">
              <div class="category-icon marketing-icon">
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13 10V8H7v2H6v2h7v2zM13 16v-2h-2v2h2zM13 12v-2h-2v2h2zM13 4V2h-2v2h2z"/>
                </svg>
              </div>
              <div class="category-info">
                <h4>Pazarlama Çerezleri</h4>
                <p>Reklam, sosyal medya ve kişiselleştirilmiş içerikler.</p>
              </div>
            </div>
            <div class="category-toggle">
              <label class="toggle-switch">
                <input type="checkbox" id="marketing-toggle">
                <span class="toggle-slider"></span>
              </label>
              <span class="toggle-label">Kapalı</span>
            </div>
          </div>

          <!-- Functional Cookies -->
          <div class="cookie-category">
            <div class="category-header">
              <div class="category-icon functional-icon">
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10 10-4.48 10-10S17.52 2 12 2zM12 4v1.5M12 6.5v1.5M6 12H18M6 9h12"/>
                </svg>
              </div>
              <div class="category-info">
                <h4>İşlevsel Çerezleri</h4>
                <p>Tema, dil tercihleri ve kişiselleştirme ayarları.</p>
              </div>
            </div>
            <div class="category-toggle">
              <label class="toggle-switch">
                <input type="checkbox" id="functional-toggle">
                <span class="toggle-slider"></span>
              </label>
              <span class="toggle-label">Kapalı</span>
            </div>
          </div>

          <!-- Personalization Cookies -->
          <div class="category">
            <div class="category-header">
              <div class="category-icon personalization-icon">
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10 10-4.48 10-10S17.52 2 12 2zM12 4v1.5M12 6.5v1.5M6 12H18M6 9h12"/>
                </svg>
              </div>
              <div class="category-info">
                <h4>Kişiselleştirme Çerezleri</h4>
                <p>Kullanıcı profili, favoriler ve kişiselleştirilmiş deneyimler.</p>
              </div>
            </div>
            <div class="category-toggle">
              <label class="toggle-switch">
                <input type="checkbox" id="personalization-toggle">
                  <span class="toggle-slider"></span>
              </label>
              <span class="toggle-label">Kapalı</span>
            </div>
          </div>

          <!-- Privacy Information -->
          <div class="cookie-privacy-section">
            <div class="privacy-header">
              <h4>Gizlilik Bilgileri</h4>
            </div>
            <div class="privacy-content">
              <p>
                <strong>Veri Güvenliği:</strong> Tüm çerez verileriniz gizlidir ve güvenli bir şekilde saklanır.
                Kişisel bilgileriniz asla korunur ve üçüncü taraflarla paylaşılmaz.
              </p>
              <div class="privacy-links">
                <a href="#" class="privacy-link">Gizlilik Politikası</a>
                <a href="#" class="terms-link">Kullanım Şartları</a>
                <a href="#" class="cookie-policy-link">Çerez Politikası</a>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="cookie-modal-footer">
            <button class="cookie-btn cookie-save" onclick="this.saveSettings()">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010-1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414 1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
              <span>Kaydet</span>
            </button>
            <button class="cookie-btn cookie-cancel" onclick="this.closeSettings()">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path fill-rule="evenodd" d="M4.293 5.293a1 1 0 011.414 0L10 10.586l4.293-4.293a1 1 0 011.414-1.414L10 12.586l-4.293 4.293a1 1 0 01-1.414 0z" clip-rule="rule="evenodd"/>
              </svg>
              <span>İptal</span>
            </button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(this.modal);
    
    // Set initial states
    document.getElementById('analytics-toggle').checked = this.preferences.analytics;
    document.getElementById('marketing-toggle').checked = this.preferences.marketing;
    document.getElementById('functional-toggle').checked = this.preferences.functional;
    document.getElementById('personalization-toggle').checked = this.preferences.personalization;
    
    // Add event listeners
    this.addModalEventListeners();
    
    console.log('🍪 Detailed settings modal opened');
  }

  addModalEventListeners() {
    // Save button
    const saveBtn = this.modal.querySelector('.cookie-save');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => this.saveSettings());
    }
    
    // Cancel button
    const cancelBtn = this.modal.querySelector('.cookie-cancel');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => this.closeSettings());
    }
    
    // Overlay click
    const overlay = this.modal.querySelector('.cookie-modal-overlay');
    if (overlay) {
      overlay.addEventListener('click', () => this.closeSettings());
    }
    
    // Prevent modal close when clicking inside content
    const content = this.modal.querySelector('.cookie-modal-content');
    if (content) {
      content.addEventListener('click', (e) => {
        e.stopPropagation();
      });
    }
    
    // Toggle switches
    const toggles = this.modal.querySelectorAll('.toggle-switch input[type="checkbox"]');
    toggles.forEach(toggle => {
      toggle.addEventListener('change', (e) => {
        const label = e.target.closest('.category-toggle').querySelector('.toggle-label');
        if (label) {
          label.textContent = e.target.checked ? 'Açık' : 'Kapalı';
        }
      });
    });
  }

  acceptAll() {
    console.log('✅ Accepting all cookies');
    this.preferences = {
      necessary: true,
      analytics: true,
      marketing: true,
      functional: true,
      personalization: true
    };
    this.saveConsent();
    this.hideBanner();
    this.closeSettings();
    this.showNotification(this.t('notifications.acceptAll'), 'success');
  }

  acceptNecessary() {
    console.log('🔒 Accepting only necessary cookies');
    this.preferences = {
      necessary: true,
      analytics: false,
      marketing: false,
      functional: false,
      personalization: false
    };
    this.saveConsent();
    this.hideBanner();
    this.closeSettings();
    this.showNotification(this.t('notifications.necessaryOnly'), 'info');
  }

  saveSettings() {
    console.log('💾 Saving cookie preferences');
    
    // Get current states
    const analyticsToggle = document.getElementById('analytics-toggle');
    const marketingToggle = document.getElementById('marketing-toggle');
    const functionalToggle = document.getElementById('functional-toggle');
    const personalizationToggle = document.getElementById('personalization-toggle');
    
    if (analyticsToggle) {
      this.preferences.analytics = analyticsToggle.checked;
    }
    if (marketingToggle) {
      this.preferences.marketing = marketingToggle.checked;
    }
    if (functionalToggle) {
      this.preferences.functional = functionalToggle.checked;
    }
    if (personalizationToggle) {
      this.preferences.personalization = personalizationToggle.checked;
    }
    
    this.saveConsent();
    this.closeSettings();
    this.showNotification(this.t('notifications.settingsSaved'), 'success');
  }

  saveConsent() {
    console.log('💾 Saving consent to localStorage');
    this.consentGiven = true;
    localStorage.setItem('nzc-im-cookie-consent', 'given');
    localStorage.setItem('nzc-im-cookie-preferences', JSON.stringify(this.preferences));
    localStorage.setItem('nzc-im-cookie-date', new Date().toISOString());
    this.applyConsent();
  }

  applyConsent() {
    console.log('🔄 Applying cookie preferences');
    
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
    
    if (this.preferences.personalization) {
      this.enablePersonalization();
    } else {
      this.disablePersonalization();
    }
  }

  enableAnalytics() {
    console.log('📊 Analytics cookies enabled');
    // Example: Load Google Analytics
    if (typeof gtag !== 'undefined') {
      gtag('consent', 'default');
      gtag('consent', 'update');
    }
  }

  disableAnalytics() {
    console.log('📊 Analytics cookies disabled');
    // Example: Disable Google Analytics
    if (typeof gtag !== 'undefined') {
      gtag('consent', 'denied');
    }
  }

  enableMarketing() {
    console.log('📢 Marketing cookies enabled');
    // Example: Load Facebook Pixel
  }

  disableMarketing() {
    console.log('📢 Marketing cookies disabled');
    // Example: Disable Facebook Pixel
  }

  enableFunctional() {
    console.log('⚙️ Functional cookies enabled');
    // Example: Load personalization features
  }

  disableFunctional() {
    console.log('⚙️ Functional cookies disabled');
    // Example: Disable personalization features
  }

  enablePersonalization() {
    console.log('👤 Personalization cookies enabled');
    // Example: Load user preferences
  }

  disablePersonalization() {
    console.log('👤 Personalization cookies disabled');
    // Example: Reset user preferences
  }

  hideBanner() {
    if (this.banner) {
      console.log('🍪 Hiding cookie banner');
      this.banner.style.opacity = '0';
      this.banner.style.transform = 'translateY(100%)';
      setTimeout(() => {
        if (this.banner && this.banner.parentNode) {
          document.body.removeChild(this.banner);
          this.banner = null;
        }
      }, 300);
    }
    
    // Clear auto-hide timeout
    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
      this.hideTimeout = null;
    }
    
    // In development mode, show continue option
    if (this.isDevelopment) {
      setTimeout(() => {
        this.showContinueOption();
      }, 2000);
    }
  }

  showContinueOption() {
    // Create continue option
    const continueDiv = document.createElement('div');
    continueDiv.id = 'cookie-continue-option';
    continueDiv.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: #fbbf24;
      color: #111827;
      padding: 12px 20px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(251, 191, 36, 0.3);
      z-index: 10000;
      font-family: 'Inter', sans-serif;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
      animation: slideUp 0.3s ease-out;
    `;
    continueDiv.innerHTML = `
      <div style="display: flex; align-items: center; gap: 8px;">
        <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2V9z" clip-rule="evenodd"/>
        </svg>
        </div>
        <div>
          <strong>${this.t('continue.title')}</strong>
          <div style="font-size: 12px; opacity: 0.9;">${this.t('continue.description')}</div>
        </div>
      </div>
    `;
    
    document.body.appendChild(continueDiv);
    
    // Auto-hide after 8 seconds
    setTimeout(() => {
      if (continueDiv && continueDiv.parentNode) {
        continueDiv.style.opacity = '0';
        setTimeout(() => {
          if (continueDiv && continueDiv.parentNode) {
            document.body.removeChild(continueDiv);
          }
        }, 300);
      }
    }, 8000);
    
    // Click to continue
    continueDiv.addEventListener('click', () => {
      this.dismissBanner();
    });
    
    console.log('🍪 Continue option added with language:', this.currentLanguage, '- 8 seconds auto-hide');
  }

  dismissBanner() {
    this.hideBanner();
    localStorage.setItem('nzc-im-cookie-dismissed', 'true');
    console.log('🍪 Banner dismissed by user');
  }

  closeSettings() {
    if (this.modal) {
      console.log('🍪 Closing settings modal');
      this.modal.style.opacity = '0';
      this.modal.style.transform = 'scale(0.95)';
      setTimeout(() => {
        if (this.modal && this.modal.parentNode) {
          document.body.removeChild(this.modal);
          this.modal = null;
        }
      }, 200);
    }
  }

  showNotification(message, type = 'info') {
    // Create notification
    const notification = document.createElement('div');
    notification.className = `nzc-cookie-notification nzc-notification-${type}`;
    notification.innerHTML = `
      <div class="notification-content">
        <div class="notification-icon">
          <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2V9z" clip-rule="evenodd"/>
          </svg>
        </div>
        <div class="notification-text">
          <strong>${message}</strong>
        </div>
        <button class="notification-close" onclick="this.hideNotification(this)">
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M4.293 5.293a1 1 0 011.414 0L10 10.586l4.293-4.293a1 1 0 011.414-1.414L10 12.586l-4.293 4.293a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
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
      this.showAdvancedBanner();
    }
  }

  // Public method to hide banner programmatically
  hideBanner() {
    this.hideBanner();
  }

  // Public method to show settings programmatically
  showSettings() {
    this.showDetailedSettings();
  }

  // Public method to get current preferences
  getPreferences() {
    return this.preferences;
  }

  // Public method to check if user has consent
  hasUserConsent() {
    return this.consentGiven;
  }
}

// Initialize advanced cookie system
document.addEventListener('DOMContentLoaded', () => {
  window.NZCIMAdvancedCookieSystem = new NZCIMAdvancedCookieSystem();
});

// Export for external use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = NZCIMAdvancedCookieSystem;
}
