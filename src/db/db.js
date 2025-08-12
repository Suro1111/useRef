const navLink = ["Դասընթացներ", "Առավելություններ", "Թրեյներներ", "Մեր մասին"];
const dataLessons = [
  [
    {
      image: "https://smartcode.am/public/image/courses/front-end.svg",
      title: "WEB Front-End",
      lesson: "Դասընթաց",
      time: "9 ամիս",
      gin: "58,000 ֏",
    },
    {
      image: "https://smartcode.am/public/image/courses/python-ml.svg",
      title: "Python (ML / AI)",
      lesson: "Դասընթաց",
      time: "7 ամիս",
      gin: "68,000 ֏",
    },
    {
      image: "https://smartcode.am/public/image/courses/java.svg",
      title: "Java",
      lesson: "Դասընթաց",
      time: "6 ամիս",
      gin: "68,000 ֏",
    },
    {
      image: "https://smartcode.am/public/image/courses/javaScript.svg",
      title: "JavaScript",
      lesson: "Դասընթաց",
      time: "3.5 ամիս",
      gin: "58,000 ֏",
    },
  ],
  [
    {
      image: "https://smartcode.am/public/image/courses/react.svg",
      title: "React.js (Redux)",
      lesson: "Դասընթաց",
      time: "3 ամիս",
      gin: "58,000 ֏",
    },
    {
      image: "https://smartcode.am/public/image/courses/node.svg",
      title: "Node.js",
      lesson: "Դասընթաց",
      time: "3 ամիս",
      gin: "68,000 ֏",
    },
    {
      image: "https://smartcode.am/public/image/courses/devops.svg?v=1.2",
      title: "DevOps",
      lesson: "Դասընթաց",
      time: "4 ամիս",
      gin: "68,000 ֏",
    },
    {
      image: "https://smartcode.am/public/image/courses/C.svg",
      title: "C#",
      lesson: "Դասընթաց",
      time: "6 ամիս",
      gin: "68,000 ֏",
    },
  ],
  [
    {
      image: "https://smartcode.am/public/image/courses/python-django.svg",
      title: "Python (Django)",
      lesson: "Դասընթաց",
      time: "5 ամիս",
      gin: "68,000 ֏",
    },
    {
      image: "https://smartcode.am/public/image/courses/php.svg",
      title: "PHP (Laravel)",
      lesson: "Դասընթաց",
      time: "6 ամիս",
      gin: "68,000 ֏",
    },
    {
      image: "https://smartcode.am/public/image/courses/full-stack.svg",
      title: "WEB Full-Stack",
      lesson: "Դասընթաց",
      time: "11 ամիս",
      gin: "58,000 ֏",
    },
    {
      image: "https://smartcode.am/public/image/courses/ui-ux.svg?v=1.1",
      title: "UX / UI Design",
      lesson: "Դասընթաց",
      time: "4 ամիս",
      gin: "65,000 ֏",
    },
  ],
  [
    {
      image: "https://smartcode.am/public/image/courses/qa.svg",
      title: "QA Engineer",
      lesson: "Դասընթաց",
      time: "6 ամիս",
      gin: "68,000 ֏",
    },
    {
      image:
        "https://smartcode.am/public/image/courses/graphic-design.svg?v=1.2",
      title: "Graphic Design",
      lesson: "Դասընթաց",
      time: "3 ամիս",
      gin: "65,000 ֏",
    },
    {
      image: "https://smartcode.am/public/image/courses/pm.svg",
      title: "Product Management",
      lesson: "Դասընթաց",
      time: "4 ամիս",
      gin: "68,000 ֏",
    },
    {
      image: "https://smartcode.am/public/image/courses/c++.svg",
      title: "C++",
      lesson: "Դասընթաց",
      time: "6 ամիս",
      gin: "68,000 ֏",
    },
  ],
  [
    {
      image: "https://smartcode.am/public/image/courses/interior-design.svg",
      title: "Interior Design",
      lesson: "Դասընթաց",
      time: "8 ամիս",
      gin: "65,000 ֏",
    },
  ],
];
const adventageData = [
  {
    itemLogo: "far fa-user-circle",
    stronTitle: "Փորձառու",
    title: "մասնագետներ",
    arrow: "fas fa-chevron-down arrow",
    arrowUp: "fas fa-chevron-up arrow",
    id: "1",
    text: "Դասավանդում են փորձառու մասնագետներ, ովքեր կմատուցեն Ձեզ բարդ թվացող ինֆորմացիան բավականին պարզեցված տեսքով:",
  },
  {
    itemLogo: "far fa-check-circle",
    stronTitle: "Փոքր խմբեր",
    title: "անհատական մոտեցում",
    arrow: "fas fa-chevron-down arrow",
    arrowUp: "fas fa-chevron-up arrow",
    id: "2",
    text: "Դասընթացները անցկացվում են՝ 6-8 ուսանողից կազմված խմբերից, ապահովելով անհատական մոտեցում յուրաքանչյուր ուսանողին:",
  },
  {
    itemLogo: "fas fa-mug-hot",
    stronTitle: "Հարմարավետ",
    title: "կահավորված լսարաններ",
    arrow: "fas fa-chevron-down arrow",
    arrowUp: "fas fa-chevron-up arrow",
    id: "3",
    text: "Մեր հարմարավետ կահավորված լսարաններում Ձեր ուսման պրոցեսը կդառնա էլ ավելի հաճելի։",
  },
  {
    itemLogo: "fas fa-hand-holding-heart",
    stronTitle: "Փորձնական",
    title: "3 դաս",
    arrow: "fas fa-chevron-down arrow",
    arrowUp: "fas fa-chevron-up arrow",
    id: "4",
    text: "Բոլոր ուսանողներին կտրամադրվի 3 փորձնական դաս, որը Ձեզ հնարավորություն կտա փորձել Ձեր ուժերը և ծանոթանալ դասապրոցեսի ընթացքին։"
  },
  {
    itemLogo: "far harp fa-solid fa-video",
    stronTitle: "Դասի",
    title: "ձայնագրություն",
    arrow: "fas fa-chevron-down arrow",
    arrowUp: "fas fa-chevron-up arrow",
    id: "5",
    text: "Յուրաքանչյուր դասի ավարտին կստանաք նաև դասի տեսագրությունը՝ տանը կրկնելու համար։"
  },
  {
    itemLogo: "fa-sharp fa-solid fa-headset",
    stronTitle: "Օնլայն ",
    title: "օգնական",
    arrow: "fas fa-chevron-down arrow",
    arrowUp: "fas fa-chevron-up arrow",
    id: "6",
    text: "Կուրսի ամբողջ ընթացքում դուք կստանաք հեռավար աջակցություն` մասնագետի կողմից:"
  },
  {
    itemLogo: "far fa-hourglass",
    stronTitle: "Ապառիկ ",
    title: "ուսուցում",
    arrow: "fas fa-chevron-down arrow",
    arrowUp: "fas fa-chevron-up arrow",
    id: "7",
    text: "Շատ լավ հնարավորություն՝ սովորել ապառիկ պայմաններով և վճարել ուսման համար դասընթացի ավարտին՝ աշխատանքի անցնելուց հետո:"
  },
  {
    itemLogo: "fa-sharp fa-solid fa-briefcase",
    stronTitle: "Կարիերային ",
    title: "աճ",
    arrow: "fas fa-chevron-down arrow",
    arrowUp: "fas fa-chevron-up arrow",
    id: "8",
    text: "Բոլոր ուսանողները կստանան 1 ամսյա անվճար թրեյնինգ մեր HR մասնագետի կողմից` հաջողակ կարիերա ստեղծելու համար"
  },
  {
    itemLogo: "far fa-building",
    stronTitle: "Աշխատանքի ",
    title: "առաջարկ",
    arrow: "fas fa-chevron-down arrow",
    arrowUp: "fas fa-chevron-up arrow",
    id: "9",
    text: "Դասընթացի ավարտին լավագույն արդյունք ցուցաբերած ուսանողներին կաջակցենք աշխատանքի ընդունման հարցում:"
  },
];
const webSitePageData = [
  {
    link: "https://www.facebook.com/SmartCode.am/",
    logo: "fa-brands fa-facebook-f",
  },
  {
    link: "https://www.linkedin.com/company/smartcode-development-school/",
    logo: "fa-brands fa-linkedin-in",
  },
  {
    link: "https://www.instagram.com/smartcode.am/",
    logo: "fa-brands fa-instagram",
  },
  {
    link: "https://www.tiktok.com/@smartcode.am",
    logo: "fa-brands fa-tiktok",
  },
];
export { navLink, webSitePageData, dataLessons, adventageData };
