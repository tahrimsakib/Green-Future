const CategoriesCont = document.getElementById("CategoriesCont");
const cardContainer = document.getElementById("cardContainer");
const mymodel = document.getElementById("my_modal_5");
const yourCart = document.getElementById("yourCart");

let addToCartBox = [];

const loadAllCard = () => {
  loading(true);
  fetch("https://openapi.programming-hero.com/api/plants")
    .then((res) => res.json())
    .then((data) => {
      //   console.log(data.plants);

      const alldata = data.plants;
      alldata.forEach((singleData) => {
        // console.log(singleData);
        cardContainer.innerHTML += `
        <div id="${singleData.id}"
         class="bg-white p-2 rounded-xl shadow-lg">
              <figure class=" rounded-xl w-fit">
                <img class="w-full h-48 object-cover rounded-xl" src="${singleData.image}" alt="${singleData.name}" 
              </figure>
              <h3 onclick="loadTreeDetails(${singleData.id})" class="font-semibold cursor-pointer text-base my-3">${singleData.name} </h3>
              <p class="text-gray-700 text-xs">
                ${singleData.description}
              </p>
              <div class="flex justify-between my-4">
                <div
                  class="bg-[#dcfce7] text-sm rounded-xl font-semibold text-green-800 px-3 py-1"
                >
                  ${singleData.category}
                </div>
                <p class="font-bold text-sm">৳ <span>${singleData.price}</span></p>
              </div>
              <button 
                class="addToCart w-full text-sm bg-green-700 text-white font-semibold rounded-2xl py-2 cursor-pointer hover:bg-green-800"
              >
                Add to Cart
              </button>
            </div>

        `;
      });
      loading(false);
    });
};

const loading = (load) => {
  if (load === true) {
    document.getElementById("loading").classList.remove("hidden");
    document.getElementById("cardContainer").classList.add("hidden");
  } else {
    document.getElementById("cardContainer").classList.remove("hidden");
    document.getElementById("loading").classList.add("hidden");
  }
};

const loadCatagories = () => {
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((data) => {
      const categories = data.categories;
      categories.forEach((category) => {
        CategoriesCont.innerHTML += `
             <div class=" ">
             <button id="${category.id} "
              class=" text-[#1F2937] font-normal text-sm px-1 hover:bg-green-700 w-full text-left py-2 rounded-lg cursor-pointer border border-gray-300 hover:text-white"
            >
              ${category.category_name}
            </button>
             </div>
            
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
  loading(true);
  fetch(`https://openapi.programming-hero.com/api/category/${cardId}`)
    .then((res) => res.json())
    .then((data) => {
      // console.log(data.plants)

      const plants = data.plants;
      cardContainer.innerHTML = "";

      plants.forEach((plant) => {
        // console.log(plant)
        cardContainer.innerHTML += `
        <div id='${plant.id}' class="bg-white p-2 rounded-xl shadow-lg">
              <figure class=" rounded-xl">
                <img class="w-full h-48 object-cover rounded-xl" src="${plant.image}" alt="${plant.name}" 
              </figure>
              <h3 onclick="loadTreeDetails(${plant.id})" class="font-semibold cursor-pointer text-base my-3">${plant.name} </h3>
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
                class="addToCart w-full text-sm bg-green-700 text-white font-semibold rounded-2xl py-2 cursor-pointer hover:bg-green-800"
              >
                Add to Cart
              </button>
            </div>
        `;
      });
      loading(false);
    });
};

const loadTreeDetails = (id) => {
  loading(true);
  fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
    .then((res) => res.json())
    .then((d) => showDetails(d.plants));
};

const showDetails = (de) => {
  console.log(de);

  const detailsBox = document.getElementById("details-cont");
  detailsBox.innerHTML = `
    <div class="space-y-2">
               <h1 class="font-semibold text-2xl">${de.name} </h1>
              <img class="w-full h-48 object-cover rounded-xl" src="${de.image} " alt="" />
              <p><span class="font-bold">Category: </span>${de.category}</p>
              <p><span class="font-bold">Price: </span>৳ <span>${de.price}</span></p>
              <p>
                <span class="font-bold">Description: </span> ${de.description}
              </p>
             </div>
    `;

  loading(false);
  document.getElementById("my_modal_5").showModal();
};

cardContainer.addEventListener("click", (e) => {
  if (e.target.innerText === "Add to Cart") {
    handlecart(e);
    // console.log(addToCartBox)
  }

  // console.log(e.target.classList)
});

const handlecart = (e) => {
  const name = e.target.parentNode.children[1].innerText;
  const tk = parseInt(
    e.target.parentNode.children[3].children[1].children[0].innerText
  );
  const id = e.target.parentNode.parentNode.id;

  const findItem = addToCartBox.find((item) => item.id === id);

  if (findItem) {
    findItem.quantity += 1;
  } else {
    addToCartBox.push({
      title: name,
      id: id,
      tk: tk,
      quantity: 1,
    });
  }

  // console.log(addToCartBox)
  showCart(addToCartBox);
};

const showCart = (addToCartBox) => {
  yourCart.innerHTML = "";

  yourCart.innerHTML += `<h2 class="font-semibold text-lg mb-2">Your Cart</h2>`;

  let totalTk = 0;

  addToCartBox.forEach((cart) => {
    const itemTotal = cart.tk * cart.quantity;
    totalTk += itemTotal;

    yourCart.innerHTML += `
     <div class="bg-[#f0fdf4] p-2 flex justify-between items-center mb-2">
              <div class="text-sm">
                <h4>${cart.title}</h4>
                <h4>
                  ৳ <span>${cart.tk}</span> <i class="fa-solid fa-xmark"></i> <span>${cart.quantity}</span>
                </h4>
              </div>
              <div onclick="deleteCart('${cart.id}')" class="text-red-700 cursor-pointer">
                <i class="fa-regular fa-circle-xmark"></i>
              </div>
            </div>
    `;
  });

  if (addToCartBox.length > 0) {
    yourCart.innerHTML += `
      <div class="border-t-2 border-gray-300 pt-2 mt-2">
        <div class="flex justify-between items-center font-semibold text-base">
          <span>Total:</span>
          <span>৳${totalTk}</span>
        </div>
      </div>
    `;
  }
};

const deleteCart = (cartId) => {
  addToCartBox = addToCartBox.filter((cart) => cart.id !== cartId);
  showCart(addToCartBox);
  // console.log(addToCartBox);
};

loadAllCard();
loadCatagories();
