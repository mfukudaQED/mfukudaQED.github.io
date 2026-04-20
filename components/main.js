  // Header
  fetch("/components/header.html")
    .then(response => response.text())
    .then(data => {
      document.getElementById("header").innerHTML = data;
    });

  // Footer
  fetch("/components/footer.html")
    .then(response => response.text())
    .then(data => {
      document.getElementById("footer").innerHTML = data;
    });

  // Theme toggle
  function toggleTheme() {
    const html = document.documentElement;
    html.classList.toggle('dark');
    html.classList.toggle('light');
    localStorage.setItem('theme', html.className);
  }

  // Hamburger menu toggle
  function toggleMenu() {
    document.getElementById('menu').classList.toggle('show');
  }

  // Load saved theme
  window.onload = function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) document.documentElement.className = savedTheme;
  };

  function toggle_lang() {
    const path = window.location.pathname;
    let newPath = "";
  
    if (path === "/" || path.endsWith("/index.html")) {
      // JP Top -> EN Top
      newPath = "/pages_en/index.html";
    } else if (path.includes("/pages_en/")) {
      // EN pages -> JP pages
      newPath = path.replace("/pages_en/", "/pages/");
    } else if (path.includes("/pages/")) {
      // JP pages -> EN pages
      newPath = path.replace("/pages/", "/pages_en/");
    } else {
      // do nothing
      console.warn("No corresponding pages.");
      return;
    }
  
    window.location.href = newPath;
  }

