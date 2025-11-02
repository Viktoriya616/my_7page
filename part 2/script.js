$(document).ready(function() {
  $("#showBtn").click(function() {
    $("#textBox").show(400);
  });

  $("#hideBtn").click(function() {
    $("#textBox").hide(400);
  });

  $("#fadeInBtn").click(function() {
    $("#fadeImage").fadeIn(600);
  });

  $("#fadeOutBtn").click(function() {
    $("#fadeImage").fadeOut(600);
  });

  $("#slideToggleBtn").click(function() {
    $("#slideBox").slideToggle(400);
  });
});
