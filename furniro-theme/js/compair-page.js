"use strict"; import { addingProductOnPage as o } from "./product-on-page.js"; import { workingKey as i, closeSelections as r } from "./selection.js"; function s(d, i) { var a = document.querySelectorAll(d); a.forEach(function (t, p) { t.onclick = function () { var o = document.querySelectorAll(".products-description > div"); o[p + 1].remove(); var r = document.querySelectorAll(`.products-description__description div:nth-child(${p + 1})`); r.forEach(function (o) { o.remove() }); var c = document.querySelectorAll(i); c[p].parentElement.remove(); t.parentElement.remove(); a = document.querySelectorAll(".compair-products__product--close"); s(d, i); e() } }) } s(".compair-products .compair-products__product--close", ".compair-products-mobile .compair-products__product--close"); s(".compair-products-mobile .compair-products__product--close", ".compair-products .compair-products__product--close"); var c = document.querySelectorAll(".chooseProductBut"); var t = document.querySelectorAll(".compair-products__add-product--menu"); c.forEach(function (o) { o.onclick = function (o) { o.stopPropagation(); t.forEach(function (o) { if (o.style.display == "none") { o.style.display = "block" } else { o.style.display = "none"; r(".compair-products__add-product--menu p", t) } }) } }); window.addEventListener("click", function () { t.forEach(function (o) { o.style.display = "none"; r(".compair-products__add-product--menu p", t) }) }); var p = document.querySelectorAll(".compair-products__add-product--menu p"); var d; function a() { d = window.innerWidth } a(); window.addEventListener("resize", function () { a(); e() }); function e() { function r(r) { c.forEach(function (o) { o.parentElement.style.display = r }) } function o(o) { if (document.querySelectorAll(".compair-products .compair-products__product").length >= o) { r("none") } else { r("block") } } if (d > 721) { o(3) } else { o(2) } } p.forEach(function (p) {
  p.onclick = function () {
    function r(o, r) { var c = document.querySelectorAll(r); c[c.length - 1].insertAdjacentHTML("afterend", o) } function o(o, r, c, t, p, d, i, a, s, e, u, n, m, v, g, _, l, f, y, h, W, b, T) { var B = [r, c, t, p, d, i, a, s, e, u, n, m, v, g, _, l, f, y, h, W, b, T]; var C = document.querySelectorAll(".products-description > div"); C[C.length - 1].insertAdjacentHTML("afterend", o); var I = document.querySelectorAll(".products-description__description"); for (var G = 0; G < I.length; G++) { var L = document.createElement("div"); I[G].appendChild(L); var P = document.createElement("p"); P.textContent = B[G]; L.appendChild(P) } } if (p.textContent == "  Asgaard sofa  ") {
      function c(o) {
        r(`<div class="compair-products__product">

            <div class="compair-products__product--close">
              <img src="img/Close2.svg" alt="">
            </div>

            <div class="compair-products__product--img">

              <img src="img/sofa5-medium.png">

            </div>

            <div class="compair-products__product--name">

              <h6> Asgaard sofa </h6>

            </div>

            <div class="compair-products__product--price">

              <p> Rs.250,000.00 </p>

            </div>

            <div class="compair-products__product--score">

              <div>

                <span> 4.7 </span>

                <img src="img/star.svg">

                <img src="img/star.svg">

                <img src="img/star.svg">

                <img src="img/star.svg">

                <img src="img/half-star.svg">

              </div>

              <div>

                <span> 204 Review </span>

              </div>

            </div>

          </div>`, o)
      } c(".compair-products .compair-products__product"); c(".compair-products-mobile .compair-products__product"); o(`<div>

          <div>

            <p> 1 sectional sofa </p>

            <p> TFCBLIGRBL6SRHS </p>

            <p> Solid Wood </p>

            <p> L-shaped </p>

            <p> Fabric + Cotton </p>

            <p> Bright Gray & Lion </p>

          </div>

          <div>

            <p> Foam </p>

            <p> Bright Gray & Lion </p>

            <p> No </p>

            <p> 280 KG </p>

            <p> India </p>

          </div>

          <div>

            <p> 265.32 cm </p>

            <p> 76 cm </p>

            <p> 167.76 cm </p>

            <p> 45 KG </p>

            <p> 41.52 cm </p>

            <p> 5.46 cm </p>

          </div>

          <div>

            <p> 1 Year Manufacturing Warranty </p>

            <p> For Warranty Claims or Any Product Related Issues Please Email at operations@trevifurnitu <br> re.com

            </p>

            <p> Warranty Against Manufacturing Defect </p>

            <p> The Warranty Does Not Cover Damages Due To Usage Of The Product Beyond Its Intended Use And Wear & Tear

              In The Natural Course Of Product Usage. </p>

            <p> 1 Year </p>

            <button> Add To Cart </button>

          </div>

        </div>`, "1 sectional sofa", "TFCBLIGRBL6SRHS", " Solid Wood ", " L-shaped ", " Fabric + Cotton ", " Bright Gray & Lion ", "Foam", " Bright Gray & Lion ", " No ", " 280 KG ", "India", " 265.32 cm ", " 76 cm ", " 167.76 cm ", " 45 KG ", " 41.52 cm ", " 5.46 cm ", " 1 Year Manufacturing Warranty ", `For Warranty Claims or Any Product Related Issues Please Email at operations@trevifurnitu
re.com `, " Warranty Against Manufacturing Defect ", " The Warranty Does Not Cover Damages Due To Usage Of The Product Beyond Its Intended Use And Wear & Tear In The Natural Course Of Product Usage. ", " 1 Year ")
    } else {
      function t(o) {
        r(`<div class="compair-products__product">

            <div class="compair-products__product--close">
              <img src="img/Close2.svg" alt="">
            </div>

            <div class="compair-products__product--img">

              <img src="img/sofa9.png">

            </div>

            <div class="compair-products__product--name">

              <h6> Outdoor sofa set </h6>

            </div>

            <div class="compair products__product--price">

              <p> Rs.224,000.00 </p>

            </div>

            <div class="compair-products__product--score">

              <div>

                <span> 4.2 </span>

                <img src="img/star.svg">

                <img src="img/star.svg">

                <img src="img/star.svg">

                <img src="img/star.svg">

                <img src="img/half-star.svg">

              </div>

              <div>

                <span> 145 Review </span>

              </div>

            </div>

          </div>`, o)
      } t(".compair-products .compair-products__product"); t(".compair-products-mobile .compair-products__product"); o(`<div>

          <div>

            <p> 1 Three Seater,2 Single Seater </p>

            <p> DTUBLIGRBL568 </p>

            <p> Solid Wood </p>

            <p> L-shaped </p>

            <p> Fabric + Cotton </p>

            <p> Bright Gray & Lion </p>

          </div>

          <div>

            <p> Matte </p>

            <p> Bright Gray & Lion </p>

            <p> yes </p>

            <p> 300 KG </p>

            <p> India </p>

          </div>

          <div>

            <p> 265.32 cm </p>

            <p> 76 cm </p>

            <p> 167.76 cm </p>

            <p> 65 KG </p>

            <p> 41.52 cm </p>

            <p> 5.46 cm </p>

          </div>

          <div>

            <p> 1.2 Year Manufacturing Warranty</p>

            <p> For Warranty Claims or Any Product Related Issues Please Email at support@xyz.com </p>

            <p> Warranty of the product is limited to manufacturing defect only. </p>

            <p> The Warranty Does Not Cover Damages Due To Usage Of The Product Beyond Its Intended Use And Wear &

              Course Of Product Usage. </p>

            <p> 3 Months </p>

            <button> Add to Cart </button>

          </div>

        </div>`, " 1 Three Seater,2 Single Seater ", "DTUBLIGRBL568", " Solid Wood ", " L-shaped ", " Fabric + Cotton ", " Bright Gray & Lion ", "Matte", " Bright Gray & Lion ", " yes ", " 300 KG ", " India ", " 265.32 cm ", " 76 cm ", " 167.76 cm ", " 65 KG ", " 41.52 cm ", " 5.46 cm ", " 1.2 Year Manufacturing Warranty", " For Warranty Claims or Any Product Related Issues Please Email at support@xyz.com ", " Warranty of the product is limited to manufacturing defect only. ", " The Warranty Does Not Cover Damages Due To Usage Of The Product Beyond Its Intended Use And Wear & Course Of Product Usage. ", " 3 Months ")
    } e(); s(".compair-products .compair-products__product--close", ".compair-products-mobile .compair-products__product--close"); s(".compair-products-mobile .compair-products__product--close", ".compair-products .compair-products__product--close")
  }
}); o(".compair-products__product--img img", ".compair-products__product--name h6", ".compair-products__product--price p", ".products-description div div button", true); document.addEventListener("keydown", function (p) { var d = p.key.toLowerCase(); Array.from(t).some(function (o) { if (o.style.display == "block") { var r = document.querySelectorAll(".chooseProductBut > span"); var c = document.querySelectorAll(".compair-products .compair-products__add-product--menu p"); var t = document.querySelectorAll(".compair-products .compair-products__add-product--menu"); i(c, 0, p.key, d, p, "2px solid rgb(255, 255, 255)", r, ".compair-products .compair-products__add-product--menu p", t); c = document.querySelectorAll(".compair-products-mobile .compair-products__add-product--menu p"); t = document.querySelectorAll(".compair-products-mobile .compair-products__add-product--menu"); i(c, 0, p.key, d, p, "2px solid rgb(255, 255, 255)", r, ".compair-products .compair-products__add-product--menu p", t); return true } return false }) });