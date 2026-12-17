const SITE_CONFIG = {
  // Default language: 'hu' (Hungarian) or 'en' (English)
  defaultLang: 'hu',

  // ============================================================
  // SUBPAGES LIST (English folder names, bilingual display names)
  // ============================================================
  subpages: [
    {
      folder: "weavings",
      hu: "Szőttesek",
      en: "Weavings"
    },
    {
      folder: "tools",
      hu: "Eszközök",
      en: "Equipments"
    }
  ],

  // ============================================================
  // GENERAL & SUBPAGE TEXT (Hungarian & English)
  // ============================================================
  text: {
    hu: {
      pageTitle: "CsM kéziszövő",
      tagline: "Kézzel szövött egyedi textilek",
      backHome: "← Vissza a főoldalra",

      // Home Page Intro
      aboutHeading: "Üdvözlöm a weboldalamon! ",
      aboutBio: 'Csökmei Márta vagyok, kéziszövő. Örömmel mutatom be saját készítésű szövött munkáimat, remélem, hogy itt talál inspiráló ötleteket, és élvezni fogja a szövéssel kapcsolatos szenvedélyemet és kreativitásomat! A férjem segítségével nemcsak saját készítésű szövött munkáimat mutatom be, hanem egyedi szövőszékeket is készítünk, amelyekről többet a „Eszközök” részben olvashat.',
      readMoreAbout: "Rólam →",
      categoriesHeading: "Kérem, válasszon kategóriát",

      // "Rólam" (About Me) Subpage
      aboutPageTitle: "Rólam – CsM kéziszövő",
      aboutFullHeading: "Rólam",
      aboutFullParagraphs: [
        "Csökmei Márta kéziszövő vagyok. 1981-ben Korényi Dalma kézmüveskörében találtam rá a szövésre. A néprajz szak elvégzése után, Varga Mária  kézi szövőnél dolgoztam néhány évig. 1989-től 1993-ig az USA-ban ismerkedtem tovább a  különböző szövéstechnikákkal, fonalfestéssel. Azóta is szeretek kísérletezni , megtanulni különböző magyar tájegységek és más nemzetek szövéstechnikáit, mintakincsét.",
        "Hazatérve önálló szövőként vállaltam különböző megrendeléseket, részt vettem vásárokon (Mesterségek ünnepe, Iparművészeti Múzeum), tanítottam övszövést.",
        "Készítettem egyedi ágytakarókat, falvédőket, párnákat, sálakat, mellényeket 4-8 nyüstös mintákkal.",
        "Szövéseim másik csoportját a szakrális textiliák alkotják: református  úrasztali terítő őskeresztyén szimbólummal, evangélikus oltárterítő, katolikus miseruha és stóla. Az utóbbi díjat is nyert Békéscsabán.",
        "A harmadik csoportba különböző népviseleti darabok rekonstrukciói tartoznak főként a Magyar Nemzeti Táncegyüttes  különböző műsoraihoz. Ezekhez a Néprajzi Múzeum gyűjteményében is végeztem kutatásokat.( finn öv 1895-ből, örmény dupla-szövött öv, mezőségi viselet, sokác kötény) Szerettem ezeket a munkákat, mert a kutatás során mindig  volt valami meglepetés, egy-egy üzenet, útmutató az  eredeti szövőtől.",
        "2009-től 2021-ig Walesben éltünk, ahol házi-szülőként dolgoztam egy nemzetközi bentlakásos iskolában 16-19 éves fiatalokkal. Velük sokféle kézművességet is kipróbáltunk, időnként terápiás célból is.",
        "2023-ban nyugdíjas lettem, gyermekeim felnőttek, és mostmár szeretnék még több időt a szövőszék mellett tölteni."
      ],

      // "Írj nekem" (Write to Me) Subpage
      contactPageTitle: "Írjon nekem – CsM kéziszövő",
      writeMeHeading: "Írjon nekem",
      writeMeIntro: "Kérdése van egy alkotással kapcsolatban, vagy egyedi megrendelésről érdeklődne? Töltse ki az alábbi űrlapot, és üzenete közvetlenül az e-mail címemre érkezik.",
      formNameLabel: "Név",
      formNamePlaceholder: "Az Ön neve",
      formEmailLabel: "E-mail cím",
      formEmailPlaceholder: "pelda@email.hu",
      formMessageLabel: "Üzenet",
      formMessagePlaceholder: "Írja ide üzenetét...",
      formSubmitBtn: "Üzenet küldése",
      formSending: "Küldés folyamatban...",
      formSuccess: "Köszönöm! Az üzenetét sikeresen elküldte, hamarosan válaszolok.",
      formError: "Hiba történt a küldés során. Kérem, próbálja újra később, vagy írjon közvetlenül e-mailt.",

      collapseBtn: "▲ Összecsukás",

      // Footer
      contactHeading: "Kapcsolat",
      writeMeLinkText: "Írjon nekem üzenetet →",
      emailLabel: "E-mail:",
      phoneLabel: "Telefon:",
      locationLabel: "Műhely:",
      locationValue: "Göd, Magyarország",
      copyright: "© 2026 Minden jog fenntartva."
    },
    en: {
      pageTitle: "CsM handweaver",
      tagline: "Unique handwoven textiles",
      backHome: "← Back to Home",

      // Home Page Intro
      aboutHeading: "Welcome to my website!",
      aboutBio: 'I am Márta Csökmei, a hand weaver. I am happy to present my handmade woven works, I hope you will find inspiration here and enjoy my passion and creativity for weaving! With the help of my husband, I not only present my own woven works, but we also make unique looms, which you can read more about in the "Equipments" section.',
      readMoreAbout: "About me →",
      categoriesHeading: "Explore My Work",

      // "About Me" Subpage
      aboutPageTitle: "About Me – CsM handweaver",
      aboutFullHeading: "About Me",
      aboutFullParagraphs: [
        "I am Márta Csökmei, hand weaver. I discovered weaving in 1981 at the workshop of Dalma Korényi. After completing my ethnography degree, I worked for a few years for the hand weaver Mária Varga. From 1989 to 1993 I studied the different weaving techniques and yarn dyeing in the USA. Since then I like to experiment and learn the weaving techniques and patterns of different Hungarian regions and other nations.",
        "When I returned home, I took on various orders as an independent weaver, participated in fairs (Festival of Crafts, Museum of Applied Arts) and taught belt weaving.",
        "I made unique bedspreads, wall protectors, pillows, scarves, vests with 4-8 shaft patterns.",
        "Another group of my weavings is made up of sacred textiles: a Reformed table cloth with an early Christian symbol, a Lutheran altar cloth, a Catholic mass vestment and a stole. The latter won an award in Békéscsaba.",
        "The third group includes reconstructions of various folk costume pieces, mainly for the various programs of the Hungarian National Dance Ensemble. For these I also carried out research using the collection of the Museum of Ethnography (Finnish belt from 1895, Armenian double-woven belt, clothing from Mezőség, aprons from Šokac ) I loved these works because during the research there was always something surprising, a message or a guide from the original weaver.",
        "From 2009 to 2021 we lived in Wales, where I worked as a house parent at an international boarding school with 16-19 year olds. With them we tried a variety of handicrafts, sometimes for therapeutic purposes.",
        "I retired in 2023, my children are grown up, and now I want to spend even more time at the loom."
      ],

      // "Write to Me" Subpage
      contactPageTitle: "Write to Me – CsM handweaver",
      writeMeHeading: "Write to Me",
      writeMeIntro: "Have a question about a piece or interested in a custom commission? Fill out the form below and your message will be sent directly to my email inbox.",
      formNameLabel: "Your Name",
      formNamePlaceholder: "Jane Doe",
      formEmailLabel: "Your Email",
      formEmailPlaceholder: "you@example.com",
      formMessageLabel: "Message",
      formMessagePlaceholder: "Write your message here...",
      formSubmitBtn: "Send Message",
      formSending: "Sending...",
      formSuccess: "Thank you! Your message has been sent, and I will get back to you soon.",
      formError: "Something went wrong while sending. Please try again or email me directly.",

      collapseBtn: "▲ Collapse",

      // Footer
      contactHeading: "Contact",
      writeMeLinkText: "Write to me →",
      emailLabel: "Email:",
      phoneLabel: "Phone:",
      locationLabel: "Studio:",
      locationValue: "Göd, Hungary",
      copyright: "© 2026 All rights reserved."
    }
  }
};
