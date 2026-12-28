// ===========================
// Theme Toggle (with storage)
// ===========================
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark" || savedTheme === "light") {
  root.setAttribute("data-theme", savedTheme);
} else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
  root.setAttribute("data-theme", "dark");
}

themeToggle.addEventListener("click", () => {
  const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", nextTheme);
  localStorage.setItem("portfolio-theme", nextTheme);
  themeToggle.setAttribute(
    "aria-label",
    nextTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"
  );
});

// ===========================
// Sticky Header & Mobile Menu
// ===========================
const header = document.getElementById("header");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 12);
});

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

// ===========================
// Toast Notification Helper
// ===========================
const toastEl = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2400);
}

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`${label} copied to clipboard`);
  } catch {
    showToast(`Could not copy ${label}`);
  }
}

// ===========================
// Typing Subtitle Animation
// ===========================
const typedTextEl = document.getElementById("typedText");
const phrases = [
  "Aspiring Programmer",
  "Learning C & Python",
  "Building Foundations in Code"
];

let phraseIdx = 0;
let charIdx = phrases[0].length;
let isDeleting = false;

function typeLoop() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typedTextEl.textContent = phrases[0];
    return;
  }

  const current = phrases[phraseIdx];
  if (isDeleting) {
    charIdx -= 1;
  } else {
    charIdx += 1;
  }

  typedTextEl.textContent = current.slice(0, charIdx);

  let delay = isDeleting ? 45 : 85;

  if (!isDeleting && charIdx === current.length) {
    delay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    phraseIdx = (phraseIdx + 1) % phrases.length;
    delay = 350;
  }

  setTimeout(typeLoop, delay);
}

setTimeout(() => {
  isDeleting = true;
  typeLoop();
}, 1800);

// ===========================
// Interactive Code Card Tabs
// ===========================
const codeDisplay = document.getElementById("codeDisplay");
const codeStatus = document.getElementById("codeStatus");
const codeTabs = document.querySelectorAll(".code-tab");
const copyCodeBtn = document.getElementById("copyCodeBtn");

const snippets = {
  python: {
    status: "Python • Beginner",
    plain: `# About me in Python
profile = {
    "name": "P.D.S.L. Rishitha",
    "location": "Tanuku, Andhra Pradesh",
    "email": "pasumarthirishitha@gmail.com",
    "phone": "9848987179",
    "skills": ["C (Beginner)", "Python (Beginner)"]
}

print("Hello from", profile["location"])`,
    html: `<span class="tok-com"># About me in Python</span>
profile = {
    <span class="tok-key">"name"</span>: <span class="tok-str">"P.D.S.L. Rishitha"</span>,
    <span class="tok-key">"location"</span>: <span class="tok-str">"Tanuku, Andhra Pradesh"</span>,
    <span class="tok-key">"email"</span>: <span class="tok-str">"pasumarthirishitha@gmail.com"</span>,
    <span class="tok-key">"phone"</span>: <span class="tok-str">"9848987179"</span>,
    <span class="tok-key">"skills"</span>: [<span class="tok-str">"C (Beginner)"</span>, <span class="tok-str">"Python (Beginner)"</span>]
}

<span class="tok-fn">print</span>(<span class="tok-str">"Hello from"</span>, profile[<span class="tok-str">"location"</span>])`
  },
  c: {
    status: "C • Beginner",
    plain: `/* About me in C */
#include <stdio.h>

int main() {
    char name[] = "P.D.S.L. Rishitha";
    char place[] = "Tanuku, Andhra Pradesh";
    char skills[] = "C & Python (Beginners)";

    printf("Hi, I'm %s\\n", name);
    printf("From: %s\\n", place);
    printf("Learning: %s\\n", skills);
    return 0;
}`,
    html: `<span class="tok-com">/* About me in C */</span>
<span class="tok-kw">#include</span> <span class="tok-str">&lt;stdio.h&gt;</span>

<span class="tok-kw">int</span> <span class="tok-fn">main</span>() {
    <span class="tok-kw">char</span> name[] = <span class="tok-str">"P.D.S.L. Rishitha"</span>;
    <span class="tok-kw">char</span> place[] = <span class="tok-str">"Tanuku, Andhra Pradesh"</span>;
    <span class="tok-kw">char</span> skills[] = <span class="tok-str">"C &amp; Python (Beginners)"</span>;

    <span class="tok-fn">printf</span>(<span class="tok-str">"Hi, I'm %s\\n"</span>, name);
    <span class="tok-fn">printf</span>(<span class="tok-str">"From: %s\\n"</span>, place);
    <span class="tok-fn">printf</span>(<span class="tok-str">"Learning: %s\\n"</span>, skills);
    <span class="tok-kw">return</span> 0;
}`
  }
};

let activeLang = "python";

function renderCode(lang) {
  activeLang = lang;
  codeDisplay.innerHTML = snippets[lang].html;
  codeStatus.textContent = snippets[lang].status;
}

codeTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const lang = tab.dataset.lang;
    codeTabs.forEach((t) => {
      const isSelected = t === tab;
      t.classList.toggle("active", isSelected);
      t.setAttribute("aria-selected", String(isSelected));
    });
    renderCode(lang);
  });
});

copyCodeBtn.addEventListener("click", () => {
  copyText(snippets[activeLang].plain, `${activeLang === "python" ? "Python" : "C"} snippet`);
});

renderCode("python");

// ===========================
// Click-to-Copy Info Cards
// ===========================
document.querySelectorAll(".info-card.copyable").forEach((card) => {
  const triggerCopy = () => {
    const value = card.dataset.copy;
    const label = card.querySelector(".info-label").textContent;
    copyText(value, label);
  };
  card.addEventListener("click", triggerCopy);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerCopy();
    }
  });
});

// ===========================
// Scroll Reveal & Progress Bars
// ===========================
const revealEls = document.querySelectorAll(".reveal");
const progressFills = document.querySelectorAll(".progress-fill");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const delay = Number(entry.target.dataset.delay || 0);
      setTimeout(() => {
        entry.target.classList.add("visible");
      }, delay);
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.14 }
);

revealEls.forEach((el) => revealObserver.observe(el));

const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const targetWidth = entry.target.dataset.width || "0%";
      entry.target.style.width = targetWidth;
      barObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.25 }
);

progressFills.forEach((fill) => barObserver.observe(fill));

// ===========================
// Active Nav Link on Scroll
// ===========================
const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute("id");
      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
      });
    });
  },
  { rootMargin: "-40% 0px -50% 0px" }
);

sections.forEach((section) => sectionObserver.observe(section));

// ===========================
// Contact Form (mailto compose)
// ===========================
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
const defaultNoteHTML = formNote.innerHTML;

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("senderName").value.trim();
  const email = document.getElementById("senderEmail").value.trim();
  const message = document.getElementById("senderMessage").value.trim();

  if (!name || !email || !message) {
    formNote.textContent = "Please fill in your name, email, and message.";
    formNote.classList.add("error");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formNote.textContent = "Please enter a valid email address.";
    formNote.classList.add("error");
    return;
  }

  formNote.classList.remove("error");
  formNote.innerHTML = defaultNoteHTML;

  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
  const body = encodeURIComponent(
    `Hi Rishitha,\n\n${message}\n\nBest regards,\n${name}\n(${email})`
  );

  window.location.href = `mailto:pasumarthirishitha@gmail.com?subject=${subject}&body=${body}`;
  showToast("Opening your email app...");
  contactForm.reset();
});

// ===========================
// Dynamic Footer Year
// ===========================
document.getElementById("year").textContent = String(new Date().getFullYear());
