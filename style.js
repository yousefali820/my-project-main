let cartCount = 0;

function addToCart() {
  cartCount++;
  document.getElementById("cartCount").textContent = cartCount;
}
document.querySelectorAll('.product').forEach(product => {
  product.addEventListener('click', () => {
    product.classList.add('clicked');
    setTimeout(() => {
      product.classList.remove('clicked');
    }, 200);
  });
});