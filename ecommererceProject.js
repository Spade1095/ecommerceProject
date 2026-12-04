const items = [
    { name: "Green Bananas", price: 1.99,id:0 ,catagory: ["Normal"], image: "./img/greenBananas.jpg", stock: 10 },
    { name: "Yellow Bananas", price: 2.29,id:1 ,catagory: ["Normal"], image: "./img/yellowBananas.jpg" , stock: 10 },
    { name: "Ripe Bananas with Spots", price: 1.49,id:2 ,catagory: ["Normal"], image: "./img/bananaSpot.jpg", stock: 10 },
    { name: "Overripe/Baking Bananas", price: 1.29,id:3 ,catagory: ["Normal"], image: "./img/overripeBanana.jpg", stock: 10 },
    { name: "Baby Bananas", price: 2.99,id:4 ,catagory: ["Exotic"], image: "./img/babyBanana.jpg", stock: 10 },
    { name: "Red Bananas", price: 3.49,id:5 ,catagory: ["Exotic"], image: "./img/redBanana.jpg", stock: 10 },
    { name: "Plantains / Green Cooking Bananas", price: 2.49,id:6 ,catagory: ["Exotic"], image: "./img/plantains.jpg", stock: 10 },
    { name: "Organic Yellow Bananas", price: 2.89,id:7 ,catagory: ["Organic"], image: "./img/organicBanana.jpg", stock: 10 },
    { name: "Single Large Yellow Banana", price: 0.59,id:8 ,catagory: ["Special"], image: "./img/largeBanana.jpg", stock: 10 },
    { name: "Single Green Banana", price: 0.49,id:9 ,catagory: ["Special"], image: "./img/singleGreenBanana.jpg", stock: 10 },
    { name: "Manzano Apple Bananas", price: 3.19,id:10 ,catagory: ["Exotic"], image: "./img/manzanoBanana.jpg", stock: 10 },
    { name: "Frozen Banana Chunks", price: 3.99,id:11 ,catagory: ["Special"], image: "./img/bananaChuncks.jpg", stock: 10 },
    { name: "Blue Java Ice Cream Bananas", price: 4.49,id:12 ,catagory: ["Exotic"], image: "./img/blueBanana.jpg", stock: 10 },
    { name: "Slightly Underripe Bananas", price: 2.59,id:13 ,catagory: ["Normal"], image: "./img/slightlyUnripeBanana.jpg", stock: 10 },
    { name: "Ultra-Ripe Sweet Bananas", price: 1.19,id:14 ,catagory: ["Normal"], image: "./img/sweetBanana.jpg", stock: 10 },
    { name: "Bulk Box of Bananas", price: 8.99,id:15 ,catagory: ["Normal"], image: "./img/bananaBox.jpg", stock: 10 },
    { name: "Mini Organic Bananas", price: 3.29,id:16 ,catagory: ["Organic"], image: "./img/miniOrgBanana.webp", stock: 10 },
    { name: "Half-Ripe Bananas", price: 1.89,id:17 ,catagory: ["Normal"], image: "./img/halfRipeBanana.jpg", stock: 10 },
    { name: "Ripe Bananas", price: 4.99,id:18 ,catagory: ["Normal"], image: "./img/ripeBanana.jpg", stock: 10 },
    { name: "Dehydrated Banana Chips", price: 2.79,id:19 ,catagory: ["Special"], image: "./img/bananaChips.jpg", stock: 10 }
];
const codes =["JustinSmells", "Mosekova", "Kachow","RickieDaBest"];
const codeAmounts = {
    JustinSmells: 0.85,
    Mosekova:1.5,
    Kachow:0.85,
    RickieDaBest:1.1
};
let cart ={};
let stuffInCart=[];
let codeActive = false;
function addCart(add){
if (add.stock>0){
    if(cart[`${add.name}`]){
            cart[add.name].count++
    }else{
            cart[add.name] = add
            cart[add.name]["count"] = 1
            stuffInCart.push(add.name);
        }
    items[add.id].stock = add.stock - 1
    }else{
        const outPop = document.querySelector("div.outPop");
        outPop.style.display = "flex"
        //close out of stock btn
    const outBtn = document.querySelector("#outClose");
    outBtn.addEventListener("click", function(){
    const outPop = document.querySelector("div.outPop");
    outPop.style.display = "none"
    console.log("test")
})
        return false

}
}
// addCart(items[1])

function removeCart(remove){
    if(cart[`${remove.name}`]){
            cart[remove.name].count = cart[remove.name].count - 1
    }
    if(cart[remove.name].count === 0){
    let loc = stuffInCart.indexOf(remove.name) //find where in list it is 
        if(loc !== -1){ //check if u found it
            stuffInCart.splice(loc, 1)
        }
        delete cart[remove.name] //remove it from cart so it no 0
    }
    items[remove.id].stock = remove.stock + 1
    };

// cart = removeCart(cart, ["Oats"])
// console.log(cart)

function findTotal(){
    let total = 0
    for(let i=0; i<stuffInCart.length; i++){
        total = total + cart[stuffInCart[i]].price * cart[stuffInCart[i]].count
    }
    if(codeActive){
        total = total * codeAmounts[codeActive]; //apply code and round to 2 decimals
    }
    return total
}
// console.log(findTotal(cart))

function filter(filter){
    let filteredItems = []
    for(let i=0; i<items.length; i++){
        if(items[i].catagory.includes(filter)){
            filteredItems.push(items[i])
        }
    }
    return filteredItems
}

// console.log(filter("Fruit"))

function applyCode(input){
    if(codes.some(item => item === input) && codeActive === false){ //if in coupon list
        codeActive = input; 
    }else{
        console.log("Invalid Code");
        return false
    }
    updateRecipt();
}
// applyCode("oiwerhtio")
// console.log(codeActive)
function removeCode(){codeActive = false}
//finish this
function cartToText(input){
 const str = input.name +" "+input.price + " "+input.count +"x"
    return str
};
//html stuff

function inject(item,num,con) {
  const container = document.querySelector(con);
  container.insertAdjacentHTML(
    "beforeend",
`    <div class ="card" data-item="${num}" data-category="${item.catagory}">
        <div clas="cardContainer">
        <img class ="card-img"src="${item.image}" alt="img of item">
        </div>
        <h2 class = "card-header">${item.name}</h2>

        <h3 class = "card-price"> Price:${item.price} </h3>
       
        <button class = "card-btn">Add to Cart</button>

    </div>`,
  );
};
function injectList(item,num,con) {
    const container = document.querySelector(con);
    container.insertAdjacentHTML(
        "beforeend",
        ` 
        <div class = "recieptText" data-item="${num}">
        <p> ${item}</p>
        <button class = "cart-btn">Remove From Cart</button>
        </div>
        `
    );
};

function updateRecipt(num){
    document.querySelector("#cartReceipt").innerHTML = ""; //clear
    for (let i = 0; i < stuffInCart.length; i++) {
        injectList(cartToText(cart[stuffInCart[i]]), cart[stuffInCart[i]].id,"#cartReceipt"); //add the p tags
    }
    let cartButtons = document.querySelectorAll("#cartReceipt button.cart-btn"); //add event listeners for remove
    cartButtons.forEach((buttons) =>
    buttons.addEventListener("click", function (event) {
    let id = event.target.closest(".recieptText").getAttribute("data-item");
    removeCart(items[id]);
    updateRecipt(id);
    // console.log(cart);
  }),
);
//do total
    const totalP = document.querySelector("#total");
    console.log(findTotal());
    totalP.innerHTML = "Total:"+ findTotal().toFixed(2);
    // totalP.innerHTML = `Total: ${findTotal()}`;
}
function filterByCat(category) {
  document.querySelectorAll(".card").forEach((card) => {
    let cardCat = card.getAttribute("data-category");
    if (cardCat === category || category === "All") {
      card.style.display = "flex";
    } else {
      card.style.display = "none";
    }
  });
}
//make cards
for (let i = 0; i < items.length; i++){
    inject(items[i],i,"#items")
}

//give button on cards add to cart
const buttons = document.querySelectorAll("button.card-btn");
buttons.forEach((button) =>
  button.addEventListener("click", function (event) {
    const id = event.target.closest(".card").getAttribute("data-item");
    addCart(items[id]);
    updateRecipt(id);
    // console.log(cart);
  }),
);

//remove from cart btns

//open cart
const cartBtn = document.querySelector("#open");
const popUp = document.querySelector("div.pop");
// const reciet = document.querySelector("#reciet");
cartBtn.addEventListener("click", function () {
    popUp.style.display = "flex";
    updateRecipt();
});

  //close cart
const cartBtnClose = document.querySelector("#close");
cartBtnClose.addEventListener("click", function(){
    popUp.style.display = "none";
})

//coupon code btn
document.querySelector("form").addEventListener("submit", function(event){
        event.preventDefault();
        console.log("submitted");
        let x = document.querySelector("#coupon");
        applyCode(x.value.trim());
        x.value = ""
});
//remove code btn
const removeCodeBtn = document.querySelector("#remove-btn");
removeCodeBtn.addEventListener("click", function(){
    removeCode();
    updateRecipt();
});



//fliter btns
const catBtn = document.querySelectorAll("button.cat-btn");
catBtn.forEach((button) =>
    button.addEventListener("click",function(event){
        const cat = event.currentTarget.getAttribute("data-item");
        filterByCat(cat)
    }),
);





