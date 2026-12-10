(() => {
  const refs = {
    // Додати атрибут data-modal-open на кнопку відкриття
    openModalBtn: document.querySelector("[data-modal-open]"),
    // Додати атрибут data-modal-close на кнопку закриття
    closeModalBtn: document.querySelector("[data-modal-close]"),
    // Додати атрибут data-modal на бекдроп модалки
    modal: document.querySelector("[data-modal]"),
  };

  refs.openModalBtn.addEventListener("click", toggleModal);
  refs.closeModalBtn.addEventListener("click", toggleModal);

  function toggleModal() {
    // Додаємо або видаляємо клас is-open
    refs.modal.classList.toggle("is-open");

    // Блокуємо або відновлюємо прокрутку сторінки
    document.body.style.overflow = refs.modal.classList.contains("is-open")
      ? "hidden"
      : "";
  }
})();
