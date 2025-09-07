const CategoriesCont = document.getElementById("CategoriesCont");
const cardContainer = document.getElementById("cardContainer");

const loadCatagories = () => {
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((data) => {
      // console.log(data.categories[0].category_name)

      const categories = data.categories;
      categories.forEach((category) => {
        // console.log(cat.category_name)

        CategoriesCont.innerHTML += `
             <button id="${category.id} "
              class="text-[#1F2937] font-normal text-sm px-1 hover:bg-green-700 w-full text-left py-2 rounded-lg cursor-pointer hover:text-white"
            >
              ${category.category_name}
            </button>
            
            `;
      });

      CategoriesCont.addEventListener("click", (e) => {
        const allbutton = document.querySelectorAll("button");
        allbutton.forEach((button) => {
          button.classList.remove("bg-green-700");
        });

        if (e.target.localName === "button") {
          e.target.classList.add("bg-green-700");
          loadCard(e.target.id);
        }
      });
    });
};

const loadCard = (cardId) => {
  fetch(`https://openapi.programming-hero.com/api/category/${cardId}`)
    .then((res) => res.json())
    .then((data) => {
      // console.log(data.plants)

      const plants = data.plants;
      cardContainer.innerHTML = "";

      plants.forEach((plant) => {
        cardContainer.innerHTML += `
        <div class="bg-white p-4 rounded-xl">
              <figure class="bg-gray-200 rounded-xl">
                ${plant.image}
              </figure>
              <h3 class="font-semibold text-base my-3">${plant.name} </h3>
              <p class="text-gray-700 text-xs">
                ${plant.description}
              </p>
              <div class="flex justify-between my-4">
                <div
                  class="bg-[#dcfce7] text-sm rounded-xl font-semibold text-green-800 px-3 py-1"
                >
                  ${plant.category}
                </div>
                <p class="font-bold text-sm">৳ <span>${plant.price}</span></p>
              </div>
              <button
                class="w-full text-sm bg-[#15803d] text-white font-semibold rounded-2xl py-2 cursor-pointer hover:bg-green-900"
              >
                Add to Cart
              </button>
            </div>
        `;
      });
    });
};

loadCatagories();
