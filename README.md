# 💱 Valyuta Konvertori

O'zbekistonda turli banklarning API-idan valyuta kurslarini oladi va React.js orqali ishlaydi zamonaviy web-sayt.

## 🎓 Loyihani Tayyorlagan: 503-Guruh - Xatamova Feruzaxon Qaxramonjon qizi

## ✨ Xususiyatlar

- ✅ **Real vaqtda kurs yangillash** - Har 5 minutda avtomatik yangilash
- ✅ **Ko'p valyuta ko'llab-ko'llash** - USD, EUR, RUB, GBP, JPY, CNY, KZT, UZS
- ✅ **Iki yo'nalish konvertatsiya** - Valyutalar o'rtasida istalgan yo'nalishda konvertatsiya
- ✅ **Valyuta almashtirish** - Tez almashtirish tugmasi
- ✅ **Mavjud kurslar** - Barcha valyutalarning hozirgi kursini ko'rish
- ✅ **O'zbekcha interfeys** - To'liq o'zbekcha foydalanuvchi interfeysi
- ✅ **Responsive dizayn** - Barcha qurilmalarda mukammal ishlash

## 🛠 Texnologiyalar

- **React 18+** - Frontend framework
- **Create React App** - Loyihani tezkor qurish
- **CSS3** - Zamonaviy styling
- **Fetch API** - API-dan ma'lumot olish
- **JavaScript ES6+** - Modern JavaScript

## 📦 O'rnatish

```bash
# Repositoriyani klonlash
git clone <repository-url>
cd currency-converter

# Bog'liqliklarni o'rnatish
npm install

# Dev serverni ishga tushirish
npm start

# Production uchun build qilish
npm run build

# Build qilingan faillarni ko'rsatish
npm run serve
```

## 🌐 Foydalanish

1. **Valyuta tanlang**: Pastki va ortiga bo'lgan valyutalarni tanla
2. **Miqdor kiriting**: Konvertatsiya qilmoqchi bo'lgan miqdorni kiriting
3. **Natijavni ko'rish**: Konvertatsiya qilgan miqdor avtomatik ravishda ko'rsatiladi
4. **Kurslarni yangilash**: 🔄 tugmasini bosib yangi kurslarni olish

## 📊 API Manbalar

Loyiha quyidagi O'zbekistonlik bank API-laridan foydalanadi:

- **NBU** (O'zbekiston Milliy Banki) - Rasmiy valyuta kurslar
- **Turli kommertsial banklar** - Ular uchun mavjud bo'lsa

*Hozir mock-ma'lumotlar (namunalar) ishlatilyapti. Haqiqiy API-ga ulanish uchun bank ilovalarina qo'shimcha talab qilish kerak.*

## 🏗️ Proyekt Strukturasi

```
currency-converter/
├── src/
│   ├── components/
│   │   ├── CurrencyConverter.js        # Asosiy konvertor komponenti
│   │   └── CurrencyConverter.css       # Konvertor uslublari
│   ├── services/
│   │   └── currencyService.js          # API va valyuta xizmatlari
│   ├── App.js                          # Asosiy ilovа komponenti
│   ├── App.css                         # Ilovа uslublari
│   ├── index.js                        # Kirish nuqtasi
│   ├── index.css                       # Global uslublar
│   └── logo.svg
├── public/
│   ├── index.html
│   └── favicon.ico
├── package.json
└── README.md
```

## 🔧 Muhim Funktsiyalar

### CurrencyConverter.js
Asosiy konvertor komponenti. Quyidagini amalga oshiradi:
- Valyuta kurslarini yukla
- Valyuta o'rtasida konvertatsiya qil
- Real vaqtda yangilashni ko'llab-kol
- Hatoliklarni boshqar

### currencyService.js
Valyuta xizmatlari. Quyidagini ta'minlaydi:
- NBU API-dan ma'lumotlarni olish
- Mock-ma'lumotlarni boshqarish
- Valyuta konvertatsiya logikasi
- Favorit juftliklari

## 🎨 Interfeys Xususiyatlari

- **Gradient Fon** - Zamonaviy gradiyent fon
- **Smooth Animatsiya** - Yumshoq o'tishlar va animatsiyalar
- **Hover Effektlari** - Tugmalardagi interaktiv effektlar
- **Responsive Grid** - Kurslarning mos grid tasviri
- **Dark/Light Compatibility** - Turli tema bilan mosliq

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+ 
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px

## 🐛 Muammolarni Hal Qilish

### Kurslar yuklanmayotgan bo'lsa
1. Browser konsoli (F12) ni oching
2. Network tab'ini tekshiring
3. CORS muammolari bo'lsa proxy ishlatilayotganini tekshiring

### API xatolari
- Internet ulanishini tekshiring
- Bank APIlarining mavjudligini tekshiring
- Server logsida xatolarni tekshiring

## 🚀 Keling Boshlaylik!

```bash
npm start
```

So'ng brauzerda `http://localhost:3000` ni oching.

## 📝 Litsenziya

Bu loyiha ta'lim maqsadida yaratilgan.

## 👥 Foydalanuvchi Fikri

Agar biror taklif yoki muammongiz bo'lsa, iltimos issue yuboringiz yoki pull request qiling.

---

**Muvaffaqiyat!** 🎉
