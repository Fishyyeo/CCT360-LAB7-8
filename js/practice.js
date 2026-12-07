// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

("Warm-up page is working");

// Task 1: Variables

const name = "Cattoro";
const city = "Toronto";
const isOpen = true;

let visit = 0;
visit = visit + 1;

console.log(`Welcome ${name} to ${city}. You have visited ${visit} times.`);

// Task 2: Function and if (ticketLabel)

function ticketLabel(age){
    if(age < 12){
        return "Child";
    } else if(age < 65){
        return "Adult";
    } else {
        return "Senior";
    }
}
    console.log(ticketLabel(8));
    console.log(ticketLabel(30));
    console.log(ticketLabel(70));

// Task 3: Array of places

const places = ["Toronto", "Vancouver", "Montreal", "Calgary", "Ottawa"];
console.log(`Places: ${places.length}`);
console.log(`First: ${places[0]}, Last: ${places[places.length - 1]}`);

for (const place of places) {
    console.log(place);
}

// Task 4: Array of objects

const items = [
  {id: 1, title: "Black Coffee", category: "Drinks", price: 4},
  {id: 2, title: "Blue Coffee", category: "Drinks", price: 60},
  {id: 3, title: "PurpleCoffee", category: "Drinks", price: 78},
  {id: 4, title: "Purple Coffee Pudding", category: "Snacks", price: 900},
];

for (const item of items) {
    console.log(`${item.title}: $${item.price}`);
}

// Task 5: Function with a loop (totalPrice)

function totalPrice(items){
    let total = 0;

    for (const item of items) {
        total = total + item.price;
    }
    return total;
}

    console.log(`Total price: $${totalprice(items)}`);
