const CategoriesCont = document.getElementById("CategoriesCont");

const loadCatagories = () => {
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((data) => {
      // console.log(data.categories[0].category_name)

      const categories = data.categories;
      categories.forEach((cat) => {
        // console.log(cat.category_name)

        CategoriesCont.innerHTML += `
             <button id="${cat.id} "
              class="text-[#1F2937] font-normal text-sm px-1 hover:bg-green-700 w-full text-left py-2 rounded-lg cursor-pointer hover:text-white"
            >
              ${cat.category_name}
            </button>
            
            `;
      });
    });
};

loadCatagories();
