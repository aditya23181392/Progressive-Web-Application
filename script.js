if ('serviceWorker' in navigator) {

window.addEventListener('load', () => {

navigator.serviceWorker
.register('service-worker.js')
.then(() => {
console.log("Service Worker Registered");
});

});
}

const buttons =
document.querySelectorAll("button");

buttons.forEach(btn => {

btn.addEventListener("click", () => {

alert("Product Added To Cart");

});

});