
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".admin-card button");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const section = button.closest(".admin-card");
      const title = section.querySelector("h3").textContent;

      alert(
        title + "\n\nEsta sección se conectará a Firebase para guardar y administrar los datos."
      );
    });
  });

  console.log("Panel MELY-DIAMOND cargado 💜");
});
