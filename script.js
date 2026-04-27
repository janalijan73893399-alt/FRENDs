function goToGiftPage() {
  userName = userNameInput.value.trim();
  if (!userName) {
    showTeddyMsg('Arre naam to likho pehle! 😠');
    shakeTeddy();
    userNameInput.classList.add('shake');
    setTimeout(() => userNameInput.classList.remove('shake'), 600);
    return;
  }

  page1.classList.remove('active');
  page2.classList.add('active');
  welcomeHeading.innerText = `Wah ${userName}! 🎊`;
  giftForName.innerText = `Exclusive for: ${userName}`;
  
  // NAYI LINE: Video auto play
  document.getElementById('giftVideo').play();

  teddy.style.bottom = '50%';
  teddy.style.right = '50%';
  teddy.style.transform = 'translate(50%, 50%) scale(1.4)';
  showTeddyMsg(`Kamal ${userName}! Video dekho phir claim karo 🎁`);
  currentPage = 2;
}