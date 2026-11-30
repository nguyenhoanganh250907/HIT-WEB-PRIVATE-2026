const usernameEle = document.getElementById("username");
const passwordEle = document.getElementById("password");
const emailEle = document.getElementById("email");
const btnEle = document.getElementById("btn");

btnEle.addEventListener("click", function(e){
  e.preventDefault();
  console.log("Value: ", usernameEle.value);
  const usernameRegex = /^[a-z]{1,8}$/;
  const passwordRegex = /^[A-Z]||[a-z]{1,8}$/;
  const emailRegex = /^[a-zA-Z0-9.]+@gmail\.com$/;

  if (usernameRegex.test(usernameEle.value) === true) {
    console.log("Dung");
  } else {
    console.log("sai");
  }

  if (passwordRegex.test(passwordEle.value) === true) {
    console.log("Dung");
  } else {
    console.log("sai");
  }

  if (emailRegex.test(emailEle.value) === true) {
    console.log("Dung");
  } else {
    console.log("sai");
  }
  
  if (
    usernameRegex.test(usernameEle.value) &&
    passwordRegex.test(passwordEle.value) &&
    emailRegex.test(emailEle.value)
  ) {
    alert("Dang nhap thanh cong");
  } else {
    aler("Dang nhap that bai");
  }
});
