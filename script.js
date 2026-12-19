// 1. Elemente aus dem HTML greifen
  const burgerBtn = document.getElementById('burger-btn');
  const navLinks = document.getElementById('nav-item-links');

  // 2. Auf Klick warten
  burgerBtn.addEventListener('click', () => {
    // 3. Klasse "active" hinzufügen oder entfernen
    burgerBtn.classList.toggle('active');
    navLinks.classList.toggle('active');
  });