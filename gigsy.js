const dateInput = document.getElementById("gig-completiondate-form");
const formattedDisplay = document.getElementById("gig-completiondate-display");

dateInput.addEventListener("change", () => {
  if (!dateInput.value) {
    formattedDisplay.innerText = "";
    return;
  }

  const [year, month, day] = dateInput.value.split("-");
  const dateObj = new Date(Number(year), Number(month) - 1, Number(day));

  const weekday = dateObj.toLocaleDateString("en-GB", { weekday: "long" });
  formattedDisplay.innerText = `${weekday}, ${day}/${month}/${year}`;
});
