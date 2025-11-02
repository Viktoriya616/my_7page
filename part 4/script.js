$(function() {
  function resetBox($el) {
    $el.stop(true,true).css({
      left: '30px',
      top: '30px',
      width: '70px',
      height: '70px',
      opacity: 1
    });
  }

  $("#basicBtn").on("click", function() {
    const $box = $("#boxBasic");
    resetBox($box);

    $box.animate({
      width: "140px",
      height: "140px",
      left: "50%",
      top: "40px"
    }, 700, "swing", function() {
      setTimeout(() => {
        $box.animate({
          width: "70px",
          height: "70px",
          left: "30px",
          top: "30px"
        }, 700);
      }, 500);
    });
  });

  $("#seqBtn").on("click", function() {
    const $box = $("#boxSeq");
    resetBox($box);

    $box.animate({ left: "+=220px" }, 600)         
        .animate({ top: "+=100px" }, 600)          
        .animate({ width: "40px", height: "40px" }, 450) 
        .delay(250)
        .animate({ left: "30px", top: "30px", width: "70px", height: "70px" }, 700); 
  });

  $("#combinedBtn").on("click", function() {
    const $box = $("#boxCombined");
    resetBox($box);

    $box.animate({
      left: "60%",
      top: "60px",
      width: "150px",
      height: "150px",
      opacity: 0.35
    }, 900, "swing", function() {
      setTimeout(()=> {
        $box.animate({
          left: "30px",
          top: "30px",
          width: "70px",
          height: "70px",
          opacity: 1
        }, 700);
      }, 400);
    });
  });

});
