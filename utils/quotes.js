export const QUOTES = [
  { text: "Katta muvaffaqiyat kichik qadamlardan boshlanadi.", author: "Konfutsiy" },
  { text: "Bugun qilmagan ishingni ertaga qilolmaysan.", author: "Xalq hikmatı" },
  { text: "O'z-o'zingga ishon, sen qodir!", author: "YukSal" },
  { text: "Har bir yangi kun — yangi imkoniyat.", author: "YukSal" },
  { text: "Muvaffaqiyat — bu odatlarning natijasi.", author: "Aristotel" },
  { text: "Birinchi qadam — eng muhim qadam.", author: "YukSal" },
  { text: "Intizom — erkinlikning kaliti.", author: "Jocko Willink" },
  { text: "Har kuni ozgina yaxshilanish — katta natija beradi.", author: "James Clear" },
  { text: "O'zingni yaxshi ko'r, o'zing ustida ishlash shu.", author: "YukSal" },
  { text: "Sabr va mehnat — hammadan kuchli.", author: "Xalq maqoli" },
  { text: "Bugun siz kechagildan yaxshiroqsiz — bu yetarli.", author: "YukSal" },
  { text: "Orzulamasdan erishib bo'lmaydi.", author: "YukSal" },
  { text: "Qiyinchilik — kuchingizni sinab ko'rish uchun beriladi.", author: "YukSal" },
  { text: "Harakatdagi odam qo'rquvni engadi.", author: "Seneka" },
  { text: "Kelajak siz bugun nima qilganingizga bog'liq.", author: "Mahatma Gandhi" },
  { text: "Har bir muvaffaqiyatning ortida sabr bor.", author: "Xalq hikmatı" },
  { text: "O'z oldingizga vazifalar qo'ying — va bajaring.", author: "YukSal" },
  { text: "Eng qiyin qadam — birinchi qadam.", author: "YukSal" },
  { text: "Sen qila olasiz — faqat boshlang!", author: "YukSal" },
  { text: "Kechagi mag'lubiyat bugungi g'alaba uchun sabab.", author: "YukSal" },
  { text: "Vaqt — eng qimmatli boylik.", author: "Seneka" },
  { text: "Maqsadsiz hayot — rudersiz kema.", author: "Xalq hikmatı" },
  { text: "Har kuni o'qigan odam — donolik cho'qqisiga chiqadi.", author: "YukSal" },
  { text: "Intilmoq — yashashning ma'nosı.", author: "YukSal" },
  { text: "Bugungi kichik yutuq — ertangi katta g'alabaning asosi.", author: "YukSal" },
  { text: "O'zing bo'l, boshqalarga emas, o'zingga yordam ber.", author: "YukSal" },
  { text: "Harakat qilmagan odam hech narsaga erishmaydi.", author: "Xalq hikmatı" },
  { text: "Eng yaxshi vaqt — hozir!", author: "YukSal" },
  { text: "Bilim — kuch, harakat — natija.", author: "YukSal" },
  { text: "Kichik qadamlar — katta yo'lni bosib o'tadi.", author: "Lao Tzu" },
];

export const getTodayQuote = () => {
  const dayIndex = new Date().getDay();
  const index = (dayIndex + new Date().getDate()) % QUOTES.length;
  return QUOTES[index];
};
