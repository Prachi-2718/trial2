// Toggle Mobile Navbar
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}

// Book Doctor: Select specialty and show form
function selectSpecialty(specialty) {
  document.getElementById("appointmentForm").classList.remove("hidden");
  document.getElementById("formTitle").innerText = "Book Appointment with " + specialty;
  document.getElementById("selectedSpecialty").value = specialty;
}

// Handle booking form submit
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("doctorForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // Get values
      const name = document.getElementById("patientName").value;
      const specialty = document.getElementById("selectedSpecialty").value;
      const date = document.getElementById("date").value;
      const time = document.getElementById("time").value;

      // Show confirmation
      const confirmation = document.getElementById("confirmationMessage");
      confirmation.style.display = "block";
      confirmation.innerHTML = `✅ Appointment booked successfully! <br>
        <b>${name}</b>, your <b>${specialty}</b> appointment is scheduled on 
        <b>${date}</b> at <b>${time}</b>.`;

      // Reset form
      form.reset();
      setTimeout(() => {
        confirmation.style.display = "none";
      }, 5000);
    });
  }
});
let cart = [];
let total = 0;

function addToCart(item, price) {
  cart.push({ item, price });
  total += price;
  updateCart();
}

function updateCart() {
  let cartItems = document.getElementById("cartItems");
  cartItems.innerHTML = "";
  cart.forEach((product, index) => {
    let li = document.createElement("li");
    li.textContent = `${product.item} - $${product.price}`;
    cartItems.appendChild(li);
  });
  document.getElementById("cartTotal").textContent = total;
}

function toggleCart() {
  document.getElementById("cartSidebar").classList.toggle("active");
}

function checkout() {
  alert("Proceeding to checkout...");
}
function bookAmbulance(type) {
  document.getElementById('ambulanceType').value = type;
  document.querySelector('.ambulance-form').scrollIntoView({ behavior: 'smooth' });
}

function submitAmbulance(event) {
  event.preventDefault();
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const location = document.getElementById('location').value;
  const type = document.getElementById('ambulanceType').value;

  alert(`🚑 Ambulance Booked!\n\nName: ${name}\nPhone: ${phone}\nPickup: ${location}\nType: ${type}`);
}
// Smooth Scroll (already in your JS, kept here for clarity)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// ================== External Link Alert ==================
document.querySelectorAll(".btn-test").forEach(button => {
  button.addEventListener("click", function (e) {
    e.preventDefault();
    alert("Redirecting to a trusted partner site for test booking.");
    window.location.href = this.href;
  });
});

// ================== Quiz Logic ==================
let currentSlide = 0;
const slides = document.querySelectorAll(".quiz-slide");
const progressBar = document.getElementById("progress");
const totalSlides = slides.length;

// Show a specific slide
function showSlide(n) {
  slides.forEach((slide, index) => {
    slide.classList.remove("active");
    if (index === n) slide.classList.add("active");
  });

  // Update progress bar
  progressBar.style.width = ((n + 1) / totalSlides) * 100 + "%";

  // Show/hide navigation buttons
  document.getElementById("prevBtn").style.display = n === 0 ? "none" : "inline-block";
  document.getElementById("nextBtn").style.display = n === totalSlides - 1 ? "none" : "inline-block";
  document.getElementById("submitBtn").style.display = n === totalSlides - 1 ? "inline-block" : "none";
}

// Next/Prev navigation
function nextSlide() {
  if (currentSlide < totalSlides - 1) {
    currentSlide++;
    showSlide(currentSlide);
  }
}

function prevSlide() {
  if (currentSlide > 0) {
    currentSlide--;
    showSlide(currentSlide);
  }
}
// ================== Calculate Score ==================
function calculateScore() {
  let totalScore = 0;

  // Select all checked radio buttons
  let answers = document.querySelectorAll('input[type="radio"]:checked');

  answers.forEach(ans => {
    let value = parseInt(ans.value);
    if (!isNaN(value)) {
      totalScore += value;
    }
  });

  let resultDiv = document.getElementById("quizResult");
  resultDiv.className = "quiz-result"; // reset classes

  // ✅ Debug: log the total score
  console.log("Total Score:", totalScore);

  // Display results
  if (totalScore < 80) {
    resultDiv.innerHTML = "😎 You are so cool! Keep up your mental peace!";
    resultDiv.classList.add("cool");
  } else if (totalScore >= 80 && totalScore < 150) {
    resultDiv.innerHTML = "😐 You are quite stressful. Take deep breaths, relax, and try meditation.";
    resultDiv.classList.add("mild");
  } else if (totalScore >= 150 && totalScore <= 250) {
    resultDiv.innerHTML = "😟 You are very stressed. Try yoga, meditation, physical activity, and talking to friends/family. <br> 📞 Helpline: 1800-599-0019 (Mental Health Support India)";
    resultDiv.classList.add("moderate");
  } else if (totalScore > 250) {
    alert("⚠️ High Stress Level Detected! Please connect to a counselor immediately.");
    resultDiv.innerHTML = "🚨 You need urgent help. Please talk to a professional counselor. <br> 📞 Helpline: 9152987821 (KIRAN Mental Health Helpline India)";
    resultDiv.classList.add("extreme");
  }
}


// ================== Initialize ==================
document.addEventListener("DOMContentLoaded", () => {
  showSlide(currentSlide);
  document.getElementById("prevBtn").addEventListener("click", prevSlide);
  document.getElementById("nextBtn").addEventListener("click", nextSlide);
  document.getElementById("submitBtn").addEventListener("click", calculateScore);
});
// ---------------- Yoga & Meditation Slides ----------------
document.addEventListener("DOMContentLoaded", () => {
  // Track current indexes
  let yogaIndex = 0;
  let meditationIndex = 0;

  function showPractice(type, index) {
    const slides = document.querySelectorAll(`#${type}Slides .practice-slide`);
    slides.forEach((slide, i) => {
      slide.classList.remove("active");
      if (i === index) slide.classList.add("active");
    });
  }

  window.nextPractice = function(type) {
    if (type === "yoga") {
      const slides = document.querySelectorAll("#yogaSlides .practice-slide");
      yogaIndex = (yogaIndex + 1) % slides.length;
      showPractice("yoga", yogaIndex);
    } else {
      const slides = document.querySelectorAll("#meditationSlides .practice-slide");
      meditationIndex = (meditationIndex + 1) % slides.length;
      showPractice("meditation", meditationIndex);
    }
  };

  window.prevPractice = function(type) {
    if (type === "yoga") {
      const slides = document.querySelectorAll("#yogaSlides .practice-slide");
      yogaIndex = (yogaIndex - 1 + slides.length) % slides.length;
      showPractice("yoga", yogaIndex);
    } else {
      const slides = document.querySelectorAll("#meditationSlides .practice-slide");
      meditationIndex = (meditationIndex - 1 + slides.length) % slides.length;
      showPractice("meditation", meditationIndex);
    }
  };
});
// Volunteer Form Submission
document.getElementById("volunteerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("volName").value.trim();
  let email = document.getElementById("volEmail").value.trim();
  let interest = document.getElementById("volInterest").value;
  let msg = document.getElementById("volunteerMsg");

  // Email validation (basic)
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name && emailPattern.test(email) && interest) {
    msg.style.color = "green";
    msg.innerHTML = `🎉 Thank you, <b>${name}</b>!<br> We will connect you with NGOs in <b>${interest}</b>.`;

    // Reset form after short delay (so user sees the message clearly)
    setTimeout(() => {
      document.getElementById("volunteerForm").reset();
      msg.innerHTML = "";
    }, 4000);

    // Optional: show popup alert
    // alert(`Thank you, ${name}! We will connect you with NGOs in ${interest}.`);

  } else {
    msg.style.color = "red";
    if (!name || !email || !interest) {
      msg.innerHTML = "⚠️ Please fill all fields before submitting.";
    } else if (!emailPattern.test(email)) {
      msg.innerHTML = "⚠️ Please enter a valid email address.";
    }
  }
});
// 🌬️ Breathing Exercise
const breathingText = document.getElementById("breathingText");
const circle = document.querySelector(".circle");
const startBtn = document.getElementById("startBreathing");
const stopBtn = document.getElementById("stopBreathing");
const bgMusic = document.getElementById("bgMusic");

let breathingInterval;

startBtn.addEventListener("click", () => {
  clearInterval(breathingInterval); // reset if clicked again
  startBreathing();
  bgMusic.play();
});

stopBtn.addEventListener("click", () => {
  clearInterval(breathingInterval);
  breathingText.innerText = "Click Start to Begin";
  circle.style.transform = "scale(1)";
  bgMusic.pause();
  bgMusic.currentTime = 0; // reset music
});

function startBreathing() {
  let phase = 0;

  breathingInterval = setInterval(() => {
    if (phase === 0) {
      breathingText.innerText = "🌬️ Inhale...";
      circle.style.transform = "scale(1.5)";
    } else if (phase === 1) {
      breathingText.innerText = "😌 Hold...";
      circle.style.transform = "scale(1.5)";
    } else if (phase === 2) {
      breathingText.innerText = "💨 Exhale...";
      circle.style.transform = "scale(1)";
    }
    phase = (phase + 1) % 3;
  }, 4000); // 4 sec per phase
}
document.addEventListener("DOMContentLoaded", function () {
  const habitSelect = document.getElementById("habitSelect");
  const habitMsg = document.getElementById("habitMsg");
  const markDone = document.getElementById("markDone");
  const resetBtn = document.getElementById("resetChallenge");
  const progressText = document.getElementById("progressText");
  const progressFill = document.getElementById("progressFill");

  let habit = "";
  let completedDays = 0;
  const totalDays = 7; // Challenge duration

  // ✅ Load from localStorage if available
  if (localStorage.getItem("habitData")) {
    let savedData = JSON.parse(localStorage.getItem("habitData"));
    habit = savedData.habit;
    completedDays = savedData.completedDays;
    if (habit) habitSelect.value = habit;
    updateUI();
  }

  // ✅ When user selects a habit
  habitSelect.addEventListener("change", function () {
    habit = this.value;
    completedDays = 0;
    saveData();
    updateUI();
  });

  // ✅ Mark a day as completed
  markDone.addEventListener("click", function () {
    if (!habit) {
      alert("⚠️ Please select a habit first!");
      return;
    }
    if (completedDays < totalDays) {
      completedDays++;
      saveData();
      updateUI();
    } else {
      alert("🎉 Congratulations! You completed the 7-day challenge!");
    }
  });

  // ✅ Reset Challenge
  resetBtn.addEventListener("click", function () {
    if (confirm("Are you sure you want to reset your challenge?")) {
      habit = "";
      completedDays = 0;
      localStorage.removeItem("habitData");
      habitSelect.value = "";
      updateUI();
    }
  });

  // ✅ Update UI
  function updateUI() {
    if (habit) {
      habitMsg.textContent = `Your current challenge: ${habit}`;
    } else {
      habitMsg.textContent = "No habit selected yet.";
    }
    progressText.textContent = `Progress: ${completedDays}/${totalDays} days`;
    progressFill.style.width = (completedDays / totalDays) * 100 + "%";
  }

  // ✅ Save to localStorage
  function saveData() {
    localStorage.setItem(
      "habitData",
      JSON.stringify({ habit: habit, completedDays: completedDays })
    );
  }
});









