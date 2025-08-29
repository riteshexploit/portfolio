const menuIcon = document.querySelector('#menu-icon'); 
const navbar = document.querySelector('.navbar'); 
menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active'); 
}

const sunz = document.getElementById('sun');
const namz = document.getElementById('nam');
const emaiz = document.getElementById('emai');
const phonz = document.getElementById('phon');
const subz = document.getElementById('sub');
const massz = document.getElementById('mass');


sunz.addEventListener('click', function() {
   event.preventDefault();

   if (namz.value === '') {
       alert("Please Enter Your Full Name.");

   } else {

          if (emaiz.value === '') {
              alert("Please Enter Your Email.");

   } else {

          if (phonz.value === '') {
              alert("Please Enter Your Phone Number.");

   } else {

       let form = document.querySelector("form");
      event.preventDefault();
    let data = new FormData(form);
    fetch('https://script.google.com/macros/s/AKfycby8H9-ibl-AGK9x5-2QH5ep8o24H4SvxbYHjDjUC1zFqPBR2X_k-pu5zHwr7x2bCIR8kA/exec',{
      method:"POST",
      body:data
    })
    .then(res => res.text())
    .then(data => {alert("Message Send Successfull.");
      document.getElementById('nam').disabled = false;
      document.getElementById('emai').disabled = false;
      document.getElementById('phon').disabled = false;
      document.getElementById('sun').disabled = false;
      
    });

      document.getElementById('nam').disabled = true;
      document.getElementById('emai').disabled = true;
      document.getElementById('phon').disabled = true;
      document.getElementById('sun').disabled = true;


       
   }

       
   }


   }






});