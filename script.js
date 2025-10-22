
  const heading = document.querySelector('.hero h1');
  const texts = [
    '<span class="color">Music</span> for everyone.',
    '<span class="color">Listen</span> to <br> new music.'
  ];
  let index = 0;

  setInterval(() => {
    // Fade out
    heading.style.opacity = '0';
    heading.style.transform = 'translateY(-2px)';

    setTimeout(() => {
      // Change text
      index = (index + 1) % texts.length;
      heading.innerHTML = texts[index];

      // Fade in
      heading.style.opacity = '1';
      heading.style.transform = 'translateY(0)';
    }, 500); // Wait for fade-out before changing text
  }, 3000); // Change every 2 seconds
