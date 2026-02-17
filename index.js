

let allProducts = [];

const loadingTrending = () => {
    fetch('https://fakestoreapi.com/products')
        .then(res => res.json())
        .then(data => {
            allProducts = data;   
            displayAllProducts(data);
            displayTrending(data);
           
            
            
        });
};

    const removeNavActive = () => {
    const navButtons = document.querySelectorAll(".nav-btn");

    navButtons.forEach(btn => {
        btn.classList.remove("text-blue-600");
        btn.classList.remove("font-bold");
    });
};

const handleNavClick = (element) => {
    removeNavActive();
    element.classList.add("text-blue-600");
    element.classList.add("font-bold");
};





const removeActive = () => {
    const lessonButtons = document.querySelectorAll(".lesson-btn");

    lessonButtons.forEach(btn => {
        btn.classList.remove("btn-primary");
        btn.classList.add("btn-outline");
    });
};



     const loadingProductDetails=async(id)=>{
        const url = `https://fakestoreapi.com/products/${id}`;
        // console.log(url);
        const res=await fetch(url);
        const wordDetail=await res.json();
        console.log(wordDetail);
        displayProductDetail(wordDetail);
        };


      const displayProductDetail=(prod)=>{
         
            const detailsBox=document.getElementById("details-container");
            detailsBox.innerHTML='';
          
        //    console.log (document.querySelector("#details-container"));
         
           
            productDetailsDiv=document.createElement('div');
            productDetailsDiv.innerHTML=`
            <div>
        <h2 class="text-2xl font-bold my-5">Title:  ${prod.title}</h2>
        <p class="text-xl my-5"><span class="text-2xl font-bold">Description: </span>${prod.description}</p>
         <div>
         <div class="text-2xl font-bold my-5">Price:${prod.price}</div>
          <div class="text-slate-700 font-semibold"><i class="fa-solid fa-star text-yellow-400 px-5 my-5"></i>${prod.rating.rate}(${prod.rating.count})</div>
         </div>
       <button class="btn btn-active btn-primary rounded py-5 px-5 text-2xl">Buy Now</button>
     </div>
            `
 detailsBox.appendChild(productDetailsDiv); 
            

            document.getElementById("word_modal").showModal();
        
        };
        
           
// "id": 1,
// "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
// "price": 109.95,
// "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
// "category": "men's clothing",
// "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
// "rating": {
// "rate": 3.9,
// "count": 120




// let allProducts = [];

// const loadingTrending=()=>{
//     const url=`https://fakestoreapi.com/products`;
//     fetch(url)    .then(res=>res.json())
//     .then(data=>displayTrending(data))
        
// };




const displayAllProducts=(products,btn)=>{
    const allProductsContainer=document.getElementById('products-container');
    allProductsContainer.innerHTML='';

      if(btn){
        removeActive();
        btn.classList.remove("btn-outline");
        btn.classList.add("btn-primary");
    }
   

    products.forEach(product => {
        
          const allProductsDiv=document.createElement('div');
    allProductsDiv.innerHTML=`
     <div class="card bg-base-100 w-96 h-full hover:shadow-2xl shadow-xl py-5 px-5">
  <figure>
    <img
      src="${product.image}"
      alt="Shoes" />
  </figure>
  <div class="card-body mt-10">
   <div class="flex justify-between">
     <h2 class="card-title bg-blue-200 w-1/2 px-3 rounded-xl">
      ${product.category}
        </h2>

        <div class="text-slate-700 font-semibold"><i class="fa-solid fa-star text-yellow-400 px-5"></i>${product.rating.rate}(${product.rating.count})</div>

   </div>
    <p>${product.title}</p>
   
    <div class="flex justify-between px-6  my-5">
        <button onclick="loadingProductDetails(${product.id})" class="btn btn-outline btn-primary rounded-xl"><i class="fa-regular fa-eye"></i>Details</button>
      
      <button class="btn btn-active btn-primary rounded-xl "><i class="fa-solid fa-cart-shopping"></i>Add</button>
    </div>
  </div>
</div>
          `;
    allProductsContainer.appendChild(allProductsDiv);
    });

  
//  removeActive();

};



const displayElectronics = (btn) => {

    removeActive();

      btn.classList.remove("btn-outline");
    btn.classList.add("btn-primary");

    const filtered = allProducts.filter(
        product => product.category === "electronics"
    );

    displayAllProducts(filtered);
};

const displayJewelery = (btn) => {

   removeActive();

      btn.classList.remove("btn-outline");
    btn.classList.add("btn-primary");

    const filtered = allProducts.filter(
        product => product.category === "jewelery"
    );
    displayAllProducts(filtered);
};

const displayMensClothing = (btn) => {

       removeActive();

      btn.classList.remove("btn-outline");
    btn.classList.add("btn-primary");

    const filtered = allProducts.filter(
        product => product.category === "men's clothing"
    );
    displayAllProducts(filtered);
};

const displayWomensClothing = (btn) => {

       removeActive();

      btn.classList.remove("btn-outline");
    btn.classList.add("btn-primary");

    const filtered = allProducts.filter(
        product => product.category === "women's clothing"
    );
    displayAllProducts(filtered);
};


// const displayElectronics=(prod)=>{ 
//     const electronicsContainer=document.getElementById('products-container');
//     const electronicsDiv=document.createElement('div');
//     electronicsDiv.innerHTML=`
//      <div class="card bg-base-100 w-96 h-full hover:shadow-2xl shadow-xl py-5 px-5">
//   <figure>
//     <img
//       src="${prod.image}"
//       alt="Shoes" />
//   </figure>
//   <div class="card-body mt-10">
//    <div class="flex justify-between">
//      <h2 class="card-title bg-blue-200 w-1/2 px-3 rounded-xl">
//       ${prod.category.electronics}
//         </h2>

//         <div class="text-slate-700 font-semibold"><i class="fa-solid fa-star text-yellow-400 px-5"></i>${prod.rating.rate}(${prod.rating.count})</div>

//    </div>
//     <p>${prod.title}</p>
//     <div class="flex justify-between px-6  my-5">
//         <button class="btn btn-outline btn-primary rounded-xl"><i class="fa-regular fa-eye"></i>Details</button>
      
//       <button class="btn btn-active btn-primary rounded-xl "><i class="fa-solid fa-cart-shopping"></i>Add</button>
//     </div>
//   </div>
// </div>

//     `;
//     electronicsContainer.appendChild(electronicsDiv);
//  }


// category
// : 
// "women's clothing"
// description
// : 
// "Note:The Jackets is US standard size, Please choose size as your usual wear Material: 100% Polyester; Detachable Liner Fabric: Warm Fleece. Detachable Functional Liner: Skin Friendly, Lightweigt and Warm.Stand Collar Liner jacket, keep you warm in cold weather. Zippered Pockets: 2 Zippered Hand Pockets, 2 Zippered Pockets on Chest (enough to keep cards or keys)and 1 Hidden Pocket Inside.Zippered Hand Pockets and Hidden Pocket keep your things secure. Humanized Design: Adjustable and Detachable Hood and Adjustable cuff to prevent the wind and water,for a comfortable fit. 3 in 1 Detachable Design provide more convenience, you can separate the coat and inner as needed, or wear it together. It is suitable for different season and help you adapt to different climates"
// id
// : 
// 15
// image
// : 
// "https://fakestoreapi.com/img/51Y5NI-I5jL._AC_UX679_t.png"
// price
// : 
// 56.99
// rating
// : 
// {rate: 2.6, count: 235}
// title
// : 
// "BIYLACLESEN Women's 3-in-1 Snowboard Jacket Winter Coats"
// [[Prototype]]
// : 


const displayTrending=(products)=>{

    const trendingContainer=document.getElementById('trending-container');
        trendingContainer.innerHTML="";

    products.forEach(product => {
        // console.log(product);
        // displayAllProducts(product);
       
        if(product.rating.rate >4.6){
            

          
    const trendingDiv=document.createElement('div');
    trendingDiv.innerHTML=`
          <div class="card bg-base-100 w-96 h-full hover:shadow-2xl shadow-xl py-5 px-5">
  <figure>
    <img
      src="${product.image}"
      alt="Shoes" />
  </figure>
  <div class="card-body mt-10">
   <div class="flex justify-between">
     <h2 class="card-title bg-blue-200 w-1/2 px-3 rounded-xl">
      ${product.category}
        </h2>

        <div class="text-slate-700 font-semibold"><i class="fa-solid fa-star text-yellow-400 px-5"></i>${product.rating.rate}(${product.rating.count})</div>

   </div>
    <p>${product.title}</p>
    <div class="flex justify-between px-6  my-5">
        <button onclick="loadingProductDetails(${product.id})" class="btn btn-outline btn-primary rounded-xl"><i class="fa-regular fa-eye"></i>Details</button>
      
      <button class="btn btn-active btn-primary rounded-xl "><i class="fa-solid fa-cart-shopping"></i>Add</button>
    </div>
  </div>
</div>
       
    `;
    trendingContainer.appendChild(trendingDiv);}
    });


  showHome();
    
}
loadingTrending();

const showHome = () => {
    document.getElementById("home-container").style.display = "block";
    document.getElementById("product-container").style.display = "none";
};

const showProducts = () => {
    document.getElementById("home-container").style.display = "none";
    document.getElementById("product-container").style.display = "block";
};
