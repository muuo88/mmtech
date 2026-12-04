const menuToggle = document.getElementById('menuToggle');
const sideMenu = document.getElementById('sideMenu');
const sideOverlay = document.getElementById('sideOverlay');
const sideClose = document.getElementById('sideClose');
const sideLinks = document.querySelectorAll('.side-nav a');

if (menuToggle) {
  function toggleMenu() {
    const isOpen = sideMenu.classList.contains('open');
    sideMenu.classList.toggle('open', !isOpen);
    sideOverlay.classList.toggle('active', !isOpen);
    menuToggle.classList.toggle('open', !isOpen);
    document.body.classList.toggle('menu-open', !isOpen);
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
  }

  menuToggle.addEventListener('click', toggleMenu);
  sideClose.addEventListener('click', toggleMenu);
  sideOverlay.addEventListener('click', toggleMenu);
  sideLinks.forEach((link) => {
    link.addEventListener('click', toggleMenu);
  });
}

const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}

function createChatbot() {
  const chatMarkup = `
    <div class="chatbot" aria-live="polite">
      <button class="chat-toggle" type="button" aria-label="Open chat assistant">
        <span>Ask MM</span>
      </button>

      <div class="chat-window" role="dialog" aria-label="MM Solutions assistant">
        <div class="chat-header">
          <div>
            <strong>MM Assistant</strong>
            <small>Online</small>
          </div>
          <button class="chat-close" type="button" aria-label="Close chat">×</button>
        </div>

        <div class="chat-body">
          <div class="message bot">
            Hi! I’m here to help with web design, graphics, IT support, custom software, and ETIMS-compliant billing.
            Ask me anything about our services.
          </div>
        </div>

        <form class="chat-form">
          <input type="text" class="chat-input" placeholder="Ask about our services..." aria-label="Message assistant" />
          <button type="submit" class="chat-send">Send</button>
        </form>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', chatMarkup);

  const chatbot = document.querySelector('.chatbot');
  const toggle = document.querySelector('.chat-toggle');
  const windowEl = document.querySelector('.chat-window');
  const closeBtn = document.querySelector('.chat-close');
  const chatForm = document.querySelector('.chat-form');
  const chatInput = document.querySelector('.chat-input');
  const chatBody = document.querySelector('.chat-body');

  const responses = [
    {
      keywords: ['hello', 'hi', 'hey', 'greeting'],
      answer: 'Hello! We provide web design, graphics design, IT support, custom software, and ETIMS-compliant billing solutions for businesses and organizations.'
    },
    {
      keywords: ['website', 'web design', 'landing page', 'site'],
      answer: 'Yes — we design professional business websites, landing pages, and digital experiences to help your brand look credible and attract more customers.'
    },
    {
      keywords: ['graphics', 'logo', 'branding', 'design'],
      answer: 'We offer graphics design services including logo design, branding, flyers, banners, social media creatives, and marketing visuals.'
    },
    {
      keywords: ['it support', 'it', 'technical support', 'computer support'],
      answer: 'Our IT support services include troubleshooting, maintenance, setup, system support, and ongoing technical assistance to keep your business running smoothly.'
    },
    {
      keywords: ['software', 'custom software', 'system', 'app'],
      answer: 'We build custom software solutions for schools, retail shops, hospitals, transport businesses, warehouses, and other organizations that need tailored digital systems.'
    },
    {
      keywords: ['billing', 'etims', 'etims billing', 'invoice', 'compliance'],
      answer: 'Yes — all our billing services are ETIMS compliant, helping businesses stay accurate, organized, and aligned with required billing standards.'
    },
    {
      keywords: ['school', 'schools', 'education'],
      answer: 'We design software and operational support for schools to improve administration, reporting, and day-to-day processes.'
    },
    {
      keywords: ['retail', 'shop', 'store', 'pos'],
      answer: 'For retail businesses, we provide billing support, business system automation, and digital tools to improve operations and customer service.'
    },
    {
      keywords: ['hospital', 'clinic', 'healthcare'],
      answer: 'We support healthcare organizations with reliable technology systems and customized digital solutions that improve operational efficiency.'
    },
    {
      keywords: ['transport', 'logistics', 'fleet', 'warehouse', 'warehousing'],
      answer: 'We build practical systems for transport, logistics, and warehouse operations to improve workflow, tracking, and daily productivity.'
    },
    {
      keywords: ['price', 'pricing', 'cost', 'quote'],
      answer: 'Pricing depends on the type of service, scope, and level of customization required. Please contact us with your project needs and we will provide a tailored quote.'
    },
    {
      keywords: ['contact', 'call', 'email', 'talk'],
      answer: 'You can contact us through the contact page or email us directly at hello@mmsolutions.com. We’re happy to discuss your project.'
    }
  ];

  function addMessage(text, sender) {
    const message = document.createElement('div');
    message.className = `message ${sender}`;
    message.textContent = text;
    chatBody.appendChild(message);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function findAnswer(message) {
    const clean = message.toLowerCase();

    for (const item of responses) {
      if (item.keywords.some((keyword) => clean.includes(keyword))) {
        return item.answer;
      }
    }

    return 'We can help with web design, graphics design, IT support, custom software, and ETIMS-compliant billing. Please contact us for a tailored solution.';
  }

  toggle.addEventListener('click', () => {
    chatbot.classList.toggle('open');
  });

  closeBtn.addEventListener('click', () => {
    chatbot.classList.remove('open');
  });

  chatForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const value = chatInput.value.trim();
    if (!value) return;

    addMessage(value, 'user');
    chatInput.value = '';

    window.setTimeout(() => {
      addMessage(findAnswer(value), 'bot');
    }, 400);
  });
}

createChatbot();

const leadForm = document.getElementById('leadForm');
const formStatus = document.getElementById('formStatus');

if (leadForm) {
  leadForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const formData = new FormData(leadForm);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const service = String(formData.get('service') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (!name || !email || !service || !message) {
      if (formStatus) {
        formStatus.textContent = 'Please complete all fields before sending your request.';
        formStatus.className = 'form-status error';
      }
      return;
    }

    const text = `Hello MM Solutions, I would like to enquire about your services.\n\nName: ${name}\nEmail: ${email}\nService/Product: ${service}\nMessage: ${message}`;
    const whatsappUrl = `https://wa.me/254704787385?text=${encodeURIComponent(text)}`;

    if (formStatus) {
      formStatus.textContent = 'Opening WhatsApp with your message...';
      formStatus.className = 'form-status success';
    }

    window.open(whatsappUrl, '_blank');
  });
}
