(function () { function addCallButtons() { var links = document.querySelectorAll('a[href^="https://wa.me/"]');

links.forEach(function (link) {
  if (!link.classList.contains('btn')) return;

  var direction = window.getComputedStyle(link).direction;
  var existing = direction === 'rtl' ? link.previousElementSibling : link.nextElementSibling;

  if (
    existing &&
    existing.hasAttribute('data-call-button') &&
    existing.getAttribute('href') === 'tel:+905558777409'
  ) {
    return;
  }

  var lang = (document.documentElement.lang || '').toLowerCase();
  var label = lang.indexOf('tr') === 0
    ? 'Bizi arayın'
    : lang.indexOf('ar') === 0
      ? 'اتصل بنا'
      : 'Call us';

  var callButton = document.createElement('a');
  callButton.href = 'tel:+905558777409';
  callButton.className = link.className + ' call-btn';
  callButton.textContent = label;
  callButton.setAttribute('data-call-button', '');

  if (direction === 'rtl') {
    link.parentNode.insertBefore(callButton, link);
  } else {
    link.parentNode.insertBefore(callButton, link.nextSibling);
  }
});


}

function start() { if (!document.body) return;

addCallButtons();

var observer = new MutationObserver(addCallButtons);
observer.observe(document.body, {
  childList: true,
  subtree: true
});


}

if (document.body) { start(); } else { document.addEventListener('DOMContentLoaded', start, { once: true }); } })();
