/**
 * All site copy, in both languages.
 *
 * Arabic is the source of truth — it comes near-verbatim from the brand deck
 * (مخازن.pdf). English is a faithful translation of the same, not new marketing.
 *
 * ⚠️ PLACEHOLDER: `contact.email` is not in the deck. Replace before launch.
 */

export const CONTACT = {
  phone: '0911773270',
  phoneIntl: '+218911773270',
  email: 'info@makhazin.ly', // ⚠️ placeholder — confirm real address
  city: { ar: 'مصراتة، ليبيا', en: 'Misurata, Libya' },
}

export const AR = {
  dir: 'rtl',
  langLabel: 'EN',
  nav: {
    about: 'من نحن',
    why: 'لماذا نحن',
    products: 'منتجاتنا',
    identity: 'الهوية',
    contact: 'تواصل معنا',
  },
  hero: {
    name: 'مخازن الدولية',
    sub: 'لإستيراد المواد الغذائية',
    tagline: 'إرث ليبي عريق في التجارة، وثقة تُبنى بالجودة',
    cta: 'تواصل معنا',
    scroll: 'مرر للأسفل',
  },
  about: {
    kicker: 'قصة الهوية',
    title: 'من بوابات قرزة إلى قوس لبدة',
    body: [
      'بعد دراسة طويلة للسوق والمنافسين، بُني شكل العلامة بطريقة أثرية تعكس التراث الليبي في التجارة، وتراعي الفئة العمرية لعملائنا الممتدة بين 30 و55 عامًا، ليشعروا بالانتماء وبأن الشعار مألوف لديهم.',
      'استُلهم الشكل من عناصر العمارة والبوابات الأثرية في مدينة قرزة، وقوس سبتيموس سفيروس عند مدخل مدينة لبدة الكبرى — مدينتان اشتهرتا كمركز حيوي للتجارة والزراعة على طريق القوافل بين شمال ليبيا وجنوبها.',
    ],
    stats: [
      { value: '30–55', label: 'الفئة العمرية لعملائنا' },
      { value: '2', label: 'مدينتان أثريتان ألهمتا الشعار' },
      { value: '100%', label: 'التزام بمعايير الجودة' },
    ],
  },
  why: {
    kicker: 'شخصية العلامة',
    title: 'لماذا مخازن الدولية',
    cards: [
      { t: 'الموثوقية', d: 'علاقات عمل مبنية على الثقة والشفافية في كل شحنة.' },
      { t: 'الاحترافية', d: 'إدارة دقيقة لكل مراحل الاستيراد والتوريد.' },
      { t: 'الجودة', d: 'معايير صارمة لاختيار وتخزين المواد الغذائية.' },
      { t: 'حديث وبسيط', d: 'أسلوب عمل واضح وسلس بلا تعقيد.' },
      { t: 'الكفاءة', d: 'تنفيذ سريع يراعي جدارة الشركة بالثقة.' },
    ],
  },
  products: {
    kicker: 'ما نستورده',
    title: 'مواد غذائية بالجملة',
    // ⚠️ Categories derived from the brainstorm mind-map in the deck.
    // Confirm against what Makhazin actually imports before launch.
    note: 'قائمة استرشادية — تُحدَّث حسب التوفر الموسمي',
    items: [
      { t: 'خضروات', d: 'خيار، فلفل، وأصناف موسمية مختارة.' },
      { t: 'فواكه', d: 'تفاح، موز، برتقال، وفواكه مستوردة.' },
      { t: 'حبوب وبقوليات', d: 'فول، حمص، وأصناف الحبوب الأساسية.' },
      { t: 'قهوة ومشروبات', d: 'قهوة محمصة وخام بمواصفات تجارية.' },
      { t: 'بسكويت وحلويات', d: 'منتجات مغلفة بعلامات عالمية.' },
      { t: 'مجمدات', d: 'سلسلة تبريد محكومة من الميناء إلى المخزن.' },
    ],
  },
  identity: {
    kicker: 'لماذا قرزة و لبدة؟',
    title: 'مدينتان بُنيتا على التجارة',
    body: [
      'قرزة مدينة أثرية ليبية تمتاز بموقعها الاستراتيجي على طريق القوافل بين جنوب وشمال ليبيا. كانت تُعد مركزًا حيويًا تجاريًا وزراعيًا مهمًا.',
      'ولبدة الكبرى تحظى بقربها من مناطق زراعية غنية مثل مرتفعات الحسان الثلاث وترهونة ونهر السنبس ووادي كعام. كانت التجارة والزراعة من أهم مصادر الثراء في المدينة.',
    ],
    colors: {
      title: 'الألوان',
      lead: 'اختيار الألوان تم أخذها من الطبيعة المحيطة وترابطها بشخصية العلامة.',
      items: [
        { hex: '#F59D05', name: 'الأصفر', d: 'النشاط والنمو والحيوية' },
        { hex: '#0F6679', name: 'الأزرق', d: 'الرسمية والاحترافية في العمل' },
      ],
    },
  },
  contact: {
    kicker: 'تواصل معنا',
    title: 'نسعد بخدمتكم',
    lead: 'أخبرنا باحتياجكم وسنعود إليكم في أقرب وقت.',
    addrLabel: 'العنوان',
    phoneLabel: 'الهاتف',
    emailLabel: 'البريد الإلكتروني',
    form: {
      name: 'الاسم',
      email: 'البريد الإلكتروني',
      msg: 'رسالتك',
      submit: 'إرسال',
      sent: 'تم الإرسال، شكرًا لك',
    },
  },
  footer: {
    tagline: 'لإستيراد المواد الغذائية',
    rights: 'جميع الحقوق محفوظة',
  },
}

export const EN = {
  dir: 'ltr',
  langLabel: 'ع',
  nav: {
    about: 'About',
    why: 'Why Us',
    products: 'Products',
    identity: 'Identity',
    contact: 'Contact',
  },
  hero: {
    name: 'MAKHAZIN ALDUWALIA',
    sub: 'To Import Foodstuffs',
    tagline: 'A Libyan heritage of trade, built on trust',
    cta: 'Get in touch',
    scroll: 'Scroll',
  },
  about: {
    kicker: 'The identity story',
    title: 'From the gates of Ghirza to the arch of Leptis Magna',
    body: [
      "After long research into the market and our competitors, the mark was built in an archaeological style that reflects Libya's trading heritage — and speaks to our customers, aged 30 to 55, so the mark feels familiar and gives them a sense of belonging.",
      'The shape draws on the architecture and ancient gates of Ghirza, and the Arch of Septimius Severus at the entrance to Leptis Magna — two cities that stood as vital centres of trade and agriculture on the caravan route between the north and south of Libya.',
    ],
    stats: [
      { value: '30–55', label: 'Age range of our customers' },
      { value: '2', label: 'Ancient cities behind the mark' },
      { value: '100%', label: 'Commitment to quality standards' },
    ],
  },
  why: {
    kicker: 'Brand personality',
    title: 'Why Makhazin Alduwalia',
    cards: [
      { t: 'Trustworthy', d: 'Relationships built on trust and transparency, shipment after shipment.' },
      { t: 'Professional', d: 'Careful management across every stage of import and supply.' },
      { t: 'Quality', d: 'Strict standards for sourcing and storing foodstuffs.' },
      { t: 'Modern & Simple', d: 'A clear, smooth way of working, without complication.' },
      { t: 'Efficient', d: "Fast execution that lives up to the company's credibility." },
    ],
  },
  products: {
    kicker: 'What we import',
    title: 'Wholesale foodstuffs',
    note: 'Indicative list — updated with seasonal availability',
    items: [
      { t: 'Vegetables', d: 'Cucumber, peppers and selected seasonal produce.' },
      { t: 'Fruit', d: 'Apples, bananas, oranges and imported fruit.' },
      { t: 'Grains & Pulses', d: 'Fava beans, chickpeas and staple grains.' },
      { t: 'Coffee & Drinks', d: 'Roasted and green coffee to commercial spec.' },
      { t: 'Biscuits & Confectionery', d: 'Packaged products from global brands.' },
      { t: 'Frozen Goods', d: 'A controlled cold chain from port to warehouse.' },
    ],
  },
  identity: {
    kicker: 'Why Ghirza and Leptis Magna?',
    title: 'Two cities built on trade',
    body: [
      'Ghirza is an ancient Libyan city distinguished by its strategic position on the caravan route between the south and north of Libya. It was considered a vital commercial and agricultural centre.',
      'Leptis Magna benefits from its closeness to rich agricultural areas such as the Three Hassan highlands, Tarhuna, the Sinbis river and Wadi Ka’am. Trade and agriculture were among the city’s greatest sources of wealth.',
    ],
    colors: {
      title: 'The colours',
      lead: 'The palette was drawn from the surrounding landscape and its link to the brand’s character.',
      items: [
        { hex: '#F59D05', name: 'Amber', d: 'Activity, growth and vitality' },
        { hex: '#0F6679', name: 'Teal', d: 'Formality and professionalism at work' },
      ],
    },
  },
  contact: {
    kicker: 'Contact',
    title: 'We would love to hear from you',
    lead: 'Tell us what you need and we will get back to you shortly.',
    addrLabel: 'Address',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    form: {
      name: 'Name',
      email: 'Email',
      msg: 'Message',
      submit: 'Send',
      sent: 'Sent — thank you',
    },
  },
  footer: {
    tagline: 'To Import Foodstuffs',
    rights: 'All rights reserved',
  },
}

export const DICT = { ar: AR, en: EN }
