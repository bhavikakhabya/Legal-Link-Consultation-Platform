
document.addEventListener("DOMContentLoaded", () => {
 
  const modalOverlay = document.getElementById("lawyerModal");
  const closeBtn = document.getElementById("closeModal");
  const profileBtns = document.querySelectorAll(".view-profile-btn");

  if (modalOverlay && closeBtn) {
    let currentLawyerName = "Jonathan Sterling";  

     
    profileBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();

        
        currentLawyerName = btn.getAttribute("data-name") || "Jonathan Sterling";
        const exp = btn.getAttribute("data-exp") || "12 Yrs";
        const success = btn.getAttribute("data-success") || "94%";
        
        
        const cardImg = btn.closest(".lawyer-card").querySelector(".lawyer-img");
        const imgSrc = cardImg ? cardImg.src : "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800";
        
        const nameEl = document.getElementById("modalLawyerName");
        const expEl = document.getElementById("modalLawyerExp");
        const successEl = document.getElementById("modalLawyerSuccess");
        const modalImgEl = document.querySelector(".modal-left img");
        
        if (nameEl) nameEl.textContent = currentLawyerName;
        if (expEl) expEl.textContent = exp;
        if (successEl) successEl.textContent = success;
        if (modalImgEl) modalImgEl.src = imgSrc;

        if (typeof resetModalState === 'function') resetModalState();

        
        customDurationContainer.style.display = 'block';
        modalOverlay.style.display = '';  
        modalOverlay.classList.remove('active');  
        
        const modalContent = document.querySelector('.modal-content');
        modalContent.style.minHeight = '';  
        const targetHeight = modalContent.offsetHeight;
        modalContent.style.minHeight = targetHeight + 'px';
        resetModalState();  

        modalOverlay.classList.add("active");
        document.body.classList.add("modal-open");  
      });
    });

    
    const closeModalFunc = () => {
      modalOverlay.classList.remove("active");
      document.body.classList.remove("modal-open");
    };

    closeBtn.addEventListener("click", closeModalFunc);

     
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) closeModalFunc();
    });

     
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modalOverlay.classList.contains("active")) {
        closeModalFunc();
      }
    });

    
    const durationBtns = document.querySelectorAll('.duration-btn');
    const customDurationContainer = document.getElementById("customDurationContainer");
    const customMinutesInput = document.getElementById("customMinutes");
    const feeLabel = document.getElementById("feeLabel");
    const modalFeeAmount = document.getElementById("modalFeeAmount");
    const bookModalBtn = document.getElementById("modalBookBtn");

    
    const urlParamsGlobal = new URLSearchParams(window.location.search);
    const planParam = urlParamsGlobal.get('plan');
    let defaultPlanValue = "15";
    if (planParam === "30" || planParam === "custom") {
        defaultPlanValue = planParam;
    }

    let currentDuration = 15; 
    let currentPrice = 49.00;  
    let currentPlanName = "Quick Chat";

    const updatePriceDisplay = () => {
      let durationValue = document.querySelector('input[name="duration"]:checked').value;
      
       
      document.querySelectorAll('.duration-btn').forEach(btn => {
          btn.classList.remove('active');
          btn.style.borderColor = 'var(--glass-border)';
          btn.style.background = 'transparent';
      });
      const activeRadio = document.querySelector('input[name="duration"]:checked');
      if (activeRadio) {
          const activeLabel = activeRadio.closest('.duration-btn');
          activeLabel.classList.add('active');
          activeLabel.style.borderColor = 'var(--accent-emerald)';
          activeLabel.style.background = 'rgba(16, 185, 129, 0.1)';
      }

      if (durationValue === "15") {
        currentDuration = 15;
        currentPrice = 49.00;
        currentPlanName = "Quick Chat";
        if (customDurationContainer) {
          customDurationContainer.style.display = "none";
          customDurationContainer.style.opacity = "0";
        }
        feeLabel.textContent = "15-Minute Triage Fee";
      } else if (durationValue === "30") {
        currentDuration = 30;
        currentPrice = 78.40;  
        currentPlanName = "Follow-Up Action";
        if (customDurationContainer) {
          customDurationContainer.style.display = "none";
          customDurationContainer.style.opacity = "0";
        }
        feeLabel.textContent = "30-Minute In-Depth Fee (20% Off)";
      } else if (durationValue === "custom") {
        currentPlanName = "Custom Pricing";
        if (customDurationContainer) {
          customDurationContainer.style.display = "block";
           
          setTimeout(() => customDurationContainer.style.opacity = "1", 10);
        }
        let mins = parseInt(customMinutesInput.value, 10) || 15;
        if (mins < 15) mins = 15;
        currentDuration = mins;
        currentPrice = (mins / 15) * 49.00;
        feeLabel.textContent = `${mins}-Minute Custom Fee`;
      }

      modalFeeAmount.textContent = `$${currentPrice.toFixed(2)} USD`;
      if (bookModalBtn) {
        bookModalBtn.textContent = `Book ${currentDuration}-Min Session`;
      }
    };

     
    durationBtns.forEach(btn => {
      btn.addEventListener("click", function(e) {
         
        const radio = this.querySelector('input[type="radio"]');
        if (radio && !radio.checked) {
          radio.checked = true;
          updatePriceDisplay();
        }
      });
    });

    if (customMinutesInput) {
      customMinutesInput.addEventListener("input", updatePriceDisplay);
      customMinutesInput.addEventListener("change", updatePriceDisplay);  
    }

     
    if (bookModalBtn) {
      bookModalBtn.addEventListener("click", () => {
        window.location.href = `calendar.html?lawyer=${encodeURIComponent(currentLawyerName)}&duration=${currentDuration}&price=${currentPrice.toFixed(2)}&planName=${encodeURIComponent(currentPlanName)}`;
      });
    }

     
    function resetModalState() {
        const targetRadio = document.querySelector(`input[name="duration"][value="${defaultPlanValue}"]`);
        if (targetRadio) {
            targetRadio.checked = true;
        }
        if (customMinutesInput) customMinutesInput.value = "45";
        updatePriceDisplay();
    }

  }

   
  const timeSlots = document.querySelectorAll(".time-slot:not(.disabled)");
  const confirmBtn = document.getElementById("confirmBookingBtn");
  const datePicker = document.getElementById("datePicker");
  const timezoneSelect = document.getElementById("timezoneSelect");
  const selectedTimeDisplay = document.getElementById("selectedTimeDisplay");

   
  if (datePicker) {
    const today = new Date().toISOString().split("T")[0];
    datePicker.setAttribute("min", today);
    datePicker.value = today;  
  }

   
  if (timeSlots.length > 0) {
    timeSlots.forEach((slot) => {
      slot.addEventListener("click", () => {
         
        timeSlots.forEach((s) => s.classList.remove("selected"));
         
        slot.classList.add("selected");

         
        if (selectedTimeDisplay) {
          const rawTime = slot.getAttribute("data-time");
          selectedTimeDisplay.textContent = formatTimezone(
            rawTime,
            timezoneSelect.value,
          );
        }

        if (confirmBtn) {
          confirmBtn.removeAttribute("disabled");
        }
      });
    });
  }

   
  if (timezoneSelect && selectedTimeDisplay && datePicker) {
    timezoneSelect.addEventListener("change", () => {
      const selectedSlot = document.querySelector(".time-slot.selected");
      if (selectedSlot) {
        const rawTime = selectedSlot.getAttribute("data-time");
        selectedTimeDisplay.textContent = formatTimezone(
          rawTime,
          timezoneSelect.value,
        );
      }
    });
  }

  function formatTimezone(timeString, tzValue) {
     
    const [time, modifier] = timeString.split(" ");
    let [hours, minutes] = time.split(":");
    hours = parseInt(hours, 10);

    if (hours === 12) hours = 0;
    if (modifier === "PM") hours += 12;

    let date = new Date();
    date.setHours(hours, parseInt(minutes, 10), 0);

    let offsetStr = "";
    if (tzValue === "US/Eastern") offsetStr = "EST";
    else if (tzValue === "Europe/London") offsetStr = "GMT";
    else offsetStr = "IST";

     
    return `${timeString} (${offsetStr})`;
  }

   
  const timerDisplay = document.getElementById("sessionTimer");
  if (timerDisplay) {
     
    let timeRemaining = 15 * 60;

    const updateTimer = () => {
      const minutes = Math.floor(timeRemaining / 60);
      let seconds = timeRemaining % 60;

       
      seconds = seconds < 10 ? "0" + seconds : seconds;

      timerDisplay.textContent = `${minutes}:${seconds}`;

      if (timeRemaining > 0) {
        timeRemaining--;
      } else {
        clearInterval(timerInterval);
        timerDisplay.textContent = "0:00";
        alert("Session reservation expired. Please select a time slot again.");
        window.location.reload();
      }
    };

     
    updateTimer();
    const timerInterval = setInterval(updateTimer, 1000);
  }

   
  if (confirmBtn) {
    confirmBtn.addEventListener("click", (e) => {
      e.preventDefault();

       
      const selectedSlot = document.querySelector(".time-slot.selected");
      if (!selectedSlot) {
        alert("Please select a time slot before confirming your booking.");
        return;
      }

       
      const emailInput = document.getElementById("bookingEmail");
      if (emailInput && !emailInput.value.trim()) {
        alert("Please fill in your email address to proceed with the booking.");
        emailInput.focus();
        return;
      } else if (emailInput && !emailInput.value.includes("@")) {
        alert("Please enter a valid email address containing '@'.");
        emailInput.focus();
        return;
      }

      const originalText = confirmBtn.textContent;
      confirmBtn.textContent = "Sending Email...";
      confirmBtn.style.opacity = "0.8";
      
       
      confirmBtn.disabled = true;

       
      setTimeout(() => {
        alert(`Email sent successfully to ${emailInput.value}!`);
        confirmBtn.textContent = "Processing Payment...";

         
        setTimeout(() => {
          confirmBtn.textContent = "Booking Confirmed! ✓";
          confirmBtn.style.backgroundColor = "#10b981";  

          setTimeout(() => {
            alert(
              "Your consultation has been booked successfully. Redirecting to home page.",
            );
            window.location.href = "index.html";
          }, 1000);
        }, 1500);
      }, 1000);  
    });
  }

   
  const urlParams = new URLSearchParams(window.location.search);
  const lawyerNameParam = urlParams.get('lawyer');
  const durationParam = urlParams.get('duration');
  const priceParam = urlParams.get('price');
  const planParam = urlParams.get('planName');
  
  if (lawyerNameParam) {
    const name1 = document.getElementById('dynamicLawyerName1');
    const name2 = document.getElementById('dynamicLawyerName2');
    if (name1) name1.textContent = lawyerNameParam;
    if (name2) name2.textContent = lawyerNameParam;
  }

  if (planParam) {
    const planRow = document.getElementById('planRow');
    const summaryPlan = document.getElementById('dynamicSummaryPlan');
    if (planRow) planRow.style.display = 'flex';
    if (summaryPlan) summaryPlan.textContent = planParam;
  }

  if (durationParam) {
    const headerDur = document.getElementById('dynamicHeaderDuration');
    const summaryDur = document.getElementById('dynamicSummaryDuration');
    const timerBox = document.getElementById('sessionTimer');  
    
    if (headerDur) headerDur.textContent = `Schedule ${durationParam}-Min Session`;
    if (summaryDur) summaryDur.textContent = `${durationParam} Minutes`;
  }

  if (priceParam) {
    const summaryPrice = document.getElementById('dynamicSummaryPrice');
    const confBtn = document.getElementById('confirmBookingBtn');
    
    if (summaryPrice) summaryPrice.textContent = `$${priceParam}`;
    if (confBtn) confBtn.textContent = `Confirm & Pay $${priceParam}`;
  }
});
