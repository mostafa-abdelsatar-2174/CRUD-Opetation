const productNameInput = document.getElementById("title");
console.log("🚀 ~ productNameInput:", productNameInput);
const productPriceInput = document.getElementById("price");
console.log("🚀 ~ productPriceInput:", productPriceInput);
const productTaxesInput = document.getElementById("taxes");
console.log("🚀 ~ productTaxesInput:", productTaxesInput);
const productAdsInput = document.getElementById("ads");
console.log("🚀 ~ productAdsInput:", productAdsInput);
const productDiscountInput = document.getElementById("discount");
console.log("🚀 ~ productDiscountInput:", productDiscountInput);
const productTotalBtn = document.getElementById("total-Btn");
console.log("🚀 ~ productTotalBtn:", productTotalBtn);
const productCountInput = document.getElementById("count");
console.log("🚀 ~ productCountInput:", productCountInput);
const productCategoryInput = document.getElementById("category");
console.log("🚀 ~ productCategoryInput:", productCategoryInput);
const addProductBtn = document.getElementById("add-Btn");
console.log("🚀 ~ addProductBtn:", addProductBtn);
const productsTableBody = document.getElementById("table-body");
console.log("🚀 ~ productsTableBody:", productsTableBody);
const tableContainer = document.getElementById("table-container");
console.log("🚀 ~ tableContainer:", tableContainer);
const DeleteAllProductsBtn = document.getElementById("clear-all-products");
console.log("🚀 ~ DeleteAllProductsBtn:", DeleteAllProductsBtn);
const searchProductName = document.getElementById("products-search");
console.log("🚀 ~ searchProductName:", searchProductName);
const categoryFilter = document.getElementById("category-fillter");
console.log("🚀 ~ categoryFilter:", categoryFilter);
let currentIndex = null; // لتخزين رقم المنتج الجاري تحديثه
if (localStorage.getItem("AllProductsInString") == null) {
    var arrOfProducts = [];
    var index = 0;
}
else {
    var arrOfProducts = JSON.parse(localStorage.getItem("AllProductsInString"));
    var index = arrOfProducts.length > 0 ? Math.max(...arrOfProducts.map((p) => p.ProductID)) + 1 : 0;
    displayProducts(arrOfProducts);
}
if (localStorage.getItem("AllCategories") == null) {
    var arrOfCategories = [];
}
else {
    var arrOfCategories = JSON.parse(localStorage.getItem("AllCategories"));
    console.log("🚀 ~ arrOfCategories:", arrOfCategories);
    displayCategoryFilter();
    // displayProducts(arrOfProducts);
}
function TotalPrice(price, taxes, ads, discount) {
    const PriceBeforeDiscount = price + taxes + ads;
    const PriceAfterDiscount = Number((PriceBeforeDiscount * (1 - discount / 100)).toFixed(3));
    return PriceAfterDiscount;
}
function displayTotalPrice() {
    const total = TotalPrice(Number(productPriceInput.value), Number(productTaxesInput.value), Number(productAdsInput.value), Number(productDiscountInput.value));
    if (Number(productPriceInput.value) <= 0) {
        alert("Please enter the main price");
    }
    else if (total <= 0) {
        alert("Please enter valid prices");
    }
    else {
        productTotalBtn.innerHTML =
            productTotalBtn.innerHTML === "Calculate Total Price"
                ? `Total Price = ${total}`
                : "Calculate Total Price";
    }
}
productTotalBtn.onclick = displayTotalPrice;
function clearInputs() {
    productNameInput.value = "";
    productPriceInput.value = "";
    productTaxesInput.value = "";
    productAdsInput.value = "";
    productDiscountInput.value = "";
    productCountInput.value = "";
    productCategoryInput.value = "";
    productTotalBtn.innerHTML = "Calculate Total Price";
}
addProductBtn.addEventListener("click", () => {
    if (productNameInput.value === "" ||
        Number(productPriceInput.value) <= 0 ||
        TotalPrice(Number(productPriceInput.value), Number(productTaxesInput.value), Number(productAdsInput.value), Number(productDiscountInput.value)) <= 0 ||
        Number(productCountInput.value) <= 0 ||
        productCategoryInput.value === "") {
        alert("Please enter the right data");
        return;
    }
    const productDetails = {
        ProductID: currentIndex ?? index,
        ProductName: productNameInput.value,
        MainPrice: Number(productPriceInput.value),
        taxes: Number(productTaxesInput.value),
        ads: Number(productAdsInput.value),
        discount: Number(productDiscountInput.value),
        ProductTotalPrice: TotalPrice(Number(productPriceInput.value), Number(productTaxesInput.value), Number(productAdsInput.value), Number(productDiscountInput.value)),
        ProductCount: productCountInput.value,
        ProductCategory: productCategoryInput.value,
    };
    if (!arrOfCategories.includes(productCategoryInput.value)) {
        arrOfCategories.push(productCategoryInput.value);
        localStorage.setItem("AllCategories", JSON.stringify(arrOfCategories));
    }
    if (currentIndex !== null) {
        arrOfProducts[currentIndex] = productDetails;
        currentIndex = null;
        addProductBtn.innerHTML = "Add the product";
        addProductBtn.classList.replace("btn-outline-warning", "btn-outline-success");
    }
    else {
        arrOfProducts.push(productDetails);
        index++;
    }
    localStorage.setItem("AllProductsInString", JSON.stringify(arrOfProducts));
    displayProducts(arrOfProducts);
    displayCategoryFilter();
    clearInputs();
});
function displayProducts(arrOfProducts) {
    productsTableBody.innerHTML = "";
    arrOfProducts.forEach((product, i) => {
        const row = document.createElement("tr");
        row.innerHTML = `
      <td>${i}</td>
      <td>${product.ProductName}</td>
      <td>${product.ProductTotalPrice}</td>
      <td>${product.ProductCount}</td>
      <td>${product.ProductCategory}</td>
      <td class="bg-transparent border-end text-center"><button class="btn btn-success w-75 update-btn">Update</button></td>
      <td class="bg-transparent text-center"><button class="btn btn-danger w-75 delete-btn">Delete</button></td>
      `;
        const updateBtn = row.querySelector(".update-btn");
        console.log("🚀 ~ displayProducts ~ updateBtn:", updateBtn);
        const deleteBtn = row.querySelector(".delete-btn");
        console.log("🚀 ~ displayProducts ~ deleteBtn:", deleteBtn);
        updateBtn.addEventListener("click", () => UpdateProductNumber(i));
        deleteBtn.addEventListener("click", () => DeleteProductNumber(i));
        productsTableBody.appendChild(row);
    });
    DeleteAllProductsBtn.style.display = arrOfProducts.length > 0 ? "block" : "none";
}
function displayCategoryFilter() {
    categoryFilter.innerHTML = `<option value="all-category" class="" selected>__select the Category__</option>`;
    arrOfCategories.forEach((category) => {
        const theCategory = document.createElement("option");
        theCategory.value = category;
        theCategory.innerHTML = category;
        categoryFilter.appendChild(theCategory);
    });
    console.log("🚀 ~ displayProducts ~ arrOfCategories:", arrOfCategories);
}
function UpdateProductNumber(index) {
    const product = arrOfProducts[index];
    currentIndex = index;
    productNameInput.value = product.ProductName;
    productPriceInput.value = String(product.MainPrice);
    productTaxesInput.value = String(product.taxes);
    productAdsInput.value = String(product.ads);
    productDiscountInput.value = String(product.discount);
    productCountInput.value = product.ProductCount;
    productCategoryInput.value = product.ProductCategory;
    productTotalBtn.innerHTML = "Calculate Total Price";
    addProductBtn.innerHTML = "Update Product Details";
    addProductBtn.classList.replace("btn-outline-success", "btn-outline-warning");
}
function DeleteProductNumber(index) {
    arrOfProducts.splice(index, 1);
    localStorage.setItem("AllProductsInString", JSON.stringify(arrOfProducts));
    displayProducts(arrOfProducts);
}
DeleteAllProductsBtn.addEventListener("click", () => {
    localStorage.clear();
    arrOfProducts = [];
    arrOfCategories = [];
    index = 0;
    displayProducts(arrOfProducts);
    displayCategoryFilter();
    DeleteAllProductsBtn.style.display = "none";
});
searchProductName.addEventListener("input", () => {
    var arrOfSearchResults = [];
    let searchString = searchProductName.value.trim();
    if (searchString == "") {
        displayProducts(arrOfProducts);
    }
    else {
        for (let i = 0; i < arrOfProducts.length; i++) {
            if (arrOfProducts[i].ProductName.includes(searchString) == true) {
                arrOfSearchResults.push(arrOfProducts[i]);
            }
        }
        displayProducts(arrOfSearchResults);
    }
    displayCategoryFilter();
});
categoryFilter.addEventListener("change", () => {
    var choosenCategory = categoryFilter.value;
    var filterResult = [];
    if (choosenCategory == "all-category") {
        displayProducts(arrOfProducts);
    }
    else {
        for (let i = 0; i < arrOfProducts.length; i++) {
            if (arrOfProducts[i].ProductCategory == choosenCategory) {
                filterResult.push(arrOfProducts[i]);
            }
        }
        displayProducts(filterResult);
        // displayCategoryFilter();
    }
});
export {};
//# sourceMappingURL=Main.js.map