document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const faqItem = button.parentElement;
    const answer = faqItem.querySelector(".faq-answer");

    // إغلاق أي سؤال آخر مفتوح (اختياري)
    document.querySelectorAll(".faq-answer").forEach((el) => {
      if (el !== answer) el.style.display = "none";
    });

    // فتح أو إغلاق السؤال الحالي
    if (answer.style.display === "block") {
      answer.style.display = "none";
    } else {
      answer.style.display = "block";
    }
  });
});

AOS.init({
  once: false,
});

var swiper = new Swiper(".mySwiper", {
  slidesPerView: 5,
  spaceBetween: 20,
  loop: true,

  autoplay: {
    delay: 1000,
    disableOnInteraction: false,
  },

  navigation: false,
  pagination: false,
});
