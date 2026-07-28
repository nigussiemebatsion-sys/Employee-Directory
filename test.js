document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.querySelector('.search-employee');
  const searchBtn = document.querySelector('.search-btn');
  const employees = document.querySelectorAll('.employee');

  function filterEmployees() {
    const query = searchInput.value.trim().toLowerCase();

    employees.forEach(emp => {
      const nameEl = emp.querySelector('p b')?.parentElement;
      const name = nameEl ? nameEl.textContent.toLowerCase() : '';

      if (name.includes(query)) {
        emp.classList.remove('hidden');
      } else {
        emp.classList.add('hidden');
      }
    });
  }

  searchBtn.addEventListener('click', filterEmployees);
  searchInput.addEventListener('input', filterEmployees);
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') filterEmployees();
  });
});
// Dark mode button
var darkModeButton = document.querySelector(".dark-mode-btn");

darkModeButton.addEventListener("click", function() {
  // toggle() adds the class if it's missing, removes it if it's there
  document.body.classList.toggle("dark");
});