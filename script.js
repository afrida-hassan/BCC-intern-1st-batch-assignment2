const input = document.getElementById("countryInput");
const button = document.getElementById("searchBtn");
const container = document.getElementById("cardsContainer");
const message = document.getElementById("message");

async function food(country) {
  if (!country) return;

  message.textContent = `Searching meals for "${country}"...`;
  container.innerHTML = "";

  try {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${country}`);
    const data = await response.json();
    const foods = data.meals;

    if (!foods) {
      message.textContent = `No meals found for "${country}"`;
      return;
    }

    message.textContent = ""; 

    foods.forEach(food => {
      const card = document.createElement("div");
      card.className = "bg-white rounded-xl shadow p-3 flex flex-col items-center hover:scale-105 transition";

      const img = document.createElement("img");
      img.src = food.strMealThumb;
      img.alt = food.strMeal;
      img.className = "w-full h-40 object-cover rounded-lg mb-2";

      const title = document.createElement("h3");
      title.textContent = food.strMeal;
      title.className = "font-semibold text-gray-800 text-center";

      card.appendChild(img);
      card.appendChild(title);
      container.appendChild(card);
    });

  } catch (err) {
    message.textContent = "Error fetching meals. Try again!";
    console.error(err);
  }
}


button.addEventListener("click", () => {
  const country = input.value.trim();
  food(country);
});

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const country = input.value.trim();
    food(country);
  }
});
