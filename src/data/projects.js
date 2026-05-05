const projects = {
  html: [
    {
      id: "html-basics",
      title: "HTML Basics",
      description: "Learn the basic structure of HTML pages",

      questions: [
        {
          q: "ما هي وظيفة لغة HTML؟",
          options: ["تصميم الألوان", "بناء هيكل الصفحة", "برمجة الألعاب", "تشغيل الفيديو"],
          answer: 1
        },
        {
          q: "أي وسم يُستخدم لكتابة عنوان رئيسي؟",
          options: ["<p>", "<h1>", "<img>", "<ul>"],
          answer: 1
        },
        {
          q: "أي وسم يُستخدم لكتابة فقرة؟",
          options: ["<h1>", "<p>", "<li>", "<a>"],
          answer: 1
        },
        {
          q: "أي وسم يُستخدم لعمل قائمة؟",
          options: ["<ul>", "<img>", "<p>", "<title>"],
          answer: 0
        },
        {
          q: "ماذا يفعل وسم <html>؟",
          options: ["يضيف صورة", "يمثل الصفحة كاملة", "يكتب عنوان", "ينشئ رابط"],
          answer: 1
        },
        {
          q: "ماذا يحتوي <body>؟",
          options: ["إعدادات الموقع", "المحتوى الظاهر للمستخدم", "الروابط فقط", "الصور فقط"],
          answer: 1
        },
        {
          q: "أي من التالي يمثل وسمًا صحيحًا؟",
          options: ["<h1>", "(h1)", "{h1}", "[h1]"],
          answer: 0
        },
        {
          q: "ما أهمية إغلاق الوسوم؟",
          options: ["لا أهمية لها", "لتنظيم الصفحة", "لتكبير النص", "لتغيير اللون"],
          answer: 1
        },
        {
          q: "أي من التالي عنصر قائمة؟",
          options: ["<li>", "<p>", "<img>", "<body>"],
          answer: 0
        },
        {
          q: "المتصفح يقوم بـ:",
          options: ["كتابة الكود", "قراءة HTML وعرضه", "حذف الأكواد", "تعديل الصور"],
          answer: 1
        }
      ]
    },
    {
      id: "text-links-images",
      title: "Text, Links & Images",
      description: "Learn how to add text, links, and images in HTML",

      questions: [
        {
          q: "أي وسم يُستخدم لإنشاء رابط؟",
          options: ["<img>", "<a>", "<p>", "<ul>"],
          answer: 1
        },
        {
          q: "الخاصية المستخدمة داخل <a> لتحديد الرابط هي:",
          options: ["src", "href", "alt", "link"],
          answer: 1
        },
        {
          q: "أي وسم يُستخدم لإضافة صورة؟",
          options: ["<img>", "<a>", "<h1>", "<p>"],
          answer: 0
        },
        {
          q: "الخاصية المستخدمة لتحديد مسار الصورة هي:",
          options: ["href", "src", "alt", "link"],
          answer: 1
        },
        {
          q: "ماذا تفعل الخاصية alt؟",
          options: ["تكبر الصورة", "تعرض نص بديل", "تغير اللون", "تضيف رابط"],
          answer: 1
        },
        {
          q: "أي من التالي يمثل رابط صحيح؟",
          options: ['<a>Google</a>', '<a href="https://google.com">Google</a>', "<link google>", "<url>"],
          answer: 1
        },
        {
          q: "أي وسم لكتابة نص؟",
          options: ["<p>", "<img>", "<a>", "<ul>"],
          answer: 0
        },
        {
          q: "هل يمكن وضع صورة داخل رابط؟",
          options: ["لا", "نعم", "أحيانًا", "فقط في CSS"],
          answer: 1
        },
        {
          q: "ماذا يحدث عند الضغط على الرابط؟",
          options: ["يتم حذف الصفحة", "يتم الانتقال لموقع آخر", "يتم تحميل صورة", "يتم إغلاق المتصفح"],
          answer: 1
        },
        {
          q: "أي من التالي يجعل الموقع أكثر جاذبية؟",
          options: ["النص فقط", "الصور", "الأكواد فقط", "العناوين فقط"],
          answer: 1
        }
      ]
    },
    {
      id: "forms-user-input",
      title: "Forms & User Input",
      description: "Learn how to collect user input using HTML forms",

      questions: [
        {
          q: "أي وسم يُستخدم لإنشاء نموذج؟",
          options: ["<form>", "<input>", "<p>", "<img>"],
          answer: 0
        },
        {
          q: "أي وسم يُستخدم لإدخال البيانات؟",
          options: ["<input>", "<form>", "<h1>", "<ul>"],
          answer: 0
        },
        {
          q: "ما وظيفة <form>؟",
          options: ["عرض الصور", "جمع بيانات المستخدم", "كتابة نص", "عمل قائمة"],
          answer: 1
        },
        {
          q: "أي نوع إدخال لكتابة نص؟",
          options: ["text", "image", "link", "list"],
          answer: 0
        },
        {
          q: "زر الإرسال يكون باستخدام:",
          options: ["<send>", '<input type="submit">', "<button link>", "<form send>"],
          answer: 1
        },
        {
          q: "ما فائدة النموذج؟",
          options: ["عرض فيديو", "إدخال بيانات", "تغيير اللون", "تشغيل الصوت"],
          answer: 1
        },
        {
          q: "أي من التالي مثال صحيح؟",
          options: ["<form><input></form>", "<form></input>", "<input></form>", "<form><form>"],
          answer: 0
        },
        {
          q: "هل يمكن أن يحتوي النموذج على أكثر من input؟",
          options: ["لا", "نعم", "فقط واحد", "حسب الصفحة"],
          answer: 1
        },
        {
          q: "عند الضغط على submit يتم:",
          options: ["حذف البيانات", "إرسال البيانات", "إغلاق الصفحة", "تحميل صورة"],
          answer: 1
        },
        {
          q: "أي عنصر يستخدم لكتابة كلمة المرور؟",
          options: ["text", "password", "number", "email"],
          answer: 1
        }
      ]
    }
  ],

  python: [
  {
    id: "variables",
    title: "Variables",
    description: "Learn how to store data in Python",

    questions: [
      {
        q: "ما هي المتغيرات في بايثون؟",
        options: ["صور", "أماكن لتخزين البيانات", "أزرار", "ملفات"],
        answer: 1
      },
      {
        q: "كيف نكتب متغير؟",
        options: ["x == 5", "x = 5", "5 = x", "print(x)"],
        answer: 1
      },
      {
        q: "ماذا تفعل print()؟",
        options: ["تحذف", "تخزن", "تعرض", "تغلق البرنامج"],
        answer: 2
      },
      {
        q: "أي من التالي اسم متغير صحيح؟",
        options: ["1name", "name1", "@name", "name-"],
        answer: 1
      },
      {
        q: "نوع البيانات النصية يكون:",
        options: ["بدون علامات", "بين علامات تنصيص", "أرقام فقط", "رموز"],
        answer: 1
      },
      {
        q: "ما قيمة x بعد x = 10؟",
        options: ["0", "10", "x", "خطأ"],
        answer: 1
      },
      {
        q: "هل يمكن تغيير قيمة المتغير؟",
        options: ["لا", "نعم", "فقط مرة", "حسب الجهاز"],
        answer: 1
      },
      {
        q: "أي من التالي عدد؟",
        options: ['"10"', "ten", "10", "x"],
        answer: 2
      },
      {
        q: "ما ناتج print(5)؟",
        options: ["5", "0", "خطأ", "فارغ"],
        answer: 0
      },
      {
        q: "المتغير يستخدم لـ:",
        options: ["تشغيل الفيديو", "تخزين البيانات", "حذف الملفات", "تغيير اللون"],
        answer: 1
      }
    ]
  },

  {
    id: "conditions",
    title: "Conditions (If / Else)",
    description: "Learn decision making in Python",

    questions: [
      {
        q: "ما وظيفة if؟",
        options: ["طباعة", "شرط", "حذف", "تكرار"],
        answer: 1
      },
      {
        q: "متى يتم تنفيذ else؟",
        options: ["دائماً", "عند تحقق الشرط", "عند عدم تحقق الشرط", "لا يعمل"],
        answer: 2
      },
      {
        q: "ما ناتج الكود إذا grade = 40؟",
        options: ["Pass", "Fail", "خطأ", "لا شيء"],
        answer: 1
      },
      {
        q: "أي رمز للمقارنة؟",
        options: ["=", "==", "+", "*"],
        answer: 1
      },
      {
        q: "ما معنى >= ؟",
        options: ["أكبر فقط", "أصغر", "أكبر أو يساوي", "يساوي فقط"],
        answer: 2
      },
      {
        q: "if تستخدم لـ:",
        options: ["تكرار", "اختيار", "طباعة", "رسم"],
        answer: 1
      },
      {
        q: "هل يمكن استخدام if بدون else؟",
        options: ["لا", "نعم", "فقط في الألعاب", "حسب الكود"],
        answer: 1
      },
      {
        q: "ما ناتج if 5 > 3؟",
        options: ["False", "True", "0", "خطأ"],
        answer: 1
      },
      {
        q: "المقارنة تستخدم لـ:",
        options: ["التكرار", "اتخاذ قرار", "طباعة", "تخزين"],
        answer: 1
      },
      {
        q: "else تعني:",
        options: ["إذا", "و", "وإلا", "ثم"],
        answer: 2
      }
    ]
  },

  {
    id: "loops",
    title: "Loops (For / While)",
    description: "Learn repetition in Python",

    questions: [
      {
        q: "ما وظيفة loop؟",
        options: ["حذف", "تكرار", "رسم", "إغلاق"],
        answer: 1
      },
      {
        q: "أي من التالي حلقة؟",
        options: ["if", "for", "print", "input"],
        answer: 1
      },
      {
        q: "range(5) تعني:",
        options: ["من 1 إلى 5", "من 0 إلى 4", "من 5 إلى 0", "خطأ"],
        answer: 1
      },
      {
        q: "كم مرة تتكرر loop في range(3)؟",
        options: ["1", "2", "3", "4"],
        answer: 2
      },
      {
        q: "while تستخدم لـ:",
        options: ["شرط", "تكرار بشرط", "طباعة", "تعريف"],
        answer: 1
      },
      {
        q: "ما ناتج for i in range(2)?",
        options: ["0 1", "1 2", "2 3", "0 فقط"],
        answer: 0
      },
      {
        q: "loop مفيدة لـ:",
        options: ["تكرار العمليات", "حذف البيانات", "عرض الصور", "تغيير اللون"],
        answer: 0
      },
      {
        q: "هل يمكن عمل loop لا نهائي؟",
        options: ["لا", "نعم", "فقط مرة", "حسب الجهاز"],
        answer: 1
      },
      {
        q: "أي من التالي يستخدم مع for؟",
        options: ["range()", "print()", "input()", "if"],
        answer: 0
      },
      {
        q: "loop تقلل:",
        options: ["الكود", "الأخطاء", "التكرار اليدوي", "كل ما سبق"],
        answer: 3
      }
    ]
  }
],

    csharp: [
  {
    id: "variables",
    title: "Variables",
    description: "Learn how to store data in C#",

    questions: [
      {
        q: "ما هي المتغيرات في C#؟",
        options: ["صور", "أماكن لتخزين البيانات", "أزرار", "ملفات"],
        answer: 1
      },
      {
        q: "كيف نكتب متغير نصي؟",
        options: ["string name = Ali;", 'string name = "Ali";', "name = string", "Ali = name"],
        answer: 1
      },
      {
        q: "ما وظيفة Console.WriteLine؟",
        options: ["حذف", "تخزين", "طباعة", "إغلاق"],
        answer: 2
      },
      {
        q: "أي نوع يستخدم للأرقام؟",
        options: ["string", "int", "text", "char"],
        answer: 1
      },
      {
        q: "هل يمكن تغيير قيمة المتغير؟",
        options: ["لا", "نعم", "مرة واحدة", "حسب الجهاز"],
        answer: 1
      },
      {
        q: "أي من التالي اسم متغير صحيح؟",
        options: ["1name", "name1", "@name", "name-"],
        answer: 1
      },
      {
        q: "ما قيمة age بعد int age = 10؟",
        options: ["0", "10", "age", "خطأ"],
        answer: 1
      },
      {
        q: "string يستخدم لـ:",
        options: ["الأرقام", "النصوص", "الصور", "الملفات"],
        answer: 1
      },
      {
        q: "ما ناتج Console.WriteLine(5)؟",
        options: ["5", "0", "خطأ", "فارغ"],
        answer: 0
      },
      {
        q: "المتغير يستخدم لـ:",
        options: ["تشغيل فيديو", "تخزين بيانات", "حذف ملفات", "تغيير لون"],
        answer: 1
      }
    ]
  },

  {
    id: "conditions",
    title: "Conditions (If / Else)",
    description: "Learn decision making in C#",

    questions: [
      {
        q: "ما وظيفة if؟",
        options: ["طباعة", "شرط", "تكرار", "حذف"],
        answer: 1
      },
      {
        q: "متى يتم تنفيذ else؟",
        options: ["دائماً", "عند تحقق الشرط", "عند عدم تحقق الشرط", "لا يعمل"],
        answer: 2
      },
      {
        q: "ما ناتج الكود إذا grade = 40؟",
        options: ["Pass", "Fail", "خطأ", "لا شيء"],
        answer: 1
      },
      {
        q: "أي رمز للمقارنة؟",
        options: ["=", "==", "+", "*"],
        answer: 1
      },
      {
        q: "ما معنى >= ؟",
        options: ["أكبر فقط", "أصغر", "أكبر أو يساوي", "يساوي فقط"],
        answer: 2
      },
      {
        q: "if تستخدم لـ:",
        options: ["تكرار", "اختيار", "طباعة", "رسم"],
        answer: 1
      },
      {
        q: "هل يمكن استخدام if بدون else؟",
        options: ["لا", "نعم", "فقط مرة", "حسب الكود"],
        answer: 1
      },
      {
        q: "ما ناتج if (5 > 3)؟",
        options: ["False", "True", "0", "خطأ"],
        answer: 1
      },
      {
        q: "المقارنة تستخدم لـ:",
        options: ["تكرار", "اتخاذ قرار", "طباعة", "تخزين"],
        answer: 1
      },
      {
        q: "else تعني:",
        options: ["إذا", "و", "وإلا", "ثم"],
        answer: 2
      }
    ]
  },

  {
    id: "loops",
    title: "Loops (For / While)",
    description: "Learn repetition in C#",

    questions: [
      {
        q: "ما وظيفة loop؟",
        options: ["حذف", "تكرار", "رسم", "إغلاق"],
        answer: 1
      },
      {
        q: "أي من التالي حلقة؟",
        options: ["if", "for", "print", "input"],
        answer: 1
      },
      {
        q: "كم مرة تتكرر الحلقة إذا i < 5؟",
        options: ["3", "4", "5", "6"],
        answer: 2
      },
      {
        q: "i++ تعني:",
        options: ["تقليل", "زيادة 1", "ضرب", "قسمة"],
        answer: 1
      },
      {
        q: "while تستخدم لـ:",
        options: ["شرط", "تكرار بشرط", "طباعة", "تعريف"],
        answer: 1
      },
      {
        q: "ما ناتج for من 0 إلى 2؟",
        options: ["0 1 2", "1 2 3", "2 3 4", "0 فقط"],
        answer: 0
      },
      {
        q: "loop مفيدة لـ:",
        options: ["تكرار العمليات", "حذف البيانات", "عرض الصور", "تغيير اللون"],
        answer: 0
      },
      {
        q: "هل يمكن عمل loop لا نهائي؟",
        options: ["لا", "نعم", "مرة واحدة", "حسب الجهاز"],
        answer: 1
      },
      {
        q: "أي من التالي يستخدم مع for؟",
        options: ["i++", "print", "input", "if"],
        answer: 0
      },
      {
        q: "loop تقلل:",
        options: ["الكود", "الأخطاء", "التكرار اليدوي", "كل ما سبق"],
        answer: 3
      }
    ]
  }
]
};

export default projects;