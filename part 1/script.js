$(document).ready(function() {
  console.log("jQuery is ready!");
  $("#status").text("jQuery successfully connected!");

  $("#changeText").click(function() {
    $("#intro").text("Goodbuy");
    $(".note").html("<em>2</em>");
  });

  $("#changeColor").click(function() {
    $("#intro").css({
      "color": "#1e88e5",
      "font-weight": "bold",
      "font-size": "1.1rem"
    });
    $(".note").css({
      "background-color": "#e3f2fd",
      "padding": "6px",
      "border-radius": "5px"
    });
  });

  $("#reset").click(function() {
    $("#intro").text("Hello")
               .css({"color": "", "font-weight": "", "font-size": ""});
    $(".note").html("1")
              .css({"background": "", "padding": "", "border-radius": ""});
  });
});
