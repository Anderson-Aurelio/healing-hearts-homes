document.addEventListener('DOMContentLoaded', function(){
  // Pre-fill booking form from ?service= and ?message= query params (used by
  // the per-service "Book this service" links and the quote calculator)
  var select = document.getElementById('bf-service');
  var messageBox = document.getElementById('bf-message');
  var params = new URLSearchParams(window.location.search);

  if(select){
    var svc = params.get('service');
    if(svc){
      for(var i=0;i<select.options.length;i++){
        if(select.options[i].text === svc){
          select.selectedIndex = i;
          break;
        }
      }
    }
  }
  if(messageBox){
    var msg = params.get('message');
    if(msg){ messageBox.value = msg; }
  }

  var form = document.getElementById('bookForm');
  if(form){
    var statusBox = document.getElementById('formStatus');
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var submitBtn = form.querySelector('.book-submit');
      var originalLabel = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
      if(statusBox){ statusBox.className = 'form-status'; statusBox.textContent = ''; }

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      }).then(function(response){
        if(response.ok){
          form.reset();
          if(statusBox){
            statusBox.className = 'form-status success';
            statusBox.textContent = "Thanks — your enquiry has been sent. We'll get back to you within two working days.";
          }
        } else {
          response.json().then(function(data){
            var errMsg = (data && data.errors && data.errors.length)
              ? data.errors.map(function(er){ return er.message; }).join(', ')
              : "Something went wrong sending that. Please try again, or email us directly.";
            if(statusBox){
              statusBox.className = 'form-status error';
              statusBox.textContent = errMsg;
            }
          }).catch(function(){
            if(statusBox){
              statusBox.className = 'form-status error';
              statusBox.textContent = "Something went wrong sending that. Please try again, or email us directly.";
            }
          });
        }
      }).catch(function(){
        if(statusBox){
          statusBox.className = 'form-status error';
          statusBox.textContent = "Couldn't reach the server. Please check your connection, or email us directly at healheartshomes@gmail.com.";
        }
      }).finally(function(){
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      });
    });
  }
});

// ---------- Sticky mobile "Book a consultation" bar ----------
(function(){
  if(/booking\.html$/.test(window.location.pathname)) return; // already there
  document.addEventListener('DOMContentLoaded', function(){
    var bar = document.createElement('div');
    bar.className = 'sticky-cta';
    bar.innerHTML = '<a href="booking.html" class="btn-primary">Book a consultation</a>';
    document.body.appendChild(bar);
    var shown = false;
    function onScroll(){
      if(window.scrollY > 420){
        if(!shown){ bar.classList.add('show'); shown = true; }
      } else if(shown){
        bar.classList.remove('show'); shown = false;
      }
    }
    window.addEventListener('scroll', onScroll, {passive:true});
  });
})();

// ---------- WhatsApp floating chat button ----------
(function(){
  // TODO: replace with your real WhatsApp number — digits only, country code, no + or leading 0
  // e.g. UK mobile 07123 456789 becomes '447123456789'
  var WHATSAPP_NUMBER = '447840284853';
  var PREFILLED_MESSAGE = "Hi, I'd like to ask about your wellbeing services.";

  document.addEventListener('DOMContentLoaded', function(){
    var link = document.createElement('a');
    link.className = 'whatsapp-float';
    link.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(PREFILLED_MESSAGE);
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('aria-label', 'Chat with us on WhatsApp');
    link.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>';
    document.body.appendChild(link);
  });
})();

// ---------- Social links (Instagram / Facebook / LinkedIn) ----------
(function(){
  // TODO: replace '#' with your real page URLs
  var SOCIAL_LINKS = {
    instagram: 'https://www.instagram.com/healing_heartsandhomes/',
    facebook: 'https://www.facebook.com/profile.php?id=61591801507125',
    linkedin: 'https://www.linkedin.com/company/healing-hearts-homes-cic/'
  };

  document.addEventListener('DOMContentLoaded', function(){
    var mark = document.querySelector('footer .brand-mark');
    if(!mark) return;
    var row = document.createElement('div');
    row.className = 'social-row';
    row.innerHTML =
      '<a href="' + SOCIAL_LINKS.instagram + '" class="social-icon" aria-label="Instagram" target="_blank" rel="noopener">' +
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none"></circle></svg>' +
      '</a>' +
      '<a href="' + SOCIAL_LINKS.facebook + '" class="social-icon" aria-label="Facebook" target="_blank" rel="noopener">' +
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M13.5 21v-7.5h2.5l.4-3H13.5V8.5c0-.9.25-1.5 1.5-1.5h1.6V4.3C16.3 4.2 15.3 4 14.2 4c-2.4 0-4.2 1.4-4.2 4.1V10.5H7.5v3H10V21h3.5z"></path></svg>' +
      '</a>' +
      '<a href="' + SOCIAL_LINKS.linkedin + '" class="social-icon" aria-label="LinkedIn" target="_blank" rel="noopener">' +
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M4.98 3.5C4.98 4.6 4.1 5.5 3 5.5S1 4.6 1 3.5 1.9 1.5 3 1.5s1.98.9 1.98 2zM1.5 8.5h3V21h-3V8.5zM8.5 8.5h2.9v1.7h.04c.4-.75 1.4-1.7 2.9-1.7 3.1 0 3.7 2 3.7 4.7V21h-3v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21h-3V8.5z"></path></svg>' +
      '</a>';
    mark.insertAdjacentElement('afterend', row);
  });
})();

// ---------- Scroll reveal ----------
(function(){
  document.addEventListener('DOMContentLoaded', function(){
    var els = document.querySelectorAll('section:not(.hero):not(.page-header)');
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!('IntersectionObserver' in window) || reduceMotion){
      els.forEach(function(el){ el.classList.add('reveal','is-visible'); });
      return;
    }
    els.forEach(function(el){ el.classList.add('reveal'); });
    var obs = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, {threshold:0.12});
    els.forEach(function(el){ obs.observe(el); });
  });
})();

// ---------- Button ripple click effect ----------
(function(){
  document.addEventListener('click', function(e){
    var btn = e.target.closest('.btn-primary, .btn-ghost, .nav-cta, .book-submit, .service-book-btn, .chip.filter');
    if(!btn) return;
    var rect = btn.getBoundingClientRect();
    var size = Math.max(rect.width, rect.height) * 1.6;
    var circle = document.createElement('span');
    circle.className = 'btn-ripple';
    circle.style.width = circle.style.height = size + 'px';
    circle.style.left = (e.clientX - rect.left - size / 2) + 'px';
    circle.style.top = (e.clientY - rect.top - size / 2) + 'px';
    btn.appendChild(circle);
    circle.addEventListener('animationend', function(){ circle.remove(); });
  });
})();

// ---------- Hero canvas: floating light particles + click ripple ----------
(function(){
  document.addEventListener('DOMContentLoaded', function(){
    var canvas = document.getElementById('heroCanvas');
    if(!canvas) return;
    var hero = canvas.closest('.hero');
    var ctx = canvas.getContext('2d');
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resize(){
      var rect = hero.getBoundingClientRect();
      W = rect.width; H = rect.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    var goldColors = ['242,170,6', '253,226,138', '255,255,255'];
    var particles = [];
    var count = Math.round((W * H) / 22000);
    count = Math.max(18, Math.min(count, 46));
    for(var i = 0; i < count; i++){
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 1 + Math.random() * 2.2,
        speed: 0.12 + Math.random() * 0.28,
        drift: (Math.random() - 0.5) * 0.15,
        alpha: 0.15 + Math.random() * 0.35,
        color: goldColors[Math.floor(Math.random() * goldColors.length)]
      });
    }

    var ripples = [];
    canvas.addEventListener('click', function(e){
      var rect = canvas.getBoundingClientRect();
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        r: 4,
        alpha: 0.85
      });
    });

    function drawStatic(){
      ctx.clearRect(0, 0, W, H);
      particles.forEach(function(p){
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + p.color + ',' + p.alpha + ')';
        ctx.fill();
      });
    }

    if(reduceMotion){
      drawStatic();
      return;
    }

    function tick(){
      ctx.clearRect(0, 0, W, H);

      particles.forEach(function(p){
        p.y -= p.speed;
        p.x += p.drift;
        if(p.y < -4){ p.y = H + 4; p.x = Math.random() * W; }
        if(p.x < -4) p.x = W + 4;
        if(p.x > W + 4) p.x = -4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + p.color + ',' + p.alpha + ')';
        ctx.fill();
      });

      for(var i = ripples.length - 1; i >= 0; i--){
        var r = ripples[i];
        r.r += 3.2;
        r.alpha -= 0.014;
        if(r.alpha <= 0){ ripples.splice(i, 1); continue; }
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(242,170,6,' + r.alpha + ')';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
})();

// ---------- Mobile hamburger menu ----------
(function(){
  document.addEventListener('DOMContentLoaded', function(){
    var btn = document.getElementById('menuBtn');
    var menu = document.getElementById('mobileMenu');
    if(!btn || !menu) return;

    function closeMenu(){
      menu.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }
    function openMenu(){
      menu.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }

    btn.addEventListener('click', function(){
      if(menu.classList.contains('open')){ closeMenu(); } else { openMenu(); }
    });

    menu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', function(e){
      if(!menu.classList.contains('open')) return;
      if(menu.contains(e.target) || btn.contains(e.target)) return;
      closeMenu();
    });

    window.addEventListener('resize', function(){
      if(window.innerWidth > 860) closeMenu();
    });
  });
})();

// ---------- Sub-nav scroll-spy (Community Programmes page) ----------
(function(){
  document.addEventListener('DOMContentLoaded', function(){
    var links = document.querySelectorAll('.subnav-inner a');
    if(!links.length) return;

    var sections = Array.prototype.map.call(links, function(a){
      return document.querySelector(a.getAttribute('href'));
    }).filter(Boolean);

    function setActive(id){
      links.forEach(function(a){
        a.classList.toggle('active', a.getAttribute('href') === '#' + id);
      });
    }

    if('IntersectionObserver' in window){
      var obs = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if(entry.isIntersecting){ setActive(entry.target.id); }
        });
      }, {rootMargin: '-35% 0px -55% 0px', threshold: 0});
      sections.forEach(function(sec){ obs.observe(sec); });
    }
  });
})();
