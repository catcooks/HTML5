export default function initTheme(Log) {
  console.log(Log);
  const toggleButton = document.getElementById("theme");
  toggleButton.addEventListener("change", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");

    if (currentTheme === "dark") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  });
}
