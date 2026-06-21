document.addEventListener('DOMContentLoaded',function(){
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('siteNav');
  toggle.addEventListener('click',()=>{
    nav.classList.toggle('show');
  });
  // contact form handler: open mail client with populated body (temporary)
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      const data = new FormData(form);
      const name = data.get('name');
      const email = data.get('email');
      const message = data.get('message');
      const subject = encodeURIComponent('Contact from Ironwood Brothers site');
      const body = encodeURIComponent(`Name: ${name}%0AEmail: ${email}%0A%0A${message}`);
      window.location.href = `mailto:hello@ironwoodbrothers.example?subject=${subject}&body=${body}`;
    });
  }

  // export palette to JS and populate hex labels in the palette section
  (function exposePalette(){
    const get = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
    const palette = {
      accent: get('--accent'),
      accent2: get('--accent-2'),
      primary: get('--primary'),
      text: get('--text'),
      muted: get('--muted'),
      bg: get('--bg'),
      card: get('--card'),
      success: get('--success'),
      warning: get('--warning'),
      danger: get('--danger'),
      palette1: get('--palette-1'),
      palette2: get('--palette-2'),
      palette3: get('--palette-3'),
      palette4: get('--palette-4'),
      palette5: get('--palette-5')
    };
    window.IronwoodPalette = palette;
    document.querySelectorAll('.hex[data-var]').forEach(el=>{
      const name = el.getAttribute('data-var');
      const val = get(name) || name;
      el.textContent = val;
    });
  })();
});
