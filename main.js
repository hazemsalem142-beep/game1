// what do you want to talk in it

let parent1 = document.getElementById('parent')

let food = document.getElementById('f')

let transportation = document.getElementById('t')

let works = document.getElementById('w')

let coffies = document.getElementById('c')

let animals = document.getElementById('a')

let house_tools = document.getElementById('s')

let clothes = document.getElementById('cl')

let vagtabels = document.getElementById('v')

let sports = document.getElementById('sp')

let electrons = document.getElementById('e')


// who is the mafioso

let what_the_thing = document.getElementById('what')

let parent2 = document.getElementById('parent2')

let btn = document.getElementById('this')

let arr = []

// قائمة كل الأزرار لتسهيل تعطيلها بعد بدء اللعبة
const categoryButtons = [
  food, transportation, works, coffies, animals,
  house_tools, clothes, vagtabels, sports, electrons
];

// دالة عامة لبدء اللعبة لأي مجموعة كلمات
function startCategory(items) {
  // تعطيل أزرار الفئات لمنع إعادة التهيئة
  categoryButtons.forEach(b => b.disabled = true);

  parent1.classList.add('hide')
  parent2.classList.remove('hide')
  what_the_thing.classList.remove('hide')
  btn.classList.remove('hide')

  // تأكد أننا نستخدم نسخة محلية من المصفوفة
  const localArr = items.slice();

  // عدد اللاعبين ثابت = 3
  const totalPlayers = 3;

  // اختيار الكلمة المشتركة عشوائياً
  const commonThing = localArr[Math.floor(Math.random() * localArr.length)];

  // اختيار كلمة مختلفة عن المشتركة
  let differentThing;
  do {
    differentThing = localArr[Math.floor(Math.random() * localArr.length)];
  } while (differentThing === commonThing);

  // اختيار لاعب عشوائي ليكون صاحب الكلمة المختلفة (1..3)
  const specialPlayer = Math.ceil(Math.random() * totalPlayers);

  let currentPlayer = 1;
  btn.textContent = 'اضغط هنا لمعرفة الشئ';
  btn.disabled = false;

  // رصد اللاعب المختلف للـ operator (اختياري)
  console.log('🎯 اللاعب المختلف هو رقم', specialPlayer);

  // تعريف سلوك زر العرض لكل لاعب
  btn.onclick = () => {
    if (currentPlayer > totalPlayers) return;

    // عرض الكلمة المناسبة للاعب الحالي
    if (currentPlayer === specialPlayer) {
      btn.textContent = `${differentThing} (لاعب ${currentPlayer})`;
      console.log('🎯 اللاعب المختلف هو رقم ' + currentPlayer);
    } else {
      btn.textContent = `${commonThing} (لاعب ${currentPlayer})`;
    }

    // بعد العرض نسأل للانتقال للاعب التالي
    setTimeout(() => {
      if (confirm('التالي؟')) {
        currentPlayer++;
        if (currentPlayer <= totalPlayers) {
          btn.textContent = 'اضغط هنا لمعرفة الشئ';
        } else {
          btn.textContent = 'انتهى عرض الكلمات!';
          btn.disabled = true;
        }
      }
    }, 100);
  };
}


// ربط كل زر بفئته (الآن تتبع نفس منطق electrons)
food.onclick = () => {
  arr = ['ملوخية', 'ارز', 'سمك', 'محشي', 'بانيه', 'سلطة', 'مكرونة'];
  startCategory(arr);
}

transportation.onclick = () => {
  arr = ['دراجة نارية', 'شاحنة', 'صاروخ', 'عربية', 'اوتوبيس', 'طائرة', 'سفينة'];
  startCategory(arr);
}

works.onclick = () => {
  arr = ['وزير', 'مكانيكي', 'مهندس', 'رجل اعمال', 'مدير', 'مبرمج', 'عامل نظافة'];
  startCategory(arr);
}

coffies.onclick = () => {
  arr = ['برتقال', 'لمون', 'كاكاو', 'كابتشينو', 'نسكافيه', 'قهوة', 'شاي'];
  startCategory(arr);
}

animals.onclick = () => {
  arr = ['جمل', 'غزالة', 'قرد', 'اسد', 'كلب', 'دولفين', 'قرش'];
  startCategory(arr);
}

house_tools.onclick = () => {
  arr = ['دولاب', 'سجاد', 'كرسي', 'طاولة', 'مرأه', 'مروحة', 'سرير'];
  startCategory(arr);
}

clothes.onclick = () => {
  arr = ['تيشرت', 'شورت', 'بشت', 'قميص', 'بجامة', 'جلبية', 'بنطلون'];
  startCategory(arr);
}

vagtabels.onclick = () => {
  arr = ['طماطم', 'فرولة', 'برطقال', 'موز', 'رمان', 'تين', 'بطاطس'];
  startCategory(arr);
}

sports.onclick = () => {
  arr = ['سباحة', 'جمباز', 'كرة قدة', 'سلة', 'كرة طائرة', 'كرة ماء', 'تنس'];
  startCategory(arr);
}

// زر الإلكترونيات بنفس المنطق (مُعدّل ليستخدم الدالة العامة)
electrons.onclick = () => {
  arr = ['هاتف', 'لاب', 'كومبيوتر', 'راديو', 'تاب', 'تلفاز', 'ساعة'];
  startCategory(arr);
};
