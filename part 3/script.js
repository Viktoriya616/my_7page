$(document).ready(function() {
  $("#addItem").click(function() {
    $("#itemList").append("<li>New item added!</li>");
  });

  $("#removeItem").click(function() {
    $("#itemList li:last-child").remove();
  });

  $("#changeImg").click(function() {
    $("#exampleImage").attr("src", "2.jpg");
  });

  $("#changeLink").click(function() {
    $("#exampleLink")
      .attr("href", "https://www.youtube.com")
      .text("YouTube");
  });

  $("#name").on("keyup", function() {
    $("#displayName").text($(this).val() || "—");
  });

  $("#email").on("keyup", function() {
    $("#displayEmail").text($(this).val() || "—");
  });
});
