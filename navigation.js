
const button = document.querySelector(".menu-button");
const list = document.querySelector("#primary-nav");

if (button && list) {
  const header = button.closest(".site-header");

 
  function setMenuOpen(isOpen) {
    button.setAttribute("aria-expanded", String(isOpen));
  }

  
  button.addEventListener("click", () => {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  
  header.addEventListener("keydown", (event) => {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    if (event.key === "Escape" && isOpen && button.getClientRects().length) {
      setMenuOpen(false);
      button.focus();
    }
  });

 
  setMenuOpen(false);
  header.dataset.enhanced = "true";
  button.hidden = false;
}