/* ADVENTURE Tourism Website - Main JavaScript File */
/* This file handles interactive functionality and user experience enhancements */

/* MOBILE NAVIGATION ACTIVE STATES */
/* TODO: Consider using modern JavaScript (const/let) instead of var */
/* TODO: Replace jQuery with vanilla JavaScript for better performance */
if (window.screen.width <= 1130) {
    // Remove active border from all navigation items
    function removeall() {
        $(".cir_border").css("border", "none");
    }
    
    // Navigation click handlers - could be refactored into a single function
    // TODO: Refactor repetitive code into a reusable function
    $("#sec").on("click", function () {
        removeall();
        $("#sec").css("border", "2px solid whitesmoke");
        $("#sec").css("border-radius", "20px");
    });
    $("#pri").on("click", function () {
        removeall();
        $("#pri").css("border", "2px solid whitesmoke");
        $("#pri").css("border-radius", "20px");
    });
    $("#tri").on("click", function () {
        removeall();
        $("#tri").css("border", "2px solid whitesmoke");
        $("#tri").css("border-radius", "20px");
    });
    $("#quad").on("click", function () {
        removeall();
        $("#quad").css("border", "2px solid whitesmoke");
        $("#quad").css("border-radius", "20px");
    });
    $("#quint").on("click", function () {
        removeall();
        $("#quint").css("border", "2px solid whitesmoke");
        $("#quint").css("border-radius", "20px");
    });
    $("#hex").on("click", function () {
        removeall();
        $("#hex").css("border", "2px solid whitesmoke");
        $("#hex").css("border-radius", "20px");
    });
    $("#hept").on("click", function () {
        removeall();
        $("#hept").css("border", "2px solid whitesmoke");
        $("#hept").css("border-radius", "20px");
    });
}

// Safe global fallback so onclick calls don't fail on larger screens
if (typeof window.removeall !== "function") {
    window.removeall = function () {
        try {
            var items = document.querySelectorAll('.cir_border');
            items.forEach(function (el) { el.style.border = 'none'; });
        } catch (e) {}
    };
}

/* ABOUT SECTION INTERACTIONS */
// Trigger logo animation when hovering over about section
$("#about").on("mouseover", function () {
    introAboutLogoTransition();
});

// TODO: This seems unused - consider removing
$("input").on("change", function () {
    $("body").toggleClass("blue");
});

/* DARK/LIGHT MODE TOGGLE */
// Modern theme switching with localStorage persistence
const checkbox = document.getElementById("checkbox");

// About section logo animation
// TODO: Use CSS transitions instead of jQuery for better performance
function introAboutLogoTransition() {
    $("#about-quad").css("top", "70%");
    $("#about-quad").css("opacity", "1");
}

// Check and apply saved dark mode preference on page load
function checkDarkMode() {
    if (
        localStorage.getItem("tourism_website_darkmode") !== null &&
        localStorage.getItem("tourism_website_darkmode") === "true"
    ) {
        document.body.classList.add("dark");
        checkbox.checked = true;
    }
}
checkDarkMode();

checkbox.addEventListener("change", () => {
    document.body.classList.toggle("dark");
    document.body.classList.contains("dark")
        ? localStorage.setItem("tourism_website_darkmode", true)
        : localStorage.setItem("tourism_website_darkmode", false);
});

/* SCROLL TO TOP FUNCTIONALITY */
// Show/hide scroll button based on scroll position
// TODO: Add smooth scrolling animation
// TODO: Use modern scrollTo API with smooth behavior

let mybutton = document.getElementById("upbtn");

// Listen for scroll events
window.onscroll = function () {
    scrollFunction();
};

// Show button when user scrolls down 20px from top
function scrollFunction() {
    if (
        document.body.scrollTop > 20 ||
        document.documentElement.scrollTop > 20
    ) {
        mybutton.style.display = "block";
    } else {
        mybutton.style.display = "none";
    }
}

// Scroll to top when button is clicked
function topFunction() {
    // TODO: Replace with smooth scrolling
    // window.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
}

/* NAVIGATION ACTIVE STATE UPDATES */
// Update active navigation item based on scroll position
// TODO: Optimize performance with throttling/debouncing
// TODO: Use Intersection Observer API for better performance
// TODO: Refactor magic numbers into constants
function updateNav() {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-links li a");

    sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();

        // Different thresholds for different screen sizes
        // TODO: Use CSS custom properties or constants for these values
        if (window.screen.width <= 425) {
            if (rect.top <= 1300) {
                navLinks.forEach((navLink) => {
                    navLink.classList.remove("active");
                });
                navLinks[index].classList.add("active");
            }
        } else if (425 <= window.screen.width <= 768) {
            if (rect.top <= 1250) {
                navLinks.forEach((navLink) => {
                    navLink.classList.remove("active");
                });
                navLinks[index].classList.add("active");
            }
        } else {
            if (rect.top <= 1000) {
                navLinks.forEach((navLink) => {
                    navLink.classList.remove("active");
                });
                navLinks[index].classList.add("active");
            }
        }
    });
}

// Listen for scroll events to update navigation
// TODO: Add throttling to improve performance
window.addEventListener("scroll", updateNav);

/* Navbar scrolled state and smooth scroll-to-top */
(function initNavEnhancements(){
  var nav = document.querySelector('.navbar');
  var up = document.getElementById('upbtn');
  if (!nav) return;
  function onScroll(){
    if (window.scrollY > 24) nav.classList.add('navbar-scrolled'); else nav.classList.remove('navbar-scrolled');
  }
  window.addEventListener('scroll', onScroll);
  onScroll();
  if (up) {
    up.addEventListener('click', function(){ window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }
})();

/* =====================
   EVENTS DETAILS MODAL
   ===================== */
(function initEventModal() {
    var modalRoot = document.getElementById('event-modal-root');
    if (!modalRoot) return;

    function buildModal(data) {
        var html = '' +
        '<div class="event-modal-backdrop" data-close="1"></div>' +
        '<div class="event-modal-card" role="dialog" aria-modal="true" aria-label="Event details">' +
          '<button class="event-modal-close" data-close="1" aria-label="Close">×</button>' +
          '<div class="event-modal-media">' +
            '<img src="' + data.img + '" alt="' + (data.title || 'event image') + '" />' +
          '</div>' +
          '<div class="event-modal-content">' +
            '<h2 class="event-modal-title">' + data.title + '</h2>' +
            '<p class="event-modal-desc">' + data.desc + '</p>' +
            '<div class="event-modal-meta">' +
              '<span class="event-badge">' + (data.date || 'Flexible Dates') + '</span>' +
              '<span class="event-badge">' + (data.location || 'Multiple Locations') + '</span>' +
              '<span class="event-badge">' + (data.duration || '3-7 days') + '</span>' +
              '<span class="event-badge">' + (data.difficulty || 'Moderate') + '</span>' +
            '</div>' +
            '<div class="event-modal-actions">' +
              '<a class="ctn" href="#contact">Book now</a>' +
              '<a class="btn-outline" href="#tours">View tours</a>' +
            '</div>' +
          '</div>' +
        '</div>';
        modalRoot.innerHTML = html;
    }

    function openModal(data) {
        buildModal(data);
        modalRoot.classList.add('active');
        modalRoot.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modalRoot.classList.remove('active');
        modalRoot.setAttribute('aria-hidden', 'true');
        modalRoot.innerHTML = '';
        document.body.style.overflow = '';
    }

    modalRoot.addEventListener('click', function(e){
        if (e.target && e.target.getAttribute('data-close')) closeModal();
    });
    window.addEventListener('keydown', function(e){ if (e.key === 'Escape') closeModal(); });

    function extractEventData(articleEl) {
        var imgEl = articleEl.querySelector('img');
        var titleEl = articleEl.querySelector('h4');
        var descEl = articleEl.querySelector('p');
        return {
            img: imgEl ? imgEl.getAttribute('src') : './img/img1.jfif',
            title: titleEl ? titleEl.textContent : 'Event',
            desc: descEl ? descEl.textContent : 'Explore this amazing destination with guided tours and unforgettable experiences.',
            date: 'Next season',
            location: 'Global',
            duration: '5 days',
            difficulty: 'Moderate'
        };
    }

    // Attach to existing All Details buttons without changing HTML structure
    document.querySelectorAll('.events .row article').forEach(function(card){
        var btn = card.querySelector('.ctn');
        if (!btn) return;
        btn.addEventListener('click', function(e){
            e.preventDefault();
            openModal(extractEventData(card));
        });
    });
})();

/* =====================
   FLOATING CHATBOT WIDGET
   ===================== */
(function initChatbot(){
    var root = document.getElementById('chatbot-root');
    if (!root) return;

    root.innerHTML = '' +
      '<button class="chatbot-toggle" aria-label="Open chat" title="Chat">💬</button>' +
      '<div class="chatbot-panel" role="dialog" aria-label="Assistant chat">' +
        '<div class="chatbot-header">' +
          '<strong>Travel Assistant</strong>' +
          '<button class="btn-outline" data-close="1">Close</button>' +
        '</div>' +
        '<div class="chatbot-messages" id="chatbot-messages"></div>' +
        '<div class="chatbot-input">' +
          '<input id="chatbot-input" type="text" placeholder="Ask about tours, visas, packing..." />' +
          '<button id="chatbot-send">Send</button>' +
        '</div>' +
      '</div>';

    var toggle = root.querySelector('.chatbot-toggle');
    var panel = root.querySelector('.chatbot-panel');
    var messages = root.querySelector('#chatbot-messages');
    var input = root.querySelector('#chatbot-input');
    var send = root.querySelector('#chatbot-send');
    var closeBtn = root.querySelector('[data-close]');

    function addMsg(text, who) {
      var div = document.createElement('div');
      div.className = 'chat-msg ' + (who || 'bot');
      div.textContent = text;
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
    }

    function reply(userText){
      // Placeholder: local heuristic; replace with API call if provided
      var text = userText.toLowerCase();
      if (text.includes('visa')) return 'Visa requirements vary by nationality and destination. Check official consulate sites or ask me with your destination + passport.';
      if (text.includes('pack') || text.includes('packing')) return 'Essentials: weather-appropriate layers, sturdy shoes, power adapter, and travel insurance documents.';
      if (text.includes('price') || text.includes('cost')) return 'Prices depend on season and availability. Tap “Book now” in an event to start a quote.';
      if (text.includes('tour')) return 'Browse “Upcoming Tours & Destination” below; I can suggest itineraries if you share dates/interests!';
      return 'Got it! I’ll pass this to our team. For bookings, use the contact form — we reply within 24 hours.';
    }

    function sendMsg(){
      var v = (input.value || '').trim();
      if (!v) return;
      addMsg(v, 'user');
      input.value = '';
      // Simulate async
      setTimeout(function(){ addMsg(reply(v), 'bot'); }, 400);
    }

    toggle.addEventListener('click', function(){ panel.classList.toggle('active'); });
    closeBtn.addEventListener('click', function(){ panel.classList.remove('active'); });
    send.addEventListener('click', sendMsg);
    input.addEventListener('keydown', function(e){ if (e.key === 'Enter') sendMsg(); });
})();

/* =====================
   SECTION REVEAL ANIMATIONS
   ===================== */
(function initReveal(){
    var observer;
    try {
        observer = new IntersectionObserver(function(entries){
            entries.forEach(function(entry){
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
    } catch(e) { return; }

    document.querySelectorAll('section, header, .concard, .image-gallery img').forEach(function(el){
        el.classList.add('will-reveal');
        observer.observe(el);
    });
})();

/* =====================
   ANNOUNCEMENT BAR
   ===================== */
(function initAnnouncement(){
  var root = document.getElementById('announcement-root');
  if (!root) return;
  var now = new Date();
  var msg = 'New tours dropping soon — pre-book to save 15%';
  root.innerHTML = '<div class="announcement"><span class="badge">Update</span><span>'+ msg +'</span></div>';
})();

/* =====================
   NEWSLETTER PANEL
   ===================== */
(function initNewsletter(){
  var root = document.getElementById('newsletter-root');
  var toastRoot = document.getElementById('toast-root');
  if (!root || !toastRoot) return;
  if (localStorage.getItem('newsletter_subscribed') === 'true') return;

  root.innerHTML = ''+
    '<div class="newsletter-panel" role="dialog" aria-label="Newsletter signup">' +
      '<div class="newsletter-header"><strong>Get travel tips</strong><button class="btn-outline" data-close="1">Close</button></div>'+
      '<div class="newsletter-body">'+
        '<div>Subscribe for itineraries, deals, and packing lists.</div>'+
        '<div class="newsletter-input">'+
          '<input id="nl-email" type="email" placeholder="Your email" />'+
          '<button id="nl-submit">Subscribe</button>'+
        '</div>'+
      '</div>'+
    '</div>';

  var closeBtn = root.querySelector('[data-close]');
  var emailEl = root.querySelector('#nl-email');
  var submitBtn = root.querySelector('#nl-submit');

  function toast(t){
    var div = document.createElement('div');
    div.className = 'toast';
    div.textContent = t;
    toastRoot.appendChild(div);
    setTimeout(function(){ div.remove(); }, 2800);
  }
  function validEmail(v){ return /.+@.+\..+/.test(v); }

  closeBtn.addEventListener('click', function(){ root.innerHTML = ''; });
  submitBtn.addEventListener('click', function(){
    var v = (emailEl.value || '').trim();
    if (!validEmail(v)) { toast('Please enter a valid email.'); return; }
    localStorage.setItem('newsletter_subscribed', 'true');
    toast('Thanks for subscribing! Check your inbox.');
    setTimeout(function(){ root.innerHTML = ''; }, 400);
  });
})();

/* =====================
   WEATHER WIDGET (Open-Meteo)
   ===================== */
(function initWeather(){
  var root = document.getElementById('weather-root');
  if (!root) return;

  function render(city, temp, desc){
    root.innerHTML = ''+
      '<div class="weather-card" role="region" aria-label="Weather">'+
        '<div class="weather-header"><strong>Weather</strong><span class="weather-city">'+ city +'</span></div>'+
        '<div class="weather-body">'+
          '<div class="weather-temp">'+ Math.round(temp) +'°C</div>'+
          '<div class="weather-desc">'+ desc +'</div>'+
          '<div class="event-badge">Feels great</div>'+
          '<div class="event-badge">Outdoor friendly</div>'+
        '</div>'+
      '</div>';
  }

  function weatherDesc(code){
    var map = { 0:'Clear', 1:'Mainly clear', 2:'Partly cloudy', 3:'Overcast', 45:'Fog', 48:'Depositing rime fog', 51:'Drizzle', 61:'Rain', 71:'Snow', 80:'Rain showers' };
    return map[code] || 'Fair';
  }

  function fetchByCoords(lat, lon){
    var url = 'https://api.open-meteo.com/v1/forecast?latitude='+lat+'&longitude='+lon+'&current_weather=true';
    fetch(url).then(function(r){ return r.json(); }).then(function(d){
      var cw = d && d.current_weather;
      if (!cw) throw new Error('no weather');
      render('Your location', cw.temperature, weatherDesc(cw.weathercode));
    }).catch(function(){ render('Unknown', 24, 'Fair'); });
  }

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(function(pos){
      fetchByCoords(pos.coords.latitude, pos.coords.longitude);
    }, function(){ render('Default', 26, 'Clear'); });
  } else {
    render('Default', 26, 'Clear');
  }
})();

/* =====================
   ROTATE QUOTES IN EXPLORE
   ===================== */
(function rotateQuotes(){
  var quote = document.getElementById('quote');
  if (!quote) return;
  var quotes = [
    'Explore the colourful World',
    'Collect moments, not things',
    'Adventure begins where plans end',
    'The world is yours to explore'
  ];
  var i = 0;
  setInterval(function(){
    i = (i + 1) % quotes.length;
    quote.textContent = quotes[i];
  }, 4500);
})();
