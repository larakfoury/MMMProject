function scrollTo(section1, section2) {

  const StatusEnum = {
    1: 'flush-collapseOne',
    2: 'flush-collapseTwo',
    3: '3'
  };

  bsCollapse = new bootstrap.Collapse(document.getElementById(StatusEnum[section1]), {
    toggle: false // Set this to true to automatically show/hide
  });

  bsCollapse.hide(); 

  bsCollapse1 = new bootstrap.Collapse(document.getElementById(StatusEnum[section2]), {
    toggle: false // Set this to true to automatically show/hide
  });
  bsCollapse1.show();
 

};