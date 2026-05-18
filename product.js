// Product data array (id, name, description, price, image, ...)
const products = [
  {
    id: 1,
    name: "Ensure Vanilla Milk",
    desc: "Powder 400g",
    price: 2884,
    oldPrice: 3135,
    discount: "-8%",
    image: "image/card1.avif"
  },
  {
    id: 2,
    name: "Ultra-Long Bluetooth",
    desc: "Blue tooth 5.2",
    price: 2000,
    oldPrice: 2500,
    discount: "-8%",
    image: "image/card2.avif"
  },
  {
    id: 3,
    name: "Bluetooth",
    desc: "bluetooth 6.6",
    price: 3000,
    oldPrice: 4000,
    discount: "-10%",
    image: "image/card3.avif"
  },
  {
    id: 4,
    name: "Liption",
    desc: "liption 900g",
    price: 2000,
    oldPrice: 2100,
    discount: "-8%",
    image: "image/card4.avif"
  },
  {
    id: 5,
    name: "Meclay",
    desc: "Meclay 400ml",
    price: 1200,
    oldPrice: 1500,
    discount: "-8%",
    image: "image/card5.avif"
  },
  {
    id: 6,
    name: "Nestle Every day",
    desc: "Powder 800g",
    price: 1800,
    oldPrice: 2500,
    discount: "-8%",
    image: "image/card6.avif"
  }
];

function getProductById(id) {
  return products.find(p => p.id === id);
}

function renderProduct() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  const product = getProductById(id);
  if (!product) {
    document.getElementById('product-detail').innerHTML = '<div class="alert alert-danger">Product not found.</div>';
    return;
  }
  document.getElementById('product-detail').innerHTML = `
    <div class="row g-4">
      <div class="col-md-5">
        <div class="border rounded p-3 bg-white">
          <img src="${product.image}" class="img-fluid rounded mx-auto d-block" alt="${product.name}">
        </div>
      </div>
      <div class="col-md-4">
        <div class="mb-2">
          <span class="badge bg-warning text-dark" style="font-size:1rem;vertical-align:middle;">${product.name}</span>
          <span class="ms-2 small text-secondary">Ends in <span style="color:#b00">01:6:11</span></span>
          <span class="float-end small text-secondary"><b>570 Sold</b></span>
        </div>
        <h3 class="fw-bold mt-2 mb-1">${product.name}</h3>
        <div class="mb-2">
          <span style="color:#8a9a00;font-size:1.3rem;">
            <i class="fa fa-star"></i> <i class="fa fa-star"></i> <i class="fa fa-star"></i> <i class="fa fa-star"></i> <i class="fa fa-star"></i>
          </span>
          <span class="ms-2 text-primary">Ratings 782</span>
        </div>
        <div class="mb-2">
          <span class="text-muted">Brand:</span>
          <a href="#" class="text-primary">Meclay</a> |
          <a href="#" class="text-primary">Meclay 400ml</a>
          <span class="ms-2 text-success">Free Shipping</span>
        </div>
        <div class="mb-2">${product.desc}</div>
        <div class="mb-2">
          <span class="fs-4 fw-bold text-dark">Rs.${product.price}</span>
          <span class="text-decoration-line-through text-muted ms-2">Rs.${product.oldPrice}</span>
          <span class="text-success ms-2">${product.discount}</span>
        </div>
        <div class="mb-3">
          <button class="btn btn-danger me-2">Add to Cart</button>
          <button class="btn" style="background:#8a9a00;color:#fff;">Buy Now</button>
        </div>
      </div>
      <div class="col-md-3">
        <div class="border rounded p-3 bg-white mb-3">
          <div class="mb-2"><b>Standard Delivery</b> <span class="float-end">FREE</span></div>
          <div class="mb-2">Standard Collection Point <span class="float-end">Rs. 30</span></div>
          <div class="mb-2"><i class="fa fa-money-check-alt"></i> Cash on Delivery Available</div>
        </div>
        <div class="border rounded p-3 bg-white mb-3">
          <div class="mb-2"><b>Return & Warranty</b></div>
          <div class="mb-2"><i class="fa fa-undo"></i> 14 days easy return</div>
          <div class="mb-2"><i class="fa fa-shield-alt"></i> Warranty not available</div>
        </div>
        <div class="border rounded p-3 bg-white text-center">
          <img src="https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=https://draz.pk/app" alt="QR" class="mb-2">
          <div class="small">Download app to enjoy exclusive discounts!</div>
          <div class="small text-muted">Scan with mobile</div>
        </div>
      </div>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', function() {
  if (document.getElementById('product-detail')) {
    renderProduct();
  }
});
// login signup**************************************************************************
   function showSignupTab() {
      // You can implement signup modal/tab switch here
      // For now, just switch to Phone tab
      var tab = document.querySelector('#phone-tab');
      if(tab) tab.click();
    }
    function togglePassword() {
      var input = document.getElementById('loginPasswordInput');
      var icon = document.getElementById('eyeIcon');
      if(input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
      } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
      }
    }
    function togglePhonePassword() {
      var input = document.getElementById('phonePasswordInput');
      var icon = document.getElementById('eyeIconPhone');
      if(input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
      } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
      }
    }
