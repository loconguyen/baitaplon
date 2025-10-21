
  function renderCart() {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      const list = document.getElementById("cart-list");
      const totalEl = document.getElementById("cart-total");
      list.innerHTML = "";
      let total = 0;

      if (cart.length === 0) {
        list.innerHTML = "<p>🛒 Giỏ hàng của bạn đang trống.</p>";
        totalEl.textContent = "0 ₫";
        return;
      }

      cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        list.innerHTML += `
          <div class="row align-items-center py-3 border-bottom">
            <div class="col-6 d-flex align-items-center">
              <img src="${item.img}" alt="${item.name}" style="width:80px;height:auto;margin-right:15px;">
              <div>
                <p class="mb-1 font-weight-bold">${item.name}</p>
                <span class="text-danger font-weight-bold">${item.price.toLocaleString()} ₫</span>
                <div class="mt-2">
                  <a href="#" class="text-dark" onclick="removeItem(${index})">
                    <i class="fa-solid fa-xmark"></i> Xóa
                  </a>
                </div>
              </div>
            </div>
            <div class="col-2 text-center text-danger font-weight-bold">${item.price.toLocaleString()} ₫</div>
            <div class="col-2 text-center">
              <select class="form-control w-50 m-auto" onchange="updateQuantity(${index}, this.value)">
                ${[1, 2, 3, 4, 5].map(n => `<option ${n === item.quantity ? 'selected' : ''}>${n}</option>`).join("")}
              </select>
            </div>
            <div class="col-2 text-center text-danger font-weight-bold">${itemTotal.toLocaleString()} ₫</div>
          </div>
        `;
      });

      totalEl.textContent = total.toLocaleString() + " ₫";
    }

    function removeItem(index) {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
    }

    function updateQuantity(index, quantity) {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart[index].quantity = Number(quantity);
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
    }

    // Tự động cập nhật khi quay lại hoặc có thay đổi từ tab khác
    window.addEventListener("storage", renderCart);
    document.addEventListener("DOMContentLoaded", renderCart);
  
  // Hàm thêm sản phẩm
  const buttons = document.querySelectorAll(".btn-2");
  buttons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const item = btn.closest(".item");
      const name = item.querySelector("p").innerText;
      const price = item.querySelector("h4").innerText.split(" ")[0];
      const img = item.querySelector("img").src;

      // Lấy dữ liệu cũ từ localStorage (nếu có)
      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      // Kiểm tra xem sản phẩm đã có trong giỏ chưa
      const existing = cart.find((p) => p.name === name);
      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({ name, price, img, quantity: 1 });
      }

      // Lưu lại vào localStorage
      localStorage.setItem("cart", JSON.stringify(cart));

      // Thông báo
      alert("✅ Đã thêm vào giỏ hàng!");
    });
  });
  window.addEventListener("storage", renderCart);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) renderCart(); // Khi người dùng quay lại tab này
  });
