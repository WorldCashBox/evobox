import { districtMeta, type City, type CityProfile } from "@/data/geo";
import { siteConfig } from "@/data/site";

export type CityFaq = { question: string; answer: string };

type ProfileCopy = {
  heading: string;
  body: string;
  productSlugs: string[];
  solutionLinks: { href: string; label: string }[];
};

const profiles: Record<CityProfile, ProfileCopy> = {
  shop: {
    heading: "Касса для магазина",
    body: "Для прилавка чаще берём Эвотор 6 или 7.3: нормальный экран и место под сканер марок. Если товар в Честном ЗНАКе, 2D-сканер закладываем сразу, а не после первого штрафа.",
    productSlugs: ["evotor-6", "evotor-7-3", "scanner-2d"],
    solutionLinks: [
      { href: "/solutions/retail", label: "Розница" },
      { href: "/solutions/marking", label: "Маркировка" },
    ],
  },
  cafe: {
    heading: "Касса для кафе",
    body: "Кофейне хватает компактного терминала, залу со столами удобнее крупный экран. Меню заводим кнопками, а не длинным справочником, и проверяем безналичный чек.",
    productSlugs: ["evotor-10", "evotor-6", "evotor-power-pos-base"],
    solutionLinks: [
      { href: "/solutions/horeca", label: "Кафе и рестораны" },
      { href: "/kupit/dlya-pekarni", label: "Пекарня и кофейня" },
    ],
  },
  service: {
    heading: "Касса для услуг",
    body: "Салону, мастерской и администратору нужна компактная касса: услуга в чеке, карта или QR, смена закрывается без отдельного кассира.",
    productSlugs: ["evotor-5i", "evotor-6", "evotor-pay"],
    solutionLinks: [
      { href: "/solutions/services", label: "Услуги" },
      { href: "/solutions/beauty", label: "Салоны" },
    ],
  },
  delivery: {
    heading: "Касса на выезд",
    body: "Если чек нужен у клиента, берём лёгкий Эвотор 5i или 5 ST. Он должен держать смену без розетки и отдавать карты и QR.",
    productSlugs: ["evotor-5i", "evotor-5-st", "evotor-pay"],
    solutionLinks: [
      { href: "/solutions/delivery", label: "Доставка и курьеры" },
      { href: "/kupit/dlya-kurera", label: "Касса для курьера" },
    ],
  },
  port: {
    heading: "Касса для торговли у порта",
    body: "Рядом с портом встречаются и опт, и обычный магазин. Смотрим маркировку и число смен: часто это Эвотор 6 или 7.3, а не самая маленькая мобильная касса.",
    productSlugs: ["evotor-6", "evotor-7-3", "scanner-2d"],
    solutionLinks: [
      { href: "/solutions/retail", label: "Розница" },
      { href: "/solutions/delivery", label: "Доставка" },
    ],
  },
  tourism: {
    heading: "Касса для кафе и сезонной точки",
    body: "В туристическом городе летом точек больше, чем зимой. Подбираем модель, которую успевают освоить сезонные сотрудники, и ФН на тот срок, который вам можно.",
    productSlugs: ["evotor-6", "evotor-5i", "evotor-10"],
    solutionLinks: [
      { href: "/solutions/horeca", label: "Общепит" },
      { href: "/solutions/street", label: "Сезон и улица" },
    ],
  },
  industry: {
    heading: "Касса для городского магазина и столовой",
    body: "В промышленном городе касса чаще стоит в магазине у домов или в столовой смены. Берём модель под поток после работы, а не выставочный комплект.",
    productSlugs: ["evotor-7-3", "evotor-6", "evotor-power-st"],
    solutionLinks: [
      { href: "/solutions/retail", label: "Магазин" },
      { href: "/solutions/services", label: "Услуги и столовые" },
    ],
  },
  market: {
    heading: "Касса для рынка и опта",
    body: "На рынке мало места и много наличных. Подойдёт компактный терминал, а если товар маркированный — со связью и 2D-сканером, иначе чек не сойдётся с требованием.",
    productSlugs: ["evotor-5-st", "evotor-6", "scanner-2d"],
    solutionLinks: [
      { href: "/solutions/street", label: "Рынок и улица" },
      { href: "/solutions/retail", label: "Розница" },
    ],
  },
};

export function cityProfile(city: City): ProfileCopy {
  return profiles[city.profile];
}

export function cityTitle(city: City): string {
  return `Купить кассу Эвотор ${city.inCity}`;
}

export function cityDescription(city: City): string {
  const tail =
    city.presence === "office"
      ? "Офис Эвобокс: выдача, ФН и регистрация ККТ."
      : "Доставка, ФН и удалённая регистрация ККТ. Офис во Владивостоке.";
  const text = `${city.scene} ${tail}`;
  if (text.length <= 170) return text;
  return `${text.slice(0, 167).trimEnd()}…`;
}

export function cityParagraphs(city: City): string[] {
  const profile = profiles[city.profile];
  const where =
    city.presence === "office"
      ? `Офис на ${siteConfig.address}. Можно приехать, посмотреть терминал и забрать комплект. ${siteConfig.workingHours}.`
      : city.presence === "visit"
        ? `До ${city.forCity} выезжаем из Владивостока: привезём кассу, поможем с регистрацией ККТ и покажем первую смену. Если выезд не нужен — отправим комплект транспортной и запустим удалённо.`
        : districtMeta[city.district].logistics;

  return [
    `${city.scene} Эвобокс подберёт смарт-терминал Эвотор, фискальный накопитель и запустит онлайн-кассу ${city.inCity}.`,
    `${city.name} — ${city.inRegion}. ${where}`,
    profile.body,
    "В цену до оплаты входят модель, срок ФН и то, без чего точка не откроется: ОФД, сканер или эквайринг, если они нужны. Отдельной наценки за то, что офис на Дальнем Востоке, нет.",
  ];
}

export function citySteps(city: City): string[] {
  const handover =
    city.presence === "office"
      ? "Отдаём комплект в офисе на Толстого или отвозим по Владивостоку."
      : city.presence === "visit"
        ? `Привозим ${city.inCity} либо передаём в транспортную компанию.`
        : `Отправляем ${city.inCity} транспортной компанией и присылаем трек. Срок зависит от службы и наличия, называем его до оплаты.`;

  return [
    `Пишете, что за точка ${city.inCity}: магазин, кафе, услуги или выезд, есть ли маркировка.`,
    "Подбираем модель Эвотор, ФН на 15 или 36 месяцев, ОФД и периферию. Фиксируем цену.",
    handover,
    "Регистрируем ККТ в ФНС, подключаем ОФД и проверяем чек. Маркировку и эквайринг включаем, только если они нужны.",
    "Показываем кассиру продажу, возврат и закрытие смены. Дальше остаёмся на техподдержке.",
  ];
}

export function cityFaq(city: City): CityFaq[] {
  const profile = profiles[city.profile];
  const visitAnswer =
    city.presence === "office"
      ? `Да. Офис ${city.inCity}, ${siteConfig.address}. Телефон ${siteConfig.phone}. Можно забрать кассу самому или оставить заявку на подбор.`
      : city.presence === "visit"
        ? `Да. ${city.name} в Приморском крае: приедем из Владивостока или отправим комплект и настроим удалённо. Офис — ${siteConfig.address}.`
        : `Да. Отдельного офиса ${city.inCity} нет: кассу отправляем из Владивостока, регистрацию ККТ и настройку делаем удалённо. Так же запускаем точки по всей России.`;

  return [
    {
      question: `Где купить кассу Эвотор ${city.inCity}?`,
      answer: visitAnswer,
    },
    {
      question: `Сколько стоит онлайн-касса ${city.inCity}?`,
      answer: `Сумма зависит от модели, ФН и сканера, а не от города. Цены терминалов — в каталоге. Итог для ${city.forCity} назовём в заявке до отправки, вместе со сроком доставки.`,
    },
    {
      question: `Как зарегистрировать ККТ ${city.inCity}?`,
      answer:
        "Нужны реквизиты ИП или ООО, адрес точки, доступ в кабинет ФНС и установленный ФН. Заявление и отчёт о регистрации проводим вместе с вами, в том числе удалённо. Пароли себе не забираем.",
    },
    {
      question: `Делаете замену ФН ${city.inCity}?`,
      answer:
        city.presence === "remote"
          ? "Да. Накопитель можно отправить в комплекте, шаги замены и перерегистрацию проводим удалённо. Менять лучше до последнего дня срока."
          : "Да, на точке или удалённо по шагам: закрыть архив, поставить новый ФН и перерегистрировать ККТ.",
    },
    {
      question: `Есть ли техподдержка Эвотор ${city.inCity}?`,
      answer: `Да. Ошибки смены, ОФД, маркировки и кассира разбираем удалённо. ${
        city.presence === "remote"
          ? "Выезд инженера в этот город не обещаем."
          : "По Приморью можем приехать, если удалённо вопрос не закрывается."
      }`,
    },
    {
      question: `${profile.heading} — какая модель ${city.inCity}?`,
      answer: profile.body,
    },
  ];
}

export const cityServiceLinks = [
  { href: "/kupit/kassu-evotor", label: "Купить кассу Эвотор" },
  { href: "/kupit/registraciya-kkt", label: "Регистрация ККТ" },
  { href: "/kupit/zamena-fn", label: "Замена ФН" },
  { href: "/kupit/markirovka", label: "Маркировка" },
  { href: "/kupit/tehpodderzhka", label: "Техподдержка" },
  { href: "/services/ts-piot", label: "ТС ПИоТ" },
  { href: "/kso", label: "Касса самообслуживания" },
  { href: "/catalog", label: "Цены в каталоге" },
] as const;
