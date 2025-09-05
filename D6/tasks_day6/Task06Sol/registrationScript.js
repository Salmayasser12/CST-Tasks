
function setCookie(name, value, days) {
  if (!name || !value)
    throw new Error("setCookie requires name and value");
  var d = new Date();
  d.setTime(d.getTime() + (days * 24 * 60 * 60 * 1000));
  var expires = "expires=" + d.toUTCString();
  document.cookie = name + "=" + value + ";" + expires + ";path=/";
}

function register() {
  try {
    var name = document.getElementById("username").value.trim();
    var age = document.getElementById("age").value.trim();
    var genderRadio = document.querySelector('input[name="gender"]:checked');
    var color = document.getElementById("color").value;

    if (!name || !age || !genderRadio || !color) {
      alert("Please fill in all fields and select gender.");
      return;
    }

    var gender = genderRadio.value;

    setCookie("username", name, 5);
    setCookie("age", age, 5);
    setCookie("gender", gender, 5);
    setCookie("color", color, 5);

    location.replace("welcomPage.html");
  }

  catch (err) {
    alert("Error in registration: " + err.message);
  }
}
