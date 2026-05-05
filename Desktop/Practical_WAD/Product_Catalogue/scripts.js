const products = [
    {img:"https://via.placeholder.com/80",name:"Wireless Headphone",price: 7999, desc:"Noise Cancelling Headphones"},
    {img:"https://via.placeholder.com/80",name:"Smart Watch",price: 14999, desc:"Fitness Tracker with Heart Rate Monitor"},
    {img:"https://via.placeholder.com/80",name:"Bluetooth Speaker",price: 4999, desc:"Portable Wireless Speaker"},
    {img:"https://via.placeholder.com/80",name:"Gaming Laptop",price: 89999, desc:"High-Performance Gaming Laptop"},
    {img:"https://via.placeholder.com/80",name:"Smartphone",price: 29999, desc:"Latest Model with Advanced Features"}
]

const rowsperPage = 10;
let currentPage = 1;
const tableBody = document.getElementById("tableBody");
const paginationDiv = document.getElementById("pagination");

function displayFunction(page){
    tableBody.innerHTML = "";
    const start = (page-1)*rowsperPage;
    const end = start + rowsperPage;
    const paginatedItems = products.slice(start, end);

    paginatedItems.forEach(product => {
        let row = `<tr>
        <td> <img src="${product.img}"></td>
        <td>${product.name}</td>
        <td>${product.price}</td>
        <td>${product.desc}</td>
        </tr>`

        tableBody.innerHTML += row;
    })
}

function setupPagination() {
    paginationDiv.innerHTML = "";
    const pageCount = Math.ceil(products.length/ rowsperPage);

    for(let i=1; i <= pageCount; i++) {
        let btn = document.createElement("button");
        btn.innerText = i;

        btn.addEventListener("click", () => {
            currentPage = i;
            displayFunction(currentPage);
        })

        paginationDiv.appendChild(btn);

    }

}

displayFunction(currentPage);   
setupPagination();
