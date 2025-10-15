let firstName = document.querySelector('#firstName');
let LastName = document.querySelector('#LastName');
let email = document.querySelector('#email');
let querytype = document.querySelector('#querytype');
let Message = document.querySelector('#Message');
let condition = document.querySelector('#condition');
let btn = document.querySelector('.button');
let errors = document.querySelectorAll('.error');


// success state 
let success = document.querySelector('.sent');


btn.addEventListener('click', ()=>{
  clearMessagr()
  if(firstName.value< 1){
    errors[0].innerText='This field is required';
    firstName.style.borderColor="#d73c3c"; 
  }
  if(LastName.value< 1){
    errors[1].innerText='This field is required';
    LastName.style.borderColor="#d73c3c"; 
  }
  

  if (email.value.trim().length < 1) {
    errors[2].innerText = 'This field is required';
    email.style.borderColor = "#d73c3c";
  } else if (!validateEmail(email.value)) {
    errors[2].innerText = 'Please enter a valid email address';
    email.style.borderColor = "#d73c3c";
  }


  if(Message.value< 1){
    errors[4].innerText='This field is required';
    Message.style.borderColor="#d73c3c"; 
  }

  if(!condition.checked){
    errors[5].innerText='This field is required';
    condition.style.borderColor="#d73c3c"; 
  }
  else{
    success.style.display='block';
    setTimeout(()=>{
      success.style.display='none';
    }, 3000)
  }


  

})


function clearMessagr(){
  for(let i = 0 ; i< errors.length; i++){
    errors[i].innerText="";
  }
  firstName.style.borderColor=""; 
  LastName.style.borderColor=""; 
  email.style.borderColor=""; 
  Message.style.borderColor=""; 
  
}
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

