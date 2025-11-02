$(document).ready(function() {
  $('.accordion-header').click(function() {
    $(this).next('.accordion-content').slideToggle(250);
  });
});
