
function addToCart(product) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existing = cart.find(item => item.name === product.name);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  // Cập nhật ngay số lượng hiển thị giỏ hàng (nếu có phần hiển thị)
  updateCartCount();

  alert("🛒 Đã thêm sản phẩm vào giỏ hàng!");
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  // Nếu có icon giỏ hàng kèm số lượng, cập nhật tại đây
  const cartIcon = document.querySelector(".inner-left a[href='giohang.html'] p");
  if (cartIcon) cartIcon.innerText = `Giỏ hàng (${count})`;
}

document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".item .btn-2");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".item");
      const name = item.querySelector("p").innerText;
      const priceText = item.querySelector("h4").innerText;
      const price = parseInt(priceText.replace(/\D/g, ""));
      const img = item.querySelector("img").getAttribute("src");
      const product = { name, price, img };
      addToCart(product);
    });
  });

  updateCartCount();
});

