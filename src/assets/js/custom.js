function myCustomFunction() {
const notes = document.querySelectorAll('.ani-boxes > div')

for(var i=0;i<notes.length;i++){

  notes[i].addEventListener('mouseenter',function(e) { 
    const ani = e.target.dataset.ani;
    e.target.classList.add('animated', 'infinite', ani);
    window.setTimeout(function(){
      e.target.classList.remove('animated', 'infinite', ani);
    }, 3000);
  });
}
}

function myCustomFunction2(){
    $(document).ready(function () {
        $('.link').click(function (e) {
          e.preventDefault();
          const targetId = $(this).data('target');
          const targetAccordionItem = $('#' + targetId);
    
                // Collapse the currently active accordion item
          const activeAccordionItem = $('.accordion-item .accordion-collapse.show');
          if (activeAccordionItem.length) {
            activeAccordionItem.collapse('hide');
          }
    
                // Expand the target accordion item
          targetAccordionItem.find('.accordion-collapse').collapse('show');
        });
      });
}

function myCustomFunction3() {
  console.log("External JavaScript function launched!");
  // Your JavaScript logic here
  $(document).ready(function() {
    console.log("jQuery is ready");
  });
  $1(document).ready(function() {
    console.log("bootstrap is ready");
  });

}