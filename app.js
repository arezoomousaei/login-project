const tabs = document.querySelectorAll(".auth__tab")

tabs.forEach(tab => {
    tab.addEventListener("click" , () =>{
        tabs.forEach(t => t.classList.remove("auth__tab--active"));
        tab.classList.add("auth__tab--active")
    })
});

const inputs = document.querySelectorAll(".auth__input")
const usernameHint = document.querySelector(".auth__input-hint")
const items = document.querySelectorAll(".password-rules__item")

let currentUsername = ""
let currentEmail = ""

inputs.forEach((input) => {
  
    input.addEventListener("input", () => {
      const length = input.value.length
      if(input.id === "Username"){
        if (length >= 3 && length <= 15) {
          input.style.borderColor = "#15803D" // سبز
          usernameHint.classList.remove("auth__input-hint--active")
        } else {
          usernameHint.classList.add("auth__input-hint--active")
          input.style.borderColor = "#DC2626"
        }
        return
      }
      if (length >= 1) {
        input.style.borderColor = "#15803D" // سبز
      } else {
        input.style.borderColor = "#DC2626"
      }
      if(input.id === "Username"){
      currentUsername = input.value.toLowerCase()
      }
      if(input.id === "Email"){
        currentEmail = input.value.toLowerCase()
      }
      if(input.id === "password"){
        const value = input.value  
        console.log(true);
        items.forEach((item, index) => {
          if(index === 0){
            if(value.length < 8){
              item.style.color = "#DC2626" // ضعیف
            } else {
              item.style.color = "#15803D" // قوی‌تر
            }
          }
          if(index === 1){ 
            if((currentUsername && value.includes(currentUsername)) || 
               (currentEmail && value.includes(currentEmail))){
              item.style.color = "#DC2626"
            } else {
              item.style.color = "#15803D"
            }
          }
          if(index === 2 ){
            if(value.length < 8){
              item.style.color = "#DC2626"
            }else{
              item.style.color = "#15803D"
            }
          }
          if(index === 3){
            // regex برای عدد یا سمبل
            if(/[0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(value)){
              item.style.color = "#15803D" // شرط رعایت شده
            } else {
              item.style.color = "#DC2626" // شرط رعایت نشده
            }
          }
        })
      }
      
    })

    input.addEventListener("blur", () => {
      const length = input.value.length
      if(input.id === "Username"){
        if (length >= 3 && length <= 15) {
          input.style.borderColor = "rgba(21, 128, 61, 1)" // سبز
        } else {
          input.style.borderColor = "red"
        }
        return
      }
      if (length >= 1) {
        input.style.borderColor = "rgba(21, 128, 61, 1)"
      } else if (length <= 0) {
        input.style.borderColor = "red"
      }
    })
})
