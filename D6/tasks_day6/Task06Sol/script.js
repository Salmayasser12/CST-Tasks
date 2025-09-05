
var expDate1 = new Date();
expDate1.setMonth(expDate1.getMonth() + 5);

var expDate2 = new Date();
expDate2.setMonth(expDate2.getMonth() + 2);

var expDate3 = new Date();
expDate3.setDate(expDate3.getDate() + 10)



// setCookie
function setCookie(){
  var userName =  document.getElementById("txt1").name
  var userNameVal = document.getElementById("txt1").value
  
  var userPass =  document.getElementById("txt2").name
  var userPassVal = document.getElementById("txt2").value
  
  var userCountry =  document.getElementById("txt3").name
  var userCountryVal = document.getElementById("txt3").value

  var userGPA =  document.getElementById("txt4").name
  var userGPAVal = document.getElementById("txt4").value
  
  console.log(userName)
  console.log(userNameVal)
  console.log(userPass)
  console.log(userPassVal)
  console.log(userCountry)
  console.log(userCountryVal)

  setCookieLib(userName, userNameVal, expDate1)
  setCookieLib(userPass, userPassVal, expDate2)
  setCookieLib(userCountry, userCountryVal, expDate3)
  setCookieLib(userGPA, userGPAVal)
}



// getCooki
function getCooki() {
  var val1 = getCookieLib("uname");
  alert("User Name from cookie: " + (val1 ?? "Not Found"));


   var val2 = getCookieLib("upass");
  alert("User Password from cookie: " + (val2 ?? "Not Found"));

   var val3 = getCookieLib("ucountry");
  alert("User Country from cookie: " + (val3 ?? "Not Found"));
}



// deleteCookie
function deleteCookie() {
  deleteCookieLib("uname");
  alert("Username cookie deleted.");
}


// allCookiesList
function showAllCookies() {
  var allCookies = allCookieList();
  
  if (allCookies.length === 0 || (allCookies.length === 1 && allCookies[0] === "")) {
    alert("No cookies found.");
  } else {
    alert("All Cookies:\n" + allCookies.join("\n"));
  }
}




// hasCooki
function checkCookieExists() {
  var nameToCheck = prompt("Enter cookie name to check:");
  var exists = hasCookie(nameToCheck);

  alert(exists ? "Cookie exists!" : " Cookie not found.");
}
