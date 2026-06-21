# ⚡ YukSal — Odat & Maqsad Ilovasi

## O'rnatish

### 1. Kerakli dasturlar
- Node.js (https://nodejs.org)
- Expo Go (telefonga App Store / Play Store dan o'rnating)

### 2. Loyihani ishga tushirish

```bash
# Papkaga kiring
cd yuksal

# Paketlarni o'rnating
npm install

# Ishga tushiring
npx expo start
```

### 3. Telefoningizda ochish
- Expo Go ilovasini oching
- QR kodni scan qiling (terminal yoki brauzerdagi)
- Tayyor! 🚀

---

## Funksiyalar

### 🏠 Bosh sahifa
- Kunlik odatlar ro'yxati
- Checkbox bilan belgilash
- Streak (ketma-ket kunlar) ko'rsatgichi
- Har kuni yangilanadigan motivatsion iqtibos
- Uzoq bosish → odatni o'chirish

### 🎯 Maqsadlar
- Maqsad qo'shish (kategoriya bilan)
- Progress bar (foizda yangilash)
- Faol / Tugallangan bo'limlari

### ⏰ Eslatmalar
- Har bir odatga alohida vaqt belgilash
- Push notification (telefon eslatmasi)

---

## Fayl tuzilmasi

```
yuksal/
├── App.js                    ← Asosiy kirish nuqtasi
├── screens/
│   ├── OnboardingScreen.js   ← Birinchi marta ochilganda
│   ├── HomeScreen.js         ← Bugungi odatlar
│   ├── GoalsScreen.js        ← Maqsadlar
│   └── AddHabitScreen.js     ← Odat qo'shish
├── utils/
│   ├── storage.js            ← AsyncStorage (offline saqlash)
│   ├── notifications.js      ← Expo bildirishnomalar
│   └── quotes.js             ← 30 ta o'zbek iqtibos
├── constants/
│   ├── colors.js             ← Rang palitra
│   └── strings.js            ← Barcha matnlar (O'zbek)
└── package.json
```

---

## APK yaratish (keyinroq)

```bash
npm install -g eas-cli
eas login
eas build --platform android --profile preview
```
