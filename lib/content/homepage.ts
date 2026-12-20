export const homepageHero = {
  headlineLine1: 'להצליח בלימודי אחיות',
  headlineLine2: 'מבלי לוותר על החיים מסביב',
  bodyLine1: 'לימודי סיעוד יכולים להרגיש אחרת.',
  bodyLine2: 'ללמוד בצורה ברורה, מסודרת ורגועה יותר,',
  bodyLine3: 'להבין את החומר באמת ולהגיע למבחנים עם יותר ביטחון.',
  primaryCta: 'לקורסים שלי',
  primaryHref: '/courses',
  secondaryCta: 'התייעצו איתי',
  secondaryHref: '/contact',
  portraitAlt: 'נועה מחזיקה ספרי לימוד — ליווי לסטודנטים לסיעוד',
}

export const homepageHeroBenefitCards = [
  {
    id: 'confidence',
    title: 'יותר ביטחון',
    description: 'לקראת מבחנים ותרגולים',
    icon: 'checkCircle' as const,
    position: 'upperLeft' as const,
    rotation: -3,
  },
  {
    id: 'nursing',
    title: 'לימודי סיעוד',
    description: 'בצורה ברורה ומסודרת',
    icon: 'stethoscope' as const,
    position: 'upperRight' as const,
    rotation: 2,
  },
  {
    id: 'calm',
    title: 'פחות לחץ',
    description: 'יותר סדר ושקט בלמידה',
    icon: 'heartOutline' as const,
    position: 'lowerLeft' as const,
    rotation: -2,
  },
] as const

export const homepageHeroServiceHighlights = [
  {
    id: 'courses',
    title: 'קורסים דיגיטליים',
    description: 'למידה מסודרת בקצב שלך',
    href: '/courses',
    icon: 'laptop' as const,
  },
  {
    id: 'lessons',
    title: 'שיעורים פרטיים',
    description: 'חיזוק מדויק בנושאים שלך',
    href: '/private-lessons',
    icon: 'graduation' as const,
  },
  {
    id: 'guidance',
    title: 'ליווי אישי',
    description: 'תמיכה ומענה לאורך הדרך',
    href: '/personal-guidance',
    icon: 'heart' as const,
  },
] as const

export const headerContactCta = {
  label: 'בואו נדבר',
  href: '/contact',
}

export const homepageMetrics = [
  { value: 20, prefix: '+', label: 'סטודנטים שליוויתי' },
  { displayValue: '1:1', label: 'התאמה אישית לדרך שלך' },
  { value: 99, suffix: '%', label: 'אחוזי הצלחה' },
  { value: 100, prefix: '+', label: 'שעות הדרכה' },
] as const

export const homepagePainPoints = {
  headlineLine1: 'זה נשמע לך',
  headlineLine2: 'מוכר?',
  bodyLines: [
    'לפעמים הקושי הוא לא בחומר עצמו',
    'אלא בעומס, בלחץ ובתחושה שלא ברור',
    'מאיפה בכלל להתחיל.',
  ],
  empathyText:
    'אם אפילו אחד מהמשפטים האלה מרגיש לך מוכר כנראה שהגעת למקום הנכון.',
  ctaLabel: 'נמצא את הדרך שמתאימה לך',
  ctaHref: '/#services',
  items: [
    'גם אחרי שעות של השקעה אין לך תחושת ביטחון',
    'החומר רק הולך ומצטבר',
    'רמת הלחץ עולה לפני מבחנים',
    'לא תמיד ברור לך איך ללמוד נכון',
    'הפחד להיכשל מתחיל להשתלט עליך',
    'העומס לא משאיר לך זמן לעצמך',
  ],
} as const

export const homepageServices = {
  title: 'הדרך שלך מתחילה כאן',
  subtitleLines: [
    'כל אחד ואחת לומדים אחרת וכל שלב בלימודים דורש משהו קצת אחר.',
    'בנוח אפשר לבחור את הדרך שמתאימה בדיוק לחיים שלך, לקצב שלך ולמטרות שלך.',
  ],
  ctaLabel: 'לפרטים נוספים',
  items: [
    {
      id: 'courses',
      title: 'קורסים דיגיטליים',
      text: 'למידה מסודרת וברורה בקצב שלך, עם הסברים, תרגול וכל מה שצריך כדי להבין באמת.',
      href: '/courses',
      icon: 'laptop' as const,
    },
    {
      id: 'lessons',
      title: 'שיעורים פרטיים',
      text: 'חיזוק ממוקד בנושאים שמאתגרים אותך, עם הסברים ברורים ותרגול בקצב שלך.',
      href: '/private-lessons',
      icon: 'graduation' as const,
    },
    {
      id: 'guidance',
      title: 'ליווי אישי',
      text: 'תמיכה אישית לאורך הדרך, עם הכוונה, סדר ומענה שמותאם בדיוק לפי הצורך שלך.',
      href: '/personal-guidance',
      icon: 'heart' as const,
    },
  ],
} as const

export const homepageWhyNoah = {
  title: 'למה ללמוד עם "נוח"?',
  items: [
    {
      title: 'להבין באמת',
      text: 'הסברים פשוטים וברורים גם לנושאים המורכבים ביותר.',
    },
    {
      title: 'לתרגל בצורה חכמה',
      text: 'שאלות, מבחנים ופתרונות שיעזרו לכם להגיע מוכנים.',
    },
    {
      title: 'ללמוד בזמן שלכם',
      text: 'גישה לתוכן מכל מקום ובכל זמן.',
    },
    {
      title: 'לצבור ביטחון',
      text: 'להבין את החומר ולהרגיש מוכנים יותר לכל מבחן.',
    },
  ],
}

export const homepageAudience = {
  title: 'למי זה מתאים?',
  items: [
    "סטודנטים לסיעוד שמרגישים מוצפים בחומר - משנה א' ועד שנה ד'.",
    'סטודנטים שמתכוננים למבחנים.',
    'סטודנטים לקראת הבחינה הממשלתית.',
    'סטודנטים שרוצים לחזק נושא מסוים.',
    'סטודנטים שמחפשים מסגרת וליווי לאורך הסמסטר.',
  ],
}

export const homepageMeetNoa = {
  eyebrow: 'נעים להכיר, אני נועה',
  title: 'גם אני הייתי במקום הזה',
  paragraphs: [
    'גם אני ישבתי מול ערימות של חומר והרגשתי שלפעמים הלימודים משתלטים על כל החיים. עם הזמן הבנתי שהבעיה היא לא בכמות החומר, אלא בדרך שבה לומדים. דווקא כשהתחלתי ללמוד נכון, הכל הפך לברור יותר.',
    'מתוך ההבנה הזאת הקמתי את "נועה" כדי לעזור לסטודנטים וסטודנטיות ללמוד בצורה ברורה, רגועה ומסודרת יותר.',
    'היום כאחות מוסמכת בעלת תואר ראשון בסיעוד ותואר שני במנהל מערכות בריאות, אני משלבת בין הניסיון המקצועי שלי לבין שיטת למידה שנבנתה מתוך החוויה האישית שלי.',
    'המטרה שלי היא לא רק לעזור לך לעבור את המבחן, אלא להבין באמת, לבנות ביטחון ולמצוא דרך ללמוד שמתאימה לך ולחיים שלך.',
  ],
  credentials: [
    { id: 'nurse', label: 'אחות מוסמכת', icon: 'stethoscope' as const },
    { id: 'degree', label: 'תואר ראשון בסיעוד', icon: 'graduation' as const },
    { id: 'guidance', label: 'ליווי סטודנטים', icon: 'heart' as const },
  ],
  ctaLabel: 'עוד קצת עליי',
  ctaHref: '/about',
  portraitAlt: 'נועה עם מחשב נייד — ליווי ולמידה לסטודנטים לסיעוד',
} as const

export const homepageAboutNoa = {
  title: 'נעים מאוד, אני נועה.',
  paragraphs: [
    'אחות מוסמכת בעלת תואר ראשון בסיעוד ותואר שני במנהל מערכות בריאות.',
    'במהלך הלימודים והעבודה הבנתי שהקושי של רוב הסטודנטים הוא לא היכולת, אלא הדרך שבה החומר מועבר.',
    'הקמתי את "נוח" מתוך רצון להפוך את הלמידה בסיעוד לברורה, מסודרת ונגישה יותר ולעזור לסטודנטים להבין את החומר לעומק ולהרגיש בטוחים לאורך כל הדרך.',
    'המטרה שלי היא לעזור לכל סטודנט ללמוד בצורה ברורה, רגועה ובטוחה יותר ולהאמין בעצמו לאורך הדרך.',
  ],
  buttonLabel: 'בואו נכיר לעומק',
  buttonHref: '/about',
}

export const homepageTestimonialSlides = [
  {
    id: 'testimonial-1',
    src: '/pics/1.jpeg',
    width: 707,
    height: 485,
    alt: 'צילום מסך של הודעת המלצה מסטודנט',
  },
  {
    id: 'testimonial-2',
    src: '/pics/2.jpeg',
    width: 707,
    height: 630,
    alt: 'צילום מסך של הודעות המלצה מסטודנט',
  },
  {
    id: 'testimonial-3',
    src: '/pics/3.jpeg',
    width: 707,
    height: 645,
    alt: 'צילום מסך של הודעת המלצה וציון מבחן',
  },
  {
    id: 'testimonial-4',
    src: '/pics/4.jpeg',
    width: 707,
    height: 805,
    alt: 'צילום מסך של הודעת תודה מסטודנט',
  },
] as const

export const homepageTestimonials = {
  title: 'מה הסטודנטים שלי אומרים?',
  subtitle: 'מילים והצלחות שמרגשות אותי כל פעם מחדש',
  slides: homepageTestimonialSlides,
}

export const homepageConsultation = {
  title: 'עדיין מתלבטים?',
  subtitle: 'לא חייבים להחליט לבד.',
  text: 'אפשר להשאיר פרטים, לספר לי איפה אתם נמצאים בלימודים ומה האתגר שלכם, ונבין יחד מה הדרך שהכי תתאים לכם.',
  buttonLabel: 'התייעצו איתי',
  buttonHref: '/contact',
}

export const homepageFinalCta = {
  title: 'מוכנים להתחיל?',
  subtitle: 'לכל סטודנט יש דרך אחרת להצליח בלימודי הסיעוד.',
  text: 'אני כאן כדי לעשות לכם סדר, לעזור לכם להבין את החומר ולהתקדם בביטחון בדרך שמתאימה לכם.',
  buttonLabel: 'הכירו את השירותים',
  buttonHref: '/courses',
}

export const homepageSeoDescription =
  'קורסים דיגיטליים, שיעורים פרטיים, ליווי אישי וכלים לסטודנטים לסיעוד — ללמוד בדרך אחרת, בנוח.'
