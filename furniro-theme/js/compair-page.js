"use strict";import{addingProductOnPage as o}from"./product-on-page.js";import{workingKey as a,closeSelections as r}from"./selection.js";const e=document.getElementById("product-compairing-parent");const s=document.getElementById("product-detail-parent");if(localStorage.getItem("productPartOfComparingPage")!==null){e.innerHTML=localStorage.getItem("productPartOfComparingPage");s.innerHTML=localStorage.getItem("detailPartOfCompairingPage")}function u(a,i){let d=document.querySelectorAll(a);d.forEach(function(c,p){c.onclick=function(){let o=document.querySelectorAll(".products-description > div");o[p+1].remove();let r=document.querySelectorAll(`.products-description__description div:nth-child(${p+1})`);r.forEach(function(o){o.remove()});const t=document.querySelectorAll(i);t[p].parentElement.remove();c.parentElement.remove();d=document.querySelectorAll(".compair-products__product--close");u(a,i);n();localStorage.setItem("productPartOfComparingPage",e.innerHTML);localStorage.setItem("detailPartOfCompairingPage",s.innerHTML)}})}u(".compair-products .compair-products__product--close",".compair-products-mobile .compair-products__product--close");u(".compair-products-mobile .compair-products__product--close",".compair-products .compair-products__product--close");const t=document.querySelectorAll(".chooseProductBut");const i=document.querySelectorAll(".compair-products__add-product--menu");t.forEach(function(o){o.onclick=function(o){o.stopPropagation();i.forEach(function(o){if(o.style.display=="none"){o.style.display="block"}else{o.style.display="none";r(".compair-products__add-product--menu p",i)}})}});window.addEventListener("click",function(){i.forEach(function(o){o.style.display="none";r(".compair-products__add-product--menu p",i)})});const c=document.querySelectorAll(".compair-products__add-product--menu p");let p;function d(){p=window.innerWidth}d();window.addEventListener("resize",function(){d();n()});function n(){function r(r){t.forEach(function(o){o.parentElement.style.display=r})}function o(o){if(document.querySelectorAll(".compair-products .compair-products__product").length>=o){r("none")}else{r("block")}}if(p>721){o(3)}else{o(2)}}c.forEach(function(p){p.onclick=function(){function r(o,r){const t=document.querySelectorAll(r);t[t.length-1].insertAdjacentHTML("afterend",o)}function o(o,r,t,c,p,a,i,d,e,s,u,n,m,l,g,_,v,f,y,h,P,C,b){const W=[r,t,c,p,a,i,d,e,s,u,n,m,l,g,_,v,f,y,h,P,C,b];const T=document.querySelectorAll(".products-description > div");T[T.length-1].insertAdjacentHTML("afterend",o);const B=document.querySelectorAll(".products-description__description");for(let o=0;o<B.length;o++){const I=document.createElement("div");B[o].appendChild(I);const S=document.createElement("p");S.textContent=W[o];I.appendChild(S)}}if(p.textContent==" Asgaard sofa "){function t(o){r(`<div class="compair-products__product">

            <div class="compair-products__product--close">
              <img src="img/Close2.svg" alt="">
            </div>

            <div class="compair-products__product--img">

              <img src="img/sofa5-medium.webp">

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

          </div>`,o)}t(".compair-products .compair-products__product");t(".compair-products-mobile .compair-products__product");o(`<div>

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

        </div>`,"1 sectional sofa","TFCBLIGRBL6SRHS"," Solid Wood "," L-shaped "," Fabric + Cotton "," Bright Gray & Lion ","Foam"," Bright Gray & Lion "," No "," 280 KG ","India"," 265.32 cm "," 76 cm "," 167.76 cm "," 45 KG "," 41.52 cm "," 5.46 cm "," 1 Year Manufacturing Warranty ",`For Warranty Claims or Any Product Related Issues Please Email at operations@trevifurnitu
re.com `," Warranty Against Manufacturing Defect "," The Warranty Does Not Cover Damages Due To Usage Of The Product Beyond Its Intended Use And Wear & Tear In The Natural Course Of Product Usage. "," 1 Year ")}else{function c(o){r(`<div class="compair-products__product">

            <div class="compair-products__product--close">
              <img src="img/Close2.svg" alt="">
            </div>

            <div class="compair-products__product--img">

              <img src="img/sofa9.webp">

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

          </div>`,o)}c(".compair-products .compair-products__product");c(".compair-products-mobile .compair-products__product");o(`<div>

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

        </div>`," 1 Three Seater,2 Single Seater ","DTUBLIGRBL568"," Solid Wood "," L-shaped "," Fabric + Cotton "," Bright Gray & Lion ","Matte"," Bright Gray & Lion "," yes "," 300 KG "," India "," 265.32 cm "," 76 cm "," 167.76 cm "," 65 KG "," 41.52 cm "," 5.46 cm "," 1.2 Year Manufacturing Warranty"," For Warranty Claims or Any Product Related Issues Please Email at support@xyz.com "," Warranty of the product is limited to manufacturing defect only. "," The Warranty Does Not Cover Damages Due To Usage Of The Product Beyond Its Intended Use And Wear & Course Of Product Usage. "," 3 Months ")}n();u(".compair-products .compair-products__product--close",".compair-products-mobile .compair-products__product--close");u(".compair-products-mobile .compair-products__product--close",".compair-products .compair-products__product--close");localStorage.setItem("productPartOfComparingPage",e.innerHTML);localStorage.setItem("detailPartOfCompairingPage",s.innerHTML)}});o(".compair-products__product--img img",".compair-products__product--name h6",".compair-products__product--price p",".products-description div div button",true);document.addEventListener("keydown",function(c){const p=c.key.toLowerCase();Array.from(i).some(function(o){if(o.style.display=="block"){const t=document.querySelectorAll(".chooseProductBut > span");let o=document.querySelectorAll(".compair-products .compair-products__add-product--menu p");let r=document.querySelectorAll(".compair-products .compair-products__add-product--menu");a(o,0,c.key,p,c,"2px solid rgb(255, 255, 255)",t,".compair-products .compair-products__add-product--menu p",r);o=document.querySelectorAll(".compair-products-mobile .compair-products__add-product--menu p");r=document.querySelectorAll(".compair-products-mobile .compair-products__add-product--menu");a(o,0,c.key,p,c,"2px solid rgb(255, 255, 255)",t,".compair-products .compair-products__add-product--menu p",r);return true}return false})});