document.addEventListener("DOMContentLoaded", function() {
    const envelope = document.getElementById("envelope");
    const btnYes = document.getElementById("open");
    const btnNo = document.getElementById("close");

    // Open animation + redirect after animation
    function openEnvelope() {
        envelope.classList.add("open");
        envelope.classList.remove("close");

        // Wait for the opening animation to finish before redirecting
        setTimeout(() => {
            window.location.href = "yes.html";
        }, 2500); // adjust this delay to match your animation speed
    }

    // Redirect to no.html immediately
    function closeEnvelope() {
        window.location.href = "no.html";
    }

    // 🧠 Only these two buttons trigger actions now
    btnYes.addEventListener("click", openEnvelope);
    btnNo.addEventListener("click", closeEnvelope);
});
