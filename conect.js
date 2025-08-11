 document.getElementById("signUpForm").addEventListener("submit", function(e) {
    e.preventDefault();

      var name = document.getElementById("name").value.trim();
      var email = document.getElementById("email").value.trim();
    var age = parseInt(document.getElementById("age").value.trim());
      var password = document.getElementById("password").value;

    var isValid = true;

    
    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("ageError").textContent = "";
    document.getElementById("passwordError").textContent = "";

   
    if (name.length < 4) {
      document.getElementById("nameError").textContent = "Name must be more than 3 characters.";
      isValid = false;
    }

   
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      document.getElementById("emailError").textContent = "Invalid email format.";
      isValid = false;
    }

   
    if (isNaN(age) || age <= 18) {
      document.getElementById("ageError").textContent = "You must be over 18 years old.";
      isValid = false;
    }

    const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{9,}$/;
    if (!passRegex.test(password)) {
      document.getElementById("passwordError").textContent = "Password must be >8 chars, contain upper, lower, number & special char.";
      isValid = false;
    }

    if (isValid) {
      
      var userData = {
        name,
        email,
        age,
        password
      };
      
      localStorage.setItem("userData", JSON.stringify(userData));
      alert("User registered successfully!");
      document.getElementById("signUpForm").reset();
    }
  });