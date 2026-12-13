function validateForm(event) {
    event.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (fullname === "" || email === "" || message === "") {
        alert("กรุณากรอกข้อมูลให้ครบถ้วนทุกช่อง");
        return false;
    }

    alert("ส่งข้อความเสร็จสิ้น");
    document.getElementById("contactForm").reset();
    return true;
}