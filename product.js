const container = document.getElementById('container');
const img = document.getElementById('productImage');

container.addEventListener('mousemove', function (e) {
  const rect = container.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const xPercent = (x / container.clientWidth) * 100;
  const yPercent = (y / container.clientHeight) * 100;

  img.style.transformOrigin = `${xPercent}% ${yPercent}%`;
});

container.addEventListener('mouseleave', function () {
  img.style.transformOrigin = 'center center';
  img.style.transform = 'scale(1)';
});

container.addEventListener('mouseenter', function () {
  img.style.transform = 'scale(2)';
});



function increase() {
      let input = document.getElementById('quantity');
      input.value = parseInt(input.value) + 1;
    }



    function decrease() {
      let input = document.getElementById('quantity');
      if (parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
      }
    }

    

    function addToCart() {
      let qty = document.getElementById('quantity').value;
      alert("تم إضافة " + qty + " قطعة للسلة ✅");
    }