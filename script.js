const revealItems = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealItems.forEach((item) => observer.observe(item));

const fileInput = document.querySelector("#file-upload");
const fileName = document.querySelector("#file-name");
const languageButtons = document.querySelectorAll(".language-button");
let currentLanguage = "en";

const setLanguage = (language) => {
  currentLanguage = language;
  document.documentElement.lang = language;

  document.querySelectorAll("[data-en][data-it]").forEach((element) => {
    element.textContent = element.dataset[language];
  });

  document.querySelectorAll("[data-en-placeholder][data-it-placeholder]").forEach((element) => {
    element.placeholder = element.dataset[`${language}Placeholder`];
  });

  if (fileName && !fileInput?.files.length) {
    fileName.textContent = fileName.dataset[language];
  }

  languageButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === language);
  });
};

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

if (fileInput && fileName) {
  fileInput.addEventListener("change", () => {
    fileName.textContent = fileInput.files[0]?.name || fileName.dataset[currentLanguage];
  });
}

const quoteForm = document.querySelector(".quote-form");

if (quoteForm) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(quoteForm);
    const labels = currentLanguage === "it"
      ? {
          heading: "Nuova richiesta di preventivo per K2 Studio",
          name: "Nome",
          contact: "Contatto",
          project: "Tipo di progetto",
          material: "Preferenza materiale",
          file: "File",
          noFile: "Nessun file selezionato",
          notes: "Note",
          attach: "Allega file STL, OBJ o STEP prima di inviare questa email.",
          subject: "Richiesta preventivo K2 Studio"
        }
      : {
          heading: "New quote request for K2 Studio",
          name: "Name",
          contact: "Contact",
          project: "Project Type",
          material: "Material Preference",
          file: "File",
          noFile: "No file selected",
          notes: "Notes",
          attach: "Please attach STL, OBJ, or STEP files before sending this email.",
          subject: "K2 Studio Quote Request"
        };
    const selectedFile = fileInput?.files[0]?.name || labels.noFile;
    const body = [
      labels.heading,
      "",
      `${labels.name}: ${formData.get("name") || ""}`,
      `${labels.contact}: ${formData.get("contact") || ""}`,
      `${labels.project}: ${formData.get("project-type") || ""}`,
      `${labels.material}: ${formData.get("material") || ""}`,
      `${labels.file}: ${selectedFile}`,
      "",
      `${labels.notes}:`,
      formData.get("notes") || "",
      "",
      labels.attach
    ].join("\n");

    const mailto = new URL("mailto:k2studiomilano@gmail.com");
    mailto.searchParams.set("subject", labels.subject);
    mailto.searchParams.set("body", body);
    window.location.href = mailto.toString();
  });
}

setLanguage("en");
