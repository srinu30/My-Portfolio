/* ==============================
   Smooth Scroll for Anchor Links
================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});


/* ==============================
   Scroll Animations (Intersection Observer)
================================ */
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document
  .querySelectorAll('.timeline-item, .project-card, .education-card, .skill-category')
  .forEach(el => observer.observe(el));


/* ==============================
   Chatbot Logic (Single, Clean)
================================ */
document.addEventListener("DOMContentLoaded", () => {
  const chat = document.querySelector(".chatbot-container");
  const chatMessages = document.getElementById("chatMessages");
  const chatInput = document.getElementById("chatInput");

  // Toggle chatbot
  window.toggleChat = () => {
    chat.classList.toggle("active");
  };

  // Send message
  window.sendMessage = () => {
    const msg = chatInput.value.trim();
    if (!msg) return;

    addMessage(msg, "user-message");
    chatInput.value = "";

    setTimeout(() => {
      addMessage(botReply(msg), "bot-message");
    }, 600);
  };

  // Add message to UI
  function addMessage(text, className) {
    const div = document.createElement("div");
    div.className = className;
    div.innerText = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // Bot responses (AI-style logic)
  function botReply(msg) {
    msg = msg.toLowerCase();

    if (msg.includes("skills"))
      return "Srinivas is skilled in React.js, Node.js, MongoDB, Express, and full-stack development.";

    if (msg.includes("experience"))
      return "He completed a MERN Stack internship at Arah Infotech, working on HRMS and CMS systems.";

    if (msg.includes("projects"))
      return "Key projects include HRMS Application, Candidate Management System, and a Portfolio Website.";

    if (msg.includes("education"))
      return "Srinivas holds a B.Tech in Electronics and Communication Engineering from JNTUH University, graduated in 2023.";

    if (msg.includes("contact"))
      return "📧 batchusrinivas30@gmail.com\n🔗 LinkedIn: Srinivas Gupta";

    if (msg.includes("hi") || msg.includes("hello"))
      return "Hi 👋 I’m Srinivas’s AI Assistant. Ask me about skills, projects, or experience!";

    return "Ask me about skills, projects, experience, or contact 😊";
  }

  // Enter key support
  chatInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
  });
});

/* ==============================
   End of Script
================================ */