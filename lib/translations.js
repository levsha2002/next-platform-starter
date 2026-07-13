// UI translations for English, Spanish, and Russian.
// Legal pages (/privacy, /terms, /disclosures) intentionally remain in English —
// the English version is the controlling legal text.
export const languages = [
    { code: 'en', label: 'EN', name: 'English' },
    { code: 'es', label: 'ES', name: 'Español' },
    { code: 'ru', label: 'RU', name: 'Русский' }
];

export const translations = {
    en: {
        nav: { home: 'Home', contact: 'Contact' },
        hero: {
            title: 'Auto, Home & Life Insurance in Florida City, FL',
            subtitle:
                'Get a free, no-obligation quote from a licensed local agent. Serving Florida City, Homestead, and all of Miami-Dade County — in English, Spanish, and Russian.',
            ctaPrimary: 'Get a Free Quote',
            ctaSecondary: 'Call (305) 247-8877'
        },
        trust: [
            {
                title: 'Licensed & local',
                text: 'Florida-licensed agency (License #L109526) with an office on South Dixie Highway — talk to a real person who knows Miami-Dade.'
            },
            {
                title: 'Fast response',
                text: 'Every request gets a reply within one business day — usually much sooner.'
            },
            {
                title: 'No obligation',
                text: 'Quotes are free and come with zero pressure. Compare and decide at your own pace.'
            }
        ],
        services: {
            title: 'What we can help you insure',
            items: [
                { title: 'Auto', text: 'Cars, motorcycles, and commercial vehicles — liability, full coverage, SR-22.' },
                { title: 'Home & Condo', text: 'Homeowners, condo, and landlord policies for South Florida properties.' },
                { title: 'Renters', text: 'Affordable protection for your belongings, starting at just a few dollars a month.' },
                { title: 'Life', text: 'Term and permanent life insurance to protect the people who depend on you.' },
                { title: 'Business', text: 'Coverage for small businesses, contractors, and commercial property.' },
                { title: 'Policy Review', text: 'Already insured? Get a free review — many clients find savings or coverage gaps.' }
            ]
        },
        form: {
            cardTitle: 'Get Your Free Quote',
            firstName: 'First name',
            lastName: 'Last name',
            email: 'Email',
            phone: 'Phone',
            interest: 'What do you need?',
            selectOption: 'Select an option',
            interestOptions: [
                { value: 'Auto Insurance', label: 'Auto Insurance' },
                { value: 'Home / Condo Insurance', label: 'Home / Condo Insurance' },
                { value: 'Renters Insurance', label: 'Renters Insurance' },
                { value: 'Life Insurance', label: 'Life Insurance' },
                { value: 'Business Insurance', label: 'Business Insurance' },
                { value: 'Policy Review', label: 'Free Policy Review' },
                { value: 'Other', label: 'Other' }
            ],
            message: 'Message',
            consentPrefix: 'By checking this box, I expressly consent to receive calls, text messages, and emails from',
            consentSuffix:
                'at the contact information provided above regarding my inquiry, including via automated technology. Consent is not a condition of any purchase. Message and data rates may apply. I can opt out at any time. See our',
            and: 'and',
            privacyPolicy: 'Privacy Policy',
            terms: 'Terms of Service',
            submit: 'Send Request',
            sending: 'Sending…',
            thanksTitle: 'Thank you!',
            thanksText:
                'Your request has been received. A member of our team will reach out within one business day. In the meantime, feel free to explore the rest of the site.'
        },
        homeCta: {
            title: 'Ready for a better rate?',
            text: 'Tell us what you need and we’ll follow up within one business day.'
        },
        contact: {
            title: 'Contact Us',
            intro: 'Tell us what you need and we’ll get back to you within one business day. No spam, no obligation — just a conversation about your coverage.',
            otherWays: 'Other ways to reach us',
            emailLabel: 'Email',
            phoneLabel: 'Phone',
            addressLabel: 'Address',
            hours: 'Business hours: Monday–Friday, 9:00 AM–5:00 PM ET. Inquiries submitted after hours are answered the next business day.'
        }
    },
    es: {
        nav: { home: 'Inicio', contact: 'Contacto' },
        hero: {
            title: 'Seguros de auto, hogar y vida en Florida City, FL',
            subtitle:
                'Obtenga una cotización gratuita y sin compromiso de un agente local con licencia. Servimos a Florida City, Homestead y todo el condado de Miami-Dade — en inglés, español y ruso.',
            ctaPrimary: 'Cotización Gratis',
            ctaSecondary: 'Llame al (305) 247-8877'
        },
        trust: [
            {
                title: 'Con licencia y local',
                text: 'Agencia con licencia de Florida (Licencia #L109526) con oficina en South Dixie Highway — hable con una persona real que conoce Miami-Dade.'
            },
            {
                title: 'Respuesta rápida',
                text: 'Cada solicitud recibe respuesta dentro de un día hábil — normalmente mucho antes.'
            },
            {
                title: 'Sin compromiso',
                text: 'Las cotizaciones son gratuitas y sin presión. Compare y decida a su propio ritmo.'
            }
        ],
        services: {
            title: 'Qué podemos asegurar',
            items: [
                { title: 'Auto', text: 'Autos, motocicletas y vehículos comerciales — responsabilidad civil, cobertura completa, SR-22.' },
                { title: 'Casa y Condominio', text: 'Pólizas de propietarios, condominios y arrendadores para propiedades del sur de Florida.' },
                { title: 'Inquilinos', text: 'Protección económica para sus pertenencias, desde unos pocos dólares al mes.' },
                { title: 'Vida', text: 'Seguro de vida a término y permanente para proteger a quienes dependen de usted.' },
                { title: 'Negocios', text: 'Cobertura para pequeños negocios, contratistas y propiedad comercial.' },
                { title: 'Revisión de Póliza', text: '¿Ya está asegurado? Obtenga una revisión gratuita — muchos clientes encuentran ahorros o brechas de cobertura.' }
            ]
        },
        form: {
            cardTitle: 'Obtenga Su Cotización Gratis',
            firstName: 'Nombre',
            lastName: 'Apellido',
            email: 'Correo electrónico',
            phone: 'Teléfono',
            interest: '¿Qué necesita?',
            selectOption: 'Seleccione una opción',
            interestOptions: [
                { value: 'Auto Insurance', label: 'Seguro de Auto' },
                { value: 'Home / Condo Insurance', label: 'Seguro de Casa / Condominio' },
                { value: 'Renters Insurance', label: 'Seguro de Inquilinos' },
                { value: 'Life Insurance', label: 'Seguro de Vida' },
                { value: 'Business Insurance', label: 'Seguro de Negocios' },
                { value: 'Policy Review', label: 'Revisión Gratuita de Póliza' },
                { value: 'Other', label: 'Otro' }
            ],
            message: 'Mensaje',
            consentPrefix: 'Al marcar esta casilla, doy mi consentimiento expreso para recibir llamadas, mensajes de texto y correos electrónicos de',
            consentSuffix:
                'a la información de contacto proporcionada arriba con respecto a mi consulta, incluso mediante tecnología automatizada. El consentimiento no es una condición de compra. Pueden aplicarse tarifas de mensajes y datos. Puedo cancelar en cualquier momento. Consulte nuestra',
            and: 'y los',
            privacyPolicy: 'Política de Privacidad',
            terms: 'Términos de Servicio',
            submit: 'Enviar Solicitud',
            sending: 'Enviando…',
            thanksTitle: '¡Gracias!',
            thanksText:
                'Hemos recibido su solicitud. Un miembro de nuestro equipo se comunicará con usted dentro de un día hábil.'
        },
        homeCta: {
            title: '¿Listo para una mejor tarifa?',
            text: 'Díganos qué necesita y le responderemos dentro de un día hábil.'
        },
        contact: {
            title: 'Contáctenos',
            intro: 'Díganos qué necesita y le responderemos dentro de un día hábil. Sin spam, sin compromiso — solo una conversación sobre su cobertura.',
            otherWays: 'Otras formas de contactarnos',
            emailLabel: 'Correo',
            phoneLabel: 'Teléfono',
            addressLabel: 'Dirección',
            hours: 'Horario: lunes a viernes, 9:00 AM–5:00 PM ET. Las consultas enviadas fuera del horario se responden el siguiente día hábil.'
        }
    },
    ru: {
        nav: { home: 'Главная', contact: 'Контакты' },
        hero: {
            title: 'Автострахование, страхование жилья и жизни во Флорида-Сити',
            subtitle:
                'Получите бесплатный расчёт без обязательств от лицензированного местного агента. Обслуживаем Флорида-Сити, Хоумстед и весь округ Майами-Дейд — на английском, испанском и русском языках.',
            ctaPrimary: 'Бесплатный расчёт',
            ctaSecondary: 'Звоните: (305) 247-8877'
        },
        trust: [
            {
                title: 'Лицензия и офис рядом',
                text: 'Лицензированное агентство штата Флорида (лицензия #L109526), офис на South Dixie Highway — живое общение с человеком, который знает Майами-Дейд.'
            },
            {
                title: 'Быстрый ответ',
                text: 'Ответ на каждую заявку — в течение одного рабочего дня, обычно быстрее.'
            },
            {
                title: 'Без обязательств',
                text: 'Расчёт бесплатный и ни к чему не обязывает. Сравнивайте и решайте в своём темпе.'
            }
        ],
        services: {
            title: 'Что мы страхуем',
            items: [
                { title: 'Авто', text: 'Автомобили, мотоциклы и коммерческий транспорт — liability, полное покрытие, SR-22.' },
                { title: 'Дом и кондо', text: 'Полисы для домовладельцев, кондоминиумов и арендодателей в Южной Флориде.' },
                { title: 'Аренда', text: 'Недорогая защита вашего имущества — от нескольких долларов в месяц.' },
                { title: 'Жизнь', text: 'Срочное и постоянное страхование жизни для защиты тех, кто от вас зависит.' },
                { title: 'Бизнес', text: 'Покрытие для малого бизнеса, подрядчиков и коммерческой недвижимости.' },
                { title: 'Проверка полиса', text: 'Уже застрахованы? Бесплатная проверка — многие клиенты находят экономию или пробелы в покрытии.' }
            ]
        },
        form: {
            cardTitle: 'Получите бесплатный расчёт',
            firstName: 'Имя',
            lastName: 'Фамилия',
            email: 'Email',
            phone: 'Телефон',
            interest: 'Что вам нужно?',
            selectOption: 'Выберите вариант',
            interestOptions: [
                { value: 'Auto Insurance', label: 'Автострахование' },
                { value: 'Home / Condo Insurance', label: 'Страхование дома / кондо' },
                { value: 'Renters Insurance', label: 'Страхование арендатора' },
                { value: 'Life Insurance', label: 'Страхование жизни' },
                { value: 'Business Insurance', label: 'Страхование бизнеса' },
                { value: 'Policy Review', label: 'Бесплатная проверка полиса' },
                { value: 'Other', label: 'Другое' }
            ],
            message: 'Сообщение',
            consentPrefix: 'Отмечая этот пункт, я даю явное согласие на получение звонков, SMS и электронных писем от',
            consentSuffix:
                'по указанным выше контактным данным в связи с моим запросом, в том числе с использованием автоматизированных технологий. Согласие не является условием покупки. Может взиматься плата за сообщения и передачу данных. Я могу отказаться в любой момент. См. нашу',
            and: 'и',
            privacyPolicy: 'Политику конфиденциальности',
            terms: 'Условия использования',
            submit: 'Отправить заявку',
            sending: 'Отправка…',
            thanksTitle: 'Спасибо!',
            thanksText: 'Ваша заявка получена. Мы свяжемся с вами в течение одного рабочего дня.'
        },
        homeCta: {
            title: 'Хотите тариф выгоднее?',
            text: 'Расскажите, что вам нужно, — ответим в течение одного рабочего дня.'
        },
        contact: {
            title: 'Контакты',
            intro: 'Расскажите, что вам нужно, — ответим в течение одного рабочего дня. Без спама и обязательств: просто разговор о вашей страховке.',
            otherWays: 'Другие способы связи',
            emailLabel: 'Email',
            phoneLabel: 'Телефон',
            addressLabel: 'Адрес',
            hours: 'Часы работы: понедельник–пятница, 9:00–17:00 (ET). На заявки в нерабочее время отвечаем на следующий рабочий день.'
        }
    }
};
