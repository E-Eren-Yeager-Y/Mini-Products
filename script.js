let allData = [];
async function getData() {
    document.querySelector(".loader").style.display = "flex";

    const res = await fetch("./obj.json");
    allData = await res.json();

    displayData(allData);

    document.querySelector(".loader").style.display = "none";
}
function displayData(data) {
    const wrapperBox = document.querySelector(".cards")
    wrapperBox.innerHTML = "";

    data.forEach((item) => {
        const wrapperItem = document.createElement("div");
        wrapperItem.setAttribute("class", "item-wrapper")
        wrapperItem.innerHTML = `
        <div class="item-wrapper-img">
            <img src=${item.image} alt=""> 
        </div>
        <div class="prise">
            <h1>$${item.price}</h1>
            <del>$${item.old_price}</del>
        </div>
        <div class="description">
            <p>${item.description}</p>
        </div>
        <div class="other">
            <div class="no-title">
            
            <button class="rating-btn">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                    <path d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z"></path>
                </svg>
                ${item.rating}
            </button>
            |
            <p class="sold">Sold ${item.sold}</p>
            </div>
            <button class="buy"><img src="./imgs/baske.svg" alt=""></button>
        </div>
        `
        wrapperBox.append(wrapperItem)

    });
}
function sortLowHigh() {
    const low = document.querySelector(".low input").checked;
    const high = document.querySelector(".high input").checked;

    let sorted = [...allData];

    if (low) {
        sorted.sort((a, b) => a.price - b.price); // arzon -> qimmat
    }
    if (high) {
        sorted.sort((a, b) => b.price - a.price); // qimmat -> arzon
    }

    displayData(sorted);
}

function filterByPrice() {
    const inputs = document.querySelectorAll(".price-to input");
    const min = parseFloat(inputs[0].value) || 0;
    const max = parseFloat(inputs[1].value) || Infinity;

    const filtered = allData.filter(item => item.price >= min && item.price <= max);
    displayData(filtered);
}

// EVENTLAR
document.querySelector(".low input").addEventListener("change", () => {
    document.querySelector(".high input").checked = false; // faqat bittasi ishlasin
    sortLowHigh();
});
document.querySelector(".high input").addEventListener("change", () => {
    document.querySelector(".low input").checked = false;
    sortLowHigh();
});

document.querySelectorAll(".price-to input").forEach(inp => {
    inp.addEventListener("input", filterByPrice);
});
getData()
