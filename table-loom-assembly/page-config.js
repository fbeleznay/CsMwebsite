const INSTRUCTION_CONFIG = {
  // Set to false (or comment out) once all steps and details are finished
  underConstruction: true,

  underConstructionNotice: {
    hu: "Ez az oldal még szerkesztés alatt áll – a részletek és útmutatók folyamatosan bővülnek.",
    en: "This page is still under construction – steps and details are being added."
  },

  title: {
    hu: "Asztali szövőszék",
    en: "DIY table loom"
  },

  intro: {
    hu: "...",
    en: "...."
  },

  // ============================================================
  // CONTENT BLOCKS (Rendered in order from top to bottom)
  // Supported types:
  //   - "heading":   { type: "heading", hu: "...", en: "..." }
  //   - "paragraph": { type: "paragraph", hu: "...", en: "..." }
  //   - "image":     { type: "image", file: "images/example.jpg", caption: { hu: "...", en: "..." }, alt: { hu: "...", en: "..." } }
  //   - "link":      { type: "link", url: "https://...", hu: "...", en: "..." }
  // ============================================================
  blocks: [
    {
      type: "heading",
      hu: "...",
      en: "..."
    },
    {
      type: "paragraph",
      hu: "...",
      en: "..."
    },
    {
      type: "image",
      file: "images/osszerakas001.jpg",
      alt: {
        hu: "...",
        en: "..."
      }
    },
    {
      type: "image",
      file: "images/osszerakas002.jpg",
      alt: {
        hu: "...",
        en: "..."
      }
    },
    {
      type: "paragraph",
      hu: "...",
      en: "..."
    },
    {
      type: "image",
      file: "images/osszerakas003.jpg",
      caption: {
        hu: "...",
        en: "..."
      },
      alt: {
        hu: "...",
        en: "..."
      }
    }
  ]
};
