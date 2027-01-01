const PAGE_CONFIG = {
  // Page title & intro shown at the top of this category page
  title: {
    hu: "Eszközök",
    en: "Equipments"
  },
  intro: {
    hu: "...",
    en: "..."
  },

  // ============================================================
  // GROUPS ON THIS PAGE (Add as many groups as you need)
  // Order inside each group:
  //   1. Header (title)
  //   2. Optional description
  //   3. Slideshow (automatically loads 1.jpg, 2.jpg, 3.jpg... from 'folder')
  //   4. Optional YouTube video (just paste the 11-character video ID, or "")
  //   5. Optional external link (or null)
  // ============================================================
  groups: [
    {
      folder: "group-101",
      title: {
        hu: "Szürkebegy (16 nyüstös)",
        en: "Szürkebegy (16 shafts)"
      },
      count: 13,
      description: {
        hu: "...",
        en: "..."
      },
      // Example: for https://www.youtube.com/watch?v=dQw4w9WgXcQ, the ID is "dQw4w9WgXcQ"
      youtubeId: "2D6X2B9I87U",
    },
    {
      folder: "group-102",
      title: {
        hu: "Szürkebegy (8 nyüstös)",
        en: "Szürkebegy (8 shafts)"
      },
      description: {
        hu: "...",
        en: "..."
      },
      count: 5,
      externalLink: {
        url: "../table-loom-assembly/index.html",
        hu: "Bővebben az összerakásról →",
        en: "Read more about the assembly →"
      },
      // Example: for https://www.youtube.com/watch?v=dQw4w9WgXcQ, the ID is "dQw4w9WgXcQ"
      youtubeId: "VAlj-qBK-Po",
    },
    {
      folder: "group-103",
      title: {
        hu: "Szövőszék kirakós",
        en: "Loom puzzle"
      },
      count: 16,
      description: {
        hu: "...",
        en: "..."
      }
    },
    {
      folder: "group-106",
      title: {
        hu: "Szalagszövő",
        en: "Inkle loom"
      },
      count: 4,
      description: {
        hu: "...",
        en: "..."
      }
    },
    {
      folder: "group-104",
      title: {
        hu: "Sodringoló",
        en: "Braiding machine"
      },
      count: 7,
      description: {
        hu: "...",
        en: "..."
      },
      youtubeId: "C03geLvQMIM",
    },
    {
      folder: "group-105",
      title: {
        hu: "Lego sodringoló",
        en: "Lego braiding machine"
      },
      count: 2,
      description: {
        hu: "...",
        en: "..."
      },
      youtubeId: "jqe8bw9Qw9k",
    },
    {
      folder: "group-107",
      title: {
        hu: "Akril sodringoló",
        en: "Acril braiding machine"
      },
      count: 4,
      description: {
        hu: "...",
        en: "..."
      }
    }

  ]
};
