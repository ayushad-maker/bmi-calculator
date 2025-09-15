const form  = document.querySelector("form");

form.addEventListener("submit",function(e){
   e.preventDefault(); 

   const height = parseInt(document.querySelector("#height").value)
   const weight = parseInt(document.querySelector('#weight').value) 
   const result = document.querySelector("#results")

   if(height < 0 || isNaN(height) || height === "" ){
     
      result.innerHTML = "Please enter a valid height."
   }
   else if(weight < 0 || isNaN(weight) || weight === "" ){
      e.preventDefault();
      result.innerHTML = "Please enter a valid weight."
   }
   else{
    const bmi = (weight/ ((height*height)/10000)).toFixed(2);
    if(bmi<18.6){
    result.innerHTML = `<span>"You are underweight,"${bmi}</span>`
    }else if(bmi>18.6 && bmi<24.9){
     result.innerHTML = `<span>"You bmi are in a normal range,"${bmi}</span>`
    }else if(bmi>24.9){
     result.innerHTML = `<span>"You are overweight,"${bmi}</span>`
    }
     
   }

})