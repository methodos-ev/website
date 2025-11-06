// icon-animation
$(".icon").click(function () {
  $(".bar").toggleClass("cancel");
});
$("#btn-1").click(function () {
  $(".ico1").toggleClass("min");
});
$("#btn-2").click(function () {
  $(".ico2").toggleClass("min");
});
$("#btn-3").click(function () {
  $(".ico3").toggleClass("min");
});
$("#btn-4").click(function () {
  $(".ico4").toggleClass("min");
});
$("#btn-5").click(function () {
  $(".ico5").toggleClass("min");
});
$("section").click(function () {
  if ($(".bar").hasClass("cancel")) {
    $(".bar").removeClass("cancel");
  }
  if ($("#btn").is(":checked")) {
    $("#btn").prop("checked", false);
  }
});

// parallax-effect
window.addEventListener("scroll", function () {
  const parallax = document.querySelector(".parallax-img");
  let scrollPosition = window.pageYOffset;

  parallax.style.transform = "translateY(" + scrollPosition * 0.5 + "px)";
});

// fade-in-effect
const faders = document.querySelectorAll(".fade-in");
const appearOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px 250px 0px"
};
const appearOnScroll = new IntersectionObserver(function (
  entries,
  appearOnScroll
) {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      return;
    } else {
      entry.target.classList.add("appear");
      appearOnScroll.unobserve(entry.target);
    }
  });
},
appearOptions);

faders.forEach((fader) => {
  appearOnScroll.observe(fader);
});
// infoSlider
window.addEventListener("scroll", function () {
  let slider = document.querySelector(".infoSlider");
  let windowPositionSlider = window.scrollY > 0;
  slider.classList.remove("displayNone", windowPositionSlider);
});
// Image-boxes
$(function () {
  $(".team-list a").on("click", function (e) {
    e.preventDefault();

    var PopupId = $(this).attr("data-tab");
    $("#" + PopupId).fadeIn();
  });

  $(".close_btn, .overlay").on("click", function () {
    $(this).parents(".popup_wrap").fadeOut();
  });
});
// replace missing images
$(window).bind("load", function () {
  $("img").each(function () {
    if (
      (typeof this.naturalWidth !== "undefined" && this.naturalWidth === 0) ||
      this.readyState === "uninitialized"
    ) {
      $(this).attr("src", "images/personen/unknown.png");
    }
  });
});
