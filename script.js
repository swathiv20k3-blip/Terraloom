//navlink script
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");



  hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  hamburger.classList.toggle("active");
});




// customer script
 function changeQty(change) {
      const qtyInput = document.getElementById('qty');
      let current = parseInt(qtyInput.value);
      current = isNaN(current) ? 1 : current + change;
      if (current < 1) current = 1;
      qtyInput.value = current;
    }
   
    function changeImage(img) {
      document.getElementById('mainImage').src = img.src;
    }
    


    document.getElementById('whatsappForm').addEventListener('submit', function(e) {
      e.preventDefault();

      const name = document.getElementById('name').value;
      const mobile = document.getElementById('mobile').value;
      const email = document.getElementById('email').value;
      const message = document.getElementById('message').value;

      const phoneNumber = "+91 9876543210"; // 👈 Replace with your WhatsApp number (with country code, no +)
      const text = `Hello, my name is ${name}.
Phone: ${mobile}
Email: ${email}
Message:${message}`;

      const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank');
    });


   // Open Popup
document.getElementById("buyBtn").addEventListener("click", function() {
    document.getElementById("popupOverlay").style.display = "flex";
});

// Close Popup
document.getElementById("closePopup").addEventListener("click", function() {
    document.getElementById("popupOverlay").style.display = "none";
});

