// create 2 variables - in this case, nicknames that refer to our button and nav section
let btnMenu = document.getElementById("btnMenu");
let navLinks = document.getElementById("navLinks");

//  add or remove th navLinks.show selector when the hamburger menu is clicked
btnMenu.addEventListener("click", function(){
  // this will show the navlinks menu if it was hidden; if the navlinks menu was visbile, it will now be hidden
  navLinks.classList.toggle("show");
  });