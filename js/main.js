(function(){
  var btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
  if(btn&&nav){
    btn.addEventListener('click',function(){
      var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false');
    });
    nav.addEventListener('click',function(e){
      if(e.target.closest('a') && !e.target.closest('.drop-btn')){
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded','false');
        document.querySelectorAll('.nav-item.open').forEach(function(item){
          item.classList.remove('open');
          var d=item.querySelector('.drop-btn');if(d)d.setAttribute('aria-expanded','false');
        });
      }
    });
  }

  // Services dropdown toggle (needed on touch / mobile)
  document.querySelectorAll('.nav-item.has-drop').forEach(function(item){
    var dropBtn=item.querySelector('.drop-btn');
    if(!dropBtn)return;
    dropBtn.addEventListener('click',function(e){
      e.preventDefault();
      e.stopPropagation();
      var open=item.classList.toggle('open');
      dropBtn.setAttribute('aria-expanded',open?'true':'false');
      document.querySelectorAll('.nav-item.has-drop').forEach(function(other){
        if(other!==item){
          other.classList.remove('open');
          var od=other.querySelector('.drop-btn');if(od)od.setAttribute('aria-expanded','false');
        }
      });
    });
  });
  document.addEventListener('click',function(e){
    if(!e.target.closest('.nav-item.has-drop')){
      document.querySelectorAll('.nav-item.has-drop.open').forEach(function(item){
        item.classList.remove('open');
        var d=item.querySelector('.drop-btn');if(d)d.setAttribute('aria-expanded','false');
      });
    }
  });

  // Sticky header shrink + scroll-to-top
  var chrome=document.querySelector('.site-chrome');
  var scrollBtn=document.createElement('button');
  scrollBtn.type='button';
  scrollBtn.className='scroll-top';
  scrollBtn.setAttribute('aria-label','Scroll to top');
  scrollBtn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  scrollBtn.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
  document.body.appendChild(scrollBtn);

  // Hysteresis avoids sticky-header shake when height/scale toggles near the threshold
  var scrolled=false;

  // Lock chrome height while at top so hero overlay padding doesn't jump when header shrinks
  function setChromeH(){
    if(!chrome||scrolled)return;
    document.documentElement.style.setProperty('--chrome-h',chrome.offsetHeight+'px');
  }
  function onScroll(){
    var y=window.scrollY||0;
    if(!scrolled && y>60)scrolled=true;
    else if(scrolled && y<20)scrolled=false;
    if(chrome)chrome.classList.toggle('is-scrolled',scrolled);
    if(!scrolled)setChromeH();
    scrollBtn.classList.toggle('show',y>400);
  }
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',function(){if(!scrolled)setChromeH();},{passive:true});
  setChromeH();
  onScroll();

  // Open/closed status (Mon-Fri 8:00-17:00, Central Time)
  try{
    var parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
    var d={};parts.forEach(function(p){d[p.type]=p.value});
    var mins=(parseInt(d.hour,10)%24)*60+parseInt(d.minute,10);
    var wk=['Mon','Tue','Wed','Thu','Fri'].indexOf(d.weekday)>-1;
    var open=wk&&mins>=480&&mins<1020;
    document.querySelectorAll('.status').forEach(function(s){
      s.classList.toggle('open',open);
      var t=s.querySelector('.txt');if(t)t.textContent=open?'Open Now - Closes 5:00 PM':'Closed Now - Open Mon-Fri 8 AM-5 PM';
    });
    var map={Mon:'mon',Tue:'tue',Wed:'wed',Thu:'thu',Fri:'fri',Sat:'sat',Sun:'sun'};
    var row=document.querySelector('[data-day="'+map[d.weekday]+'"]');if(row)row.classList.add('today');
  }catch(e){}

  // Add phone icon to tel links that don't already show one
  var phoneSvg='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>';
  document.querySelectorAll('a[href^="tel:"]').forEach(function(a){
    if(a.querySelector('svg'))return;
    if(a.closest('.foot-contact,.info-list,.topbar,.callbar'))return;
    a.insertAdjacentHTML('afterbegin',phoneSvg);
    a.classList.add('tel-ic');
  });

  // About page stats: count up when section scrolls into view
  var statNums=document.querySelectorAll('.stat b[data-count]');
  if(statNums.length){
    var statsSection=statNums[0].closest('section')||statNums[0].parentElement;
    var statsDone=false;
    function runStats(){
      if(statsDone)return;
      statsDone=true;
      statNums.forEach(function(el){
        var target=parseInt(el.getAttribute('data-count'),10)||0;
        var suffix=el.getAttribute('data-suffix')||'';
        var duration=target===0?400:1400;
        var start=null;
        function frame(now){
          if(start===null)start=now;
          var t=Math.min(1,(now-start)/duration);
          var eased=1-Math.pow(1-t,3);
          el.textContent=Math.round(target*eased)+suffix;
          if(t<1)requestAnimationFrame(frame);
          else el.textContent=target+suffix;
        }
        requestAnimationFrame(frame);
      });
    }
    if('IntersectionObserver' in window){
      var statsIo=new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if(entry.isIntersecting){
            runStats();
            statsIo.disconnect();
          }
        });
      },{threshold:0.4,rootMargin:'0px 0px -10% 0px'});
      statsIo.observe(statsSection);
    }else{
      runStats();
    }
  }

  // Contact form validation + submit to Supabase endpoint
  var form=document.getElementById('contact-form');
  if(form){
    var err=document.getElementById('form-error');
    var submitBtn=form.querySelector('button[type="submit"]');
    var required=['name','phone','email','vehicle','service'];
    var fieldLabels={name:'Name',phone:'Phone number',email:'Email',vehicle:'Vehicle',service:'Service needed'};
    var emailRe=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var endpoint=form.getAttribute('action')||'https://ywwxvriolxwuqcwjaluh.supabase.co/functions/v1/form-submit/197a134e-fc08-43c9-9c85-9da89f3c4190';
    var submitting=false;
    function formatMissingMessage(missingNames){
      var labels=missingNames.map(function(n){return fieldLabels[n]||n});
      if(labels.length===1)return 'Please fill: '+labels[0]+'.';
      return 'Please fill: '+labels.slice(0,-1).join(', ')+' and '+labels[labels.length-1]+'.';
    }
    function getValidationState(){
      var missing=[];
      var invalidEmail=false;
      required.forEach(function(name){
        var input=form.elements[name];
        if(!input)return;
        var val=(input.value||'').toString().trim();
        if(!val)missing.push(name);
        else if(name==='email' && !emailRe.test(val))invalidEmail=true;
      });
      return {missing:missing,invalidEmail:invalidEmail};
    }
    function clearErrors(){
      form.querySelectorAll('.field.is-invalid').forEach(function(el){el.classList.remove('is-invalid')});
      if(err)err.classList.remove('show');
    }
    function setSubmitting(state){
      submitting=state;
      if(!submitBtn)return;
      var defaultLabel=submitBtn.getAttribute('data-default-label')||'Send Request';
      submitBtn.disabled=state;
      submitBtn.setAttribute('aria-busy',state?'true':'false');
      submitBtn.textContent=state?'Sending…':defaultLabel;
    }
    function showError(message){
      if(!err)return;
      err.textContent=message;
      err.classList.add('show');
    }
    required.forEach(function(name){
      var input=form.elements[name];
      if(!input)return;
      var onInput=function(){
        var field=input.closest('.field');
        var val=(input.value||'').toString().trim();
        var isValid=name==='email'?(val && emailRe.test(val)):Boolean(val);
        if(field && isValid)field.classList.remove('is-invalid');
        if(err && err.classList.contains('show')){
          var state=getValidationState();
          if(state.missing.length)showError(formatMissingMessage(state.missing));
          else if(state.invalidEmail)showError('Please enter a valid email address.');
          else err.classList.remove('show');
        }
      };
      input.addEventListener('input',onInput);
      input.addEventListener('change',onInput);
    });
    form.addEventListener('submit',function(e){
      e.preventDefault();
      if(submitting)return;
      clearErrors();
      var invalid=[];
      var missing=[];
      required.forEach(function(name){
        var input=form.elements[name];
        if(!input)return;
        var val=(input.value||'').toString().trim();
        if(!val){
          var field=input.closest('.field');
          if(field)field.classList.add('is-invalid');
          invalid.push(input);
          missing.push(name);
        }else if(name==='email' && !emailRe.test(val)){
          var field=input.closest('.field');
          if(field)field.classList.add('is-invalid');
          invalid.push(input);
        }
      });
      if(invalid.length){
        showError(missing.length
          ?formatMissingMessage(missing)
          :'Please enter a valid email address.');
        invalid[0].focus();
        return;
      }
      var formData=new FormData(form);
      ['name','phone','email','vehicle','service','message'].forEach(function(key){
        var raw=formData.get(key);
        var value=typeof raw==='string'?raw.trim():'';
        if(value)formData.set(key,value);
        else formData.delete(key);
      });
      formData.set('form_submitted_from',window.location.href);
      formData.set('source','contact-page');
      setSubmitting(true);
      fetch(endpoint,{
        method:'POST',
        headers:{Accept:'application/json'},
        body:formData
      }).then(function(res){
        return res.json().catch(function(){return null}).then(function(data){
          if(!res.ok||(data&&(data.success===false||data.success==='false'))){
            throw new Error((data&&(data.error||data.message))||'Submission failed');
          }
          window.location.href=(data&&(data.redirect_url||data.redirect))||'/thank-you';
        });
      }).catch(function(){
        setSubmitting(false);
        showError('Something went wrong sending your request. Please try again or call 608-787-5400.');
      });
    });
  }
})();
