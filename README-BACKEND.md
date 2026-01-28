# NZC IM Backend Setup Instructions

## 🚀 Supabase Kurulumu

### 1. Supabase Projesi Oluşturun
1. [supabase.com](https://supabase.com) adresine gidin
2. Ücretsiz hesap oluşturun
3. "New Project" butonuna tıklayın
4. Proje adı: `nzc-im-backend`
5. Database password: Güçlü bir şifre seçin
6. Region: Size en yakın bölgeyi seçin

### 2. Environment Variables Ayarları
Supabase projeniz oluşturulduktan sonra:
1. Project Settings > API bölümüne gidin
2. Aşağıdaki bilgileri kopyalayın:
   - Project URL
   - anon public key
   - service_role key (güvenli tutun)

3. `.env.local` dosyasını güncelleyin:
```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### 3. Database Schema Kurulumu
1. Supabase dashboard'da "SQL Editor" açın
2. `database-schema.sql` dosyasının içeriğini kopyalayın
3. "Run" butonuna basın

### 4. OAuth Provider Ayarları
Google, LinkedIn, Microsoft için:
1. Authentication > Providers bölümüne gidin
2. İstediğiniz provider'ı enable edin
3. Google OAuth Console'da client ID ve secret oluşturun
4. Supabase'e ekleyin
5. Redirect URL: `https://your-project.supabase.co/auth/v1/callback`

## 🧪 Test Etme

### Local Development
```bash
# Local server başlatın
python3 -m http.server 8080

# Tarayıcıda açın
http://localhost:8080
```

### Test Adımları
1. Ana sayfada "SIGN IN" butonuna tıklayın
2. Email/password ile kayıt olun
3. Social login'i test edin
4. Contact form'u doldurun
5. Dashboard'a erişiminizi test edin

## 📊 Dashboard Özellikleri

### Metrics
- Total emissions
- Records count
- Monthly average
- Reduction goal

### Charts
- Emissions trend (line chart)
- Category breakdown (doughnut chart)

### Records Management
- Add new carbon records
- View recent records
- Real-time updates

## 🔧 Gelişmiş Özellikler

### Real-time Subscriptions
```javascript
// Carbon updates için
const subscription = subscribeToCarbonUpdates(userId, (payload) => {
  console.log('New carbon record:', payload);
});

// User updates için
const userSub = subscribeToUserUpdates(userId, (payload) => {
  console.log('User updated:', payload);
});
```

### Carbon Calculation API
```javascript
const carbonData = {
  energy: {
    electricity: 1000, // kWh
    gas: 500 // m³
  },
  transport: {
    car: 1000, // km
    flight: 2 // flights
  }
};

const result = await NZCIMService.calculateCarbonFootprint(carbonData);
console.log('Total emissions:', result);
```

## 🚀 Production Deployment

### 1. Supabase Production
- Pro plan'a geçin (daha yüksek limits)
- Custom domain ayarlayın
- Row Level Security'i kontrol edin
- Backup'ları configure edin

### 2. Frontend Deployment
```bash
# Vercel deployment
npm install -g vercel
vercel --prod

# Netlify deployment
npm install -g netlify-cli
netlify deploy --prod --dir .
```

### 3. Environment Variables
Production'da environment variables'ı güvenli şekilde ekleyin:
- Vercel: Environment Variables section
- Netlify: Site settings > Environment variables

## 🔒 Security Best Practices

### Row Level Security
- Tüm tablolarda RLS enable edildi
- Kullanıcılar sadece kendi verilerini görebilir
- Organization bazlı erişim kontrolü

### API Security
- Service role key sadece server-side kullanın
- Client-side sadece anon key kullanın
- CORS ayarlarını configure edin

## 📈 Monitoring & Analytics

### Supabase Logs
1. Project Settings > Logs
2. Real-time log monitoring
3. Error tracking

### Custom Analytics
```javascript
// Custom events tracking
await supabase
  .from('analytics_events')
  .insert({
    user_id: userId,
    event_type: 'carbon_record_added',
    metadata: { category: 'energy' }
  });
```

## 🎯 Next Steps

### Phase 2 Features
- [ ] Advanced carbon calculations
- [ ] Organization management
- [ ] Reporting system
- [ ] API integrations
- [ ] Mobile app

### Phase 3 Features
- [ ] AI-powered insights
- [ ] Predictive analytics
- [ ] Blockchain verification
- [ ] Global compliance

## 🆘 Support

### Documentation
- [Supabase Docs](https://supabase.com/docs)
- [Chart.js Docs](https://www.chartjs.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)

### Troubleshooting
1. Console errors'ı kontrol edin
2. Network tab'da API calls'ı kontrol edin
3. Supabase logs'ları kontrol edin

---

**Hazır! 🎉 NZC IM backend entegrasyonunuz tamamlandı.**
