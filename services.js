document.addEventListener('DOMContentLoaded', function(){

  // ---------- Audience filter chips ----------
  var chips = document.querySelectorAll('.chip.filter');
  var services = document.querySelectorAll('.service[data-audience]');
  chips.forEach(function(btn){
    btn.addEventListener('click', function(){
      chips.forEach(function(b){ b.classList.remove('active'); });
      btn.classList.add('active');
      var f = btn.dataset.filter;
      services.forEach(function(svc){
        var tags = (svc.dataset.audience || '').split(',');
        svc.hidden = (f !== 'all' && tags.indexOf(f) === -1);
      });
    });
  });

  // ---------- Quote calculator ----------
  var rows = document.querySelectorAll('.quote-row');
  var totalEl = document.getElementById('quoteTotal');
  var cta = document.getElementById('quoteCta');

  function recalc(){
    var low = 0, high = 0, selected = [];
    rows.forEach(function(row){
      var check = row.querySelector('.qc-check');
      if(check && check.checked){
        var l = parseFloat(row.dataset.low) || 0;
        var h = parseFloat(row.dataset.high) || 0;
        var qty = 1;
        if(row.dataset.perunit === 'true'){
          var qtyInput = row.querySelector('.qc-qty');
          qty = qtyInput ? (parseFloat(qtyInput.value) || 1) : 1;
        }
        low += l * qty;
        high += h * qty;
        selected.push(row.dataset.label);
      }
    });

    if(totalEl){
      totalEl.textContent = selected.length
        ? ('£' + low.toLocaleString() + '–£' + high.toLocaleString())
        : '£0–£0';
    }
    if(cta){
      if(selected.length){
        var msg = 'Services of interest: ' + selected.join(', ') + '. Estimated range: £'
          + low.toLocaleString() + '–£' + high.toLocaleString() + '.';
        cta.href = 'booking.html?message=' + encodeURIComponent(msg);
      } else {
        cta.href = 'booking.html';
      }
    }
  }

  rows.forEach(function(row){
    var check = row.querySelector('.qc-check');
    var qty = row.querySelector('.qc-qty');
    if(check){ check.addEventListener('change', recalc); }
    if(qty){ qty.addEventListener('input', recalc); }
  });

  recalc();

  // ---------- Scroll-drawn service timeline ----------
  var list = document.querySelector('.service-list');
  if(list){
    var track = document.createElement('div');
    track.className = 'timeline-track';
    var fill = document.createElement('div');
    fill.className = 'timeline-fill';
    track.appendChild(fill);
    list.insertBefore(track, list.firstChild);

    var markers = Array.prototype.slice.call(list.querySelectorAll('.service-marker'));
    var reduceMotionTL = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function updateTimeline(){
      var rect = list.getBoundingClientRect();
      var vh = window.innerHeight;
      var totalHeight = rect.height;
      var start = vh * 0.85;
      var end = -totalHeight + vh * 0.15;
      var raw = (start - rect.top) / (start - end);
      var progress = Math.max(0, Math.min(1, raw));
      var filledPx = progress * totalHeight;
      fill.style.height = filledPx + 'px';
      markers.forEach(function(m){
        var mRect = m.getBoundingClientRect();
        var mTop = (mRect.top - rect.top) + (mRect.height / 2);
        if(mTop <= filledPx){ m.classList.add('is-filled'); }
        else { m.classList.remove('is-filled'); }
      });
    }

    if(reduceMotionTL){
      fill.style.height = '100%';
      markers.forEach(function(m){ m.classList.add('is-filled'); });
    } else {
      var ticking = false;
      window.addEventListener('scroll', function(){
        if(!ticking){
          requestAnimationFrame(function(){ updateTimeline(); ticking = false; });
          ticking = true;
        }
      }, {passive:true});
      window.addEventListener('resize', updateTimeline);
      updateTimeline();
    }
  }

});
