function validationform() {
  const name = document.getElementById("name").value.trim();
  if (name.length < 3) {
    alert("Please enter more than 3 characters");
    return false;
  }
  const email = document.getElementById("email").value.trim();
  if (!email.includes("@") || !email.includes(".")) {
    alert("Please Enter Valid MailId");
    return false;
  }
  const pass = document.getElementById("pass").value.trim();
  if (pass.length < 8) {
    alert("Please enter atleast 8 charset");
    return false;
  }
  const mobile = document.getElementById("mobile").value.trim();
  if (mobile.length < 10) {
    alert("Please Enter Valid MObile Number");
    return false;
  }
  const gender = document.querySelector('input[name="gender"]:checked');
  if (!gender) {
    alert("Select gender");
    return false;
  }
  const interests = document.querySelectorAll(
    'input[name="Intrested"]:checked',
  );
  if (interests.length === 0) {
    alert("Select at least one interest");
    return false;
  }
  const image = document.querySelector('input[name="image"]').files[0];
  if (!image) {
    alert("Upload profile image");
    return false;
  }
  if (!image.type.startsWith("image/")) {
    alert("Only image files allowed");
    return false;
  }
  const resume = document.querySelector('input[name="resume"]').files[0];
  if (!resume) {
    alert("Upload resume");
    return false;
  }
  const fileName = resume.name.toLowerCase();
  if (
    !fileName.endsWith(".pdf") &&
    !fileName.endsWith(".doc") &&
    !fileName.endsWith(".docx") &&
    !fileName.endsWith(".txt")
  ) {
    alert("Only PDF, DOC, DOCX, TXT files allowed");
    return false;
  }
  const linkedin = document.querySelector('input[name="linkedin"]').value;
  if (!linkedin.startsWith("http")) {
    alert("Enter valid URL (start with http/https)");
    return false;
  }
  const github = document.querySelector('input[name="github"]').value;
  if (!github.startsWith("http")) {
    alert("Enter valid URL (start with http/https)");
    return false;
  }
  const district = document.getElementById("dt").value.trim();
  {
    if (district === "") {
      alert("Please Enter district");
      return false;
    }
  }
  const state = document.getElementById("state").value.trim();
  {
    if (state === "") {
      alert("Please Enter State");
      return false;
    }
  }
  alert("Submitted Successfully");
  return true;
}
