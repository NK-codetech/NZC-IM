/*
 PASIF SERVIS
 Bu dosya şu an çalıştırılmaz.
 Gelecekte backend entegrasyonu için tutulur.
*/

// Premium Subscription Service
export class NZCIMSubscriptionService {
  static async checkSubscriptionStatus(userId) {
    try {
      const { data, error } = await supabase
        .from('subscriptions')
        .select(`
          *,
          plans (
            name,
            features,
            price,
            access_level
          )
        `)
        .eq('user_id', userId)
        .eq('status', 'active')
        .single();

      if (error && error.code === 'PGRST116') {
        // No active subscription found
        return { hasSubscription: false, plan: null };
      }

      if (error) throw error;

      return { 
        hasSubscription: true, 
        plan: data.plans,
        subscription: data
      };

    } catch (error) {
      console.error('Error checking subscription:', error);
      return { hasSubscription: false, plan: null };
    }
  }

  static async canAccessFeature(userId, feature) {
    const { hasSubscription, plan } = await this.checkSubscriptionStatus(userId);
    
    if (!hasSubscription) {
      return false;
    }

    // Check if feature is included in plan
    return plan.features.includes(feature);
  }

  static async getSubscriptionLimits(userId) {
    const { hasSubscription, plan } = await this.checkSubscriptionStatus(userId);
    
    if (!hasSubscription) {
      return {
        maxRecords: 50,
        historyDays: 30,
        reports: 'basic',
        exports: false,
        analytics: 'basic',
        benchmarking: false,
        compliance: false
      };
    }

    return {
      maxRecords: plan.max_records || 1000,
      historyDays: plan.history_days || 365,
      reports: plan.report_level || 'advanced',
      exports: plan.allow_exports || true,
      analytics: plan.analytics_level || 'advanced',
      benchmarking: plan.allow_benchmarking || true,
      compliance: plan.allow_compliance || true
    };
  }

  static async upgradeToPremium(userId, planId) {
    try {
      const { data, error } = await supabase
        .from('subscriptions')
        .insert({
          user_id: userId,
          plan_id: planId,
          status: 'active',
          start_date: new Date().toISOString(),
          end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days
          created_at: new Date().toISOString()
        })
        .select()
        .single();

      if (error) throw error;

      return { success: true, subscription: data };

    } catch (error) {
      console.error('Error upgrading subscription:', error);
      return { success: false, error };
    }
  }
}

// Premium Feature Guard
export class PremiumFeatureGuard {
  static async protectAccess(userId, feature, callback) {
    const canAccess = await NZCIMSubscriptionService.canAccessFeature(userId, feature);
    
    if (!canAccess) {
      this.showPremiumModal(feature);
      return false;
    }

    return callback();
  }

  static showPremiumModal(feature) {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
      <div class="bg-white rounded-lg p-8 max-w-md mx-4">
        <div class="text-center">
          <div class="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg class="w-8 h-8 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
          </div>
          <h3 class="text-xl font-semibold mb-2">Premium Feature</h3>
          <p class="text-gray-600 mb-6">This ${feature} is available for premium subscribers only. Upgrade your plan to access advanced analytics and reporting.</p>
          
          <div class="space-y-3 mb-6">
            <div class="text-left bg-gray-50 p-3 rounded">
              <h4 class="font-medium mb-2">Premium Features:</h4>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>✓ Industry benchmarking</li>
                <li>✓ Advanced compliance reports</li>
                <li>✓ Unlimited data history</li>
                <li>✓ Export to PDF/Excel/CSV</li>
                <li>✓ Predictive analytics</li>
                <li>✓ Priority support</li>
              </ul>
            </div>
          </div>
          
          <div class="flex gap-3">
            <button onclick="this.closest('.fixed').remove()" class="flex-1 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
              Maybe Later
            </button>
            <button onclick="upgradeToPremium()" class="flex-1 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
              Upgrade Now - $29/mo
            </button>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
  }
}

// Usage in reports.html
async function initializeReports() {
  const userId = currentUser.id;
  
  // Check if user can access advanced reports
  const canAccessReports = await NZCIMSubscriptionService.canAccessFeature(userId, 'advanced_reports');
  
  if (!canAccessReports) {
    // Show limited version
    showLimitedReportsView();
    return;
  }
  
  // Load full advanced reports
  await loadAdvancedReports();
}

function showLimitedReportsView() {
  // Hide premium features
  document.querySelectorAll('.premium-feature').forEach(el => el.classList.add('hidden'));
  
  // Show upgrade prompts
  document.querySelectorAll('.upgrade-prompt').forEach(el => el.classList.remove('hidden'));
  
  // Show basic metrics only
  updateBasicMetrics();
}
