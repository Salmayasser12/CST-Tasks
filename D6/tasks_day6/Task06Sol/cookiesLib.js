
// setCookie(cookieName,cookieValue[,expiryDate])
function setCookieLib(cookieName, cookieValue, expDate) {
  if (expDate) {
    document.cookie = cookieName + '=' + encodeURIComponent(cookieValue) + ';expires=' + expDate.toUTCString() + ';path=/';
  } else {
    document.cookie = cookieName + '=' + encodeURIComponent(cookieValue) + ';path=/';
  }
}


// getCookieLib
function getCookieLib(cookieName) {
  var nameEQ = cookieName + "=";
  var decodedCookie = decodeURIComponent(document.cookie);
  var cookiesArr = decodedCookie.split(';');

  for (var i = 0; i < cookiesArr.length; i++) {
    var c = cookiesArr[i].trim();
    if (c.indexOf(nameEQ) === 0) {
      return c.substring(nameEQ.length);
    }
  }

  return null; // if cooki not found
}


var expDate4 = new Date();
expDate4.setMonth(expDate4.getMonth() - 5);

//deleteCookieLib
function deleteCookieLib(cookieName) {
  document.cookie = cookieName + "=; expires=" + expDate4.toUTCString() + "; path=/;";
}



// allCookieList
 function allCookieList() {
  var decodedCookie = decodeURIComponent(document.cookie);
  var cookiesArr = decodedCookie.split(';');
  
  var cleanList = cookiesArr.map(c => c.trim());

  return cleanList;
}



// hasCookie
function hasCookie(cookieName) {
  var nameEQ = cookieName + "=";
  var decodedCookie = decodeURIComponent(document.cookie);
  var cookiesArr = decodedCookie.split(';');

  for (var i = 0; i < cookiesArr.length; i++) {
    var c = cookiesArr[i].trim();
    if (c.indexOf(nameEQ) === 0) {
      return true;
    }
  }

  return false;
}

