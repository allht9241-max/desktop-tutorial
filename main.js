// 1) قائمة الموبايل
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});

// 2) الوضع الليلي، ويتحفظ في localStorage
const themeBtn = document.getElementById('themeBtn');
function setDark(dark) {
  document.body.classList.toggle('dark', dark);
  themeBtn.textContent = dark ? 'الوضع النهاري' : 'الوضع الليلي';
}
setDark(localStorage.getItem('theme') === 'dark');
themeBtn.addEventListener('click', () => {
  const dark = !document.body.classList.contains('dark');
  localStorage.setItem('theme', dark ? 'dark' : 'light');
  setDark(dark);
});

// 3) البحث والفلترة (صفحة الأطباء)
const search = document.getElementById('search');
const spec = document.getElementById('spec');
function filterDoctors() {
  let count = 0;
  document.querySelectorAll('.doctor').forEach(card => {
    const nameMatch = card.querySelector('h2').textContent.includes(search.value.trim());
    const specMatch = spec.value === 'all' || card.dataset.spec === spec.value;
    card.hidden = !(nameMatch && specMatch);
    if (!card.hidden) count++;
  });
  document.getElementById('empty').hidden = count > 0;
}
if (search) {
  search.addEventListener('input', filterDoctors);
  spec.addEventListener('change', filterDoctors);
}

// 4) الأسئلة الشائعة (صفحة الخدمات)
document.querySelectorAll('.faq button').forEach(button => {
  button.addEventListener('click', () => {
    const answer = button.nextElementSibling;
    answer.hidden = !answer.hidden;
    button.setAttribute('aria-expanded', !answer.hidden);
  });
});

// 5) التحقق من فورم الحجز
const form = document.getElementById('form');
if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault(); // مفيش backend، فنمنع إعادة تحميل الصفحة
    const value = id => document.getElementById(id).value.trim();
    const today = new Date().toLocaleDateString('en-CA'); // صيغة YYYY-MM-DD
    const errors = {
      name: value('name').length >= 3 ? '' : 'اكتب اسمك (3 حروف على الأقل)',
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email')) ? '' : 'اكتب بريد صحيح، مثل name@mail.com',
      phone: /^01[0125]\d{8}$/.test(value('phone')) ? '' : 'اكتب رقم موبايل مصري من 11 رقم',
      doctor: value('doctor') ? '' : 'اختار الطبيب',
      date: value('date') >= today ? '' : 'اختار تاريخ النهارده أو بعده'
    };
    for (const id in errors) {
      document.getElementById(id + 'Error').textContent = errors[id];
    }
    const valid = Object.values(errors).every(message => message === '');
    document.getElementById('success').textContent = valid ? 'تم استلام طلب الحجز (تجريبي).' : '';
    if (valid) form.reset();
  });
}