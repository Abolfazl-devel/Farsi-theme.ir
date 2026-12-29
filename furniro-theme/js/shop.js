"use strict";import{addingProductOnPage as p}from"./product-on-page.js";p(".products__product > img",".product__caption h5",".product__caption h6",".product__hover-content--button button");import{changePageEvent as o,pageChangingParent as t}from"./changing-page.js";function c(){var o=document.querySelectorAll(".product__caption--name");var t=sessionStorage.getItem("clientSearch");var c=document.getElementsByTagName("title");c.textContent=`Searching for ${t}`;var i=document.getElementById("pageTitle");i.textContent=`Searching for ${t}`;var d=document.getElementById("pagePath");d.textContent=t;o.forEach(function(o){if(o.textContent.toLocaleLowerCase().search(t)==-1){o.parentElement.parentElement.style.display="none"}else{o.parentElement.parentElement.style.display="block"}})}window.addEventListener("load",function(){if(sessionStorage.getItem("clientSearch")!==null){c()}});function n(){l=document.querySelectorAll(".product-box-network .products__product");h=document.querySelectorAll(".product-box-list .products__product");if(l.length-1<=Number(u.textContent)){var c=0;for(var o=l.length-1;o<Number(u.textContent)-1;o++){function t(o){var t=l[c].cloneNode(true);o.appendChild(t);c+=1;if(c==4){c=0}}t(a);t(b)}}else{for(var i=l.length-1;i>=Number(u.textContent);i--){l[i].remove();h[i].remove()}}}var v=document.getElementById("filter");var e=document.getElementById("productsBoxParent");if(localStorage.getItem("whatFilterUse")!==null){var i=localStorage.getItem("whatFilterUse");var d=localStorage.getItem("applyFilterOnProduct");v.innerHTML=i;e.innerHTML=d}var u=document.getElementById("setNumberOfShow");var _=document.getElementById("showNumberBox");u.onclick=function(o){o.stopPropagation();if(_.style.display=="none"){_.style.display="flex"}else{_.style.display="none"}};var m=document.querySelectorAll(".NumberFilterOption");var l=document.querySelectorAll(".product-box-network .products__product");var h=document.querySelectorAll(".product-box-list .products__product");var g=document.getElementById("fileLoading");var a=document.getElementById("secoundProductsParent");var b=document.getElementById("secoundProductsParentList");function f(){m.forEach(function(s){s.addEventListener("click",function a(o){o.stopPropagation();_.style.display="none";u.textContent=s.textContent;e.style.display="none";g.style.display="block";s.classList.add("NumberFilterOption");_.insertBefore(s,_.firstElementChild);_.firstElementChild.removeAttribute("class");_.firstElementChild.removeEventListener("click",a);var t=document.querySelector(".filter__filters div div div span:nth-child(2)");t.classList.add("NumberFilterOption");m=document.querySelectorAll(".NumberFilterOption");var c=document.getElementById("filter__description");c.textContent=` Showing 1-${s.textContent} of 32 results `;f();var i=[];for(var d=0;d<=m.length-1;d++){i.push(m[d].textContent)}i.sort(function(o,t){return t-o});for(var r=0;r<=m.length-1;r++){m[r].textContent=i[r]}setTimeout(()=>{l=document.querySelectorAll(".product-box-network .products__product");h=document.querySelectorAll(".product-box-list .products__product");n();e.style.display="block";g.style.display="none";localStorage.setItem("applyFilterOnProduct",e.innerHTML);p(".products__product > img",".product__caption h5",".product__caption h6",".product__hover-content--button button")},2e3);localStorage.setItem("whatFilterUse",v.innerHTML)})})}f();window.addEventListener("click",function(){_.style.display="none";w.style.display="none"});var S=document.getElementById("FilterEverything");var k=document.querySelectorAll(".mainFilterItem");var w=document.getElementById("mainFilterBox");S.onclick=function(o){o.stopPropagation();if(w.style.display=="none"){w.style.display="flex"}else{w.style.display="none"}};function L(){k.forEach(function(r){r.addEventListener("click",function s(o){o.stopPropagation();w.style.display="none";e.style.display="none";g.style.display="block";S.textContent=r.textContent;w.insertBefore(r,w.firstElementChild);w.firstElementChild.removeAttribute("class");w.firstElementChild.removeEventListener("click",s);var t=document.querySelector(".filter__filters div:last-child div div span:nth-child(2)");t.classList.add("mainFilterItem");k=document.querySelectorAll(".mainFilterItem");L();if(r.textContent==" Cheapest "||r.textContent==" The most expensive"){function c(t){var o=Array.from(t.getElementsByClassName("products__product"));var c=[...o].sort((o,t)=>{var c=parseFloat(o.querySelector(".product__caption h6").textContent.replace(/\D+/g,""));var i=parseFloat(t.querySelector(".product__caption h6").textContent.replace(/\D+/g,""));return r.textContent.includes("Cheapest")?c-i:i-c});c.forEach(o=>t.insertBefore(o,null))}c(a);c(b)}else if(r.textContent==" Newest "){function i(t,o){var c=document.querySelectorAll(`#${o} .products__product`);var i=document.getElementsByClassName("product__marker");var d=[];c.forEach(function(t){var o=Array.from(i).some(function(o){return t.contains(o)});if(o){d.push(t)}});d.forEach(o=>{t.insertBefore(o,t.firstChild)})}i(a,"secoundProductsParent");i(b,"secoundProductsParentList")}else{function d(o){o.innerHTML=`

            <div class="products__product">

              <img src="img/product1.png">

              <div class="product__discount">

                <p> -30% </p>

              </div>

              <div class="product__caption">

                <h5 class="product__caption--name"> Syltherine </h5>

                <p class="product__caption--name"> Stylish cafe chair </p>

                <div class="product__price">

                  <h6> Rp 2.500.000 </h6>

                  <del> Rp 3.500.000 </del>

                </div>

              </div>

              <div class="product__hover">

                <div class="product__hover-content">

                  <div class="product__hover-content--button">

                    <button> Add to card </button>

                  </div>

                  <div class="product__hover--img">

                    <div>

                      <img src="img/share.svg">

                      <span> Share </span>

                    </div>

                    <div>

                      <a href="product-comparison.html">

                        <img src="img/compare.svg">

                        <span> Compare </span>

                      </a>

                    </div>

                    <div>

                      <img src="img/heart1.svg">

                      <span> Like </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

            <div class="products__product">

              <img src="img/product2.png">

              <div class="product__caption">

                <h5 class="product__caption--name"> Leviosa </h5>

                <p class="product__caption--name"> Stylish cafe chair </p>

                <h6> Rp 2.500.000 </h6>

              </div>

              <div class="product__hover">

                <div class="product__hover-content">

                  <div class="product__hover-content--button">

                    <button> Add to card </button>

                  </div>

                  <div class="product__hover--img">

                    <div>

                      <img src="img/share.svg">

                      <span> Share </span>

                    </div>

                    <div>

                      <a href="product-comparison.html">

                        <img src="img/compare.svg">

                        <span> Compare </span>

                      </a>

                    </div>

                    <div>

                      <img src="img/heart1.svg">

                      <span> Like </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

            <div class="products__product">

              <img src="img/product3.png">

              <div class="product__discount">

                <p> -50% </p>

              </div>

              <div class="product__caption">

                <h5 class="product__caption--name"> Lolito </h5>

                <p class="product__caption--name"> Luxury big sofa </p>

                <div class="product__price">

                  <h6> Rp 7.000.000 </h6>

                  <del> Rp 14.000.000 </del>

                </div>

              </div>

              <div class="product__hover">

                <div class="product__hover-content">

                  <div class="product__hover-content--button">

                    <button> Add to card </button>

                  </div>

                  <div class="product__hover--img">

                    <div>

                      <img src="img/share.svg">

                      <span> Share </span>

                    </div>

                    <div>

                      <a href="product-comparison.html">

                        <img src="img/compare.svg">

                        <span> Compare </span>

                      </a>

                    </div>

                    <div>

                      <img src="img/heart1.svg">

                      <span> Like </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

            <div class="products__product">

              <img src="img/product4.png">

              <div class="product__marker">

                <p> New </p>

              </div>

              <div class="product__caption">

                <h5 class="product__caption--name"> Respira </h5>

                <p class="product__caption--name"> Outdoor bar table and stool </p>

                <h6> Rp 500.000 </h6>

              </div>

              <div class="product__hover">

                <div class="product__hover-content">

                  <div class="product__hover-content--button">

                    <button> Add to card </button>

                  </div>

                  <div class="product__hover--img">

                    <div>

                      <img src="img/share.svg">

                      <span> Share </span>

                    </div>

                    <div>

                      <a href="product-comparison.html">

                        <img src="img/compare.svg">

                        <span> Compare </span>

                      </a>

                    </div>

                    <div>

                      <img src="img/heart1.svg">

                      <span> Like </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

            <div class="products__product">

              <img src="img/product1.png">

              <div class="product__discount">

                <p> -30% </p>

              </div>

              <div class="product__caption">

                <h5 class="product__caption--name"> Syltherine </h5>

                <p class="product__caption--name"> Stylish cafe chair </p>

                <div class="product__price">

                  <h6> Rp 2.500.000 </h6>

                  <del> Rp 3.500.000 </del>

                </div>

              </div>

              <div class="product__hover">

                <div class="product__hover-content">

                  <div class="product__hover-content--button">

                    <button> Add to card </button>

                  </div>

                  <div class="product__hover--img">

                    <div>

                      <img src="img/share.svg">

                      <span> Share </span>

                    </div>

                    <div>

                      <a href="product-comparison.html">

                        <img src="img/compare.svg">

                        <span> Compare </span>

                      </a>

                    </div>

                    <div>

                      <img src="img/heart1.svg">

                      <span> Like </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

            <div class="products__product">

              <img src="img/product2.png">

              <div class="product__caption">

                <h5 class="product__caption--name"> Leviosa </h5>

                <p class="product__caption--name"> Stylish cafe chair </p>

                <h6> Rp 2.500.000 </h6>

              </div>

              <div class="product__hover">

                <div class="product__hover-content">

                  <div class="product__hover-content--button">

                    <button> Add to card </button>

                  </div>

                  <div class="product__hover--img">

                    <div>

                      <img src="img/share.svg">

                      <span> Share </span>

                    </div>

                    <div>

                      <a href="product-comparison.html">

                        <img src="img/compare.svg">

                        <span> Compare </span>

                      </a>

                    </div>

                    <div>

                      <img src="img/heart1.svg">

                      <span> Like </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

            <div class="products__product">

              <img src="img/product3.png">

              <div class="product__discount">

                <p> -50% </p>

              </div>

              <div class="product__caption">

                <h5 class="product__caption--name"> Lolito </h5>

                <p class="product__caption--name"> Luxury big sofa </p>

                <div class="product__price">

                  <h6> Rp 7.000.000 </h6>

                  <del> Rp 14.000.000 </del>

                </div>

              </div>

              <div class="product__hover">

                <div class="product__hover-content">

                  <div class="product__hover-content--button">

                    <button> Add to card </button>

                  </div>

                  <div class="product__hover--img">

                    <div>

                      <img src="img/share.svg">

                      <span> Share </span>

                    </div>

                    <div>

                      <a href="product-comparison.html">

                        <img src="img/compare.svg">

                        <span> Compare </span>

                      </a>

                    </div>

                    <div>

                      <img src="img/heart1.svg">

                      <span> Like </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

            <div class="products__product">

              <img src="img/product4.png">

              <div class="product__marker">

                <p> New </p>

              </div>

              <div class="product__caption">

                <h5 class="product__caption--name"> Respira </h5>

                <p class="product__caption--name"> Outdoor bar table and stool </p>

                <h6> Rp 500.000 </h6>

              </div>

              <div class="product__hover">

                <div class="product__hover-content">

                  <div class="product__hover-content--button">

                    <button> Add to card </button>

                  </div>

                  <div class="product__hover--img">

                    <div>

                      <img src="img/share.svg">

                      <span> Share </span>

                    </div>

                    <div>

                      <a href="product-comparison.html">

                        <img src="img/compare.svg">

                        <span> Compare </span>

                      </a>

                    </div>

                    <div>

                      <img src="img/heart1.svg">

                      <span> Like </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

            <div class="products__product">

              <img src="img/product1.png">

              <div class="product__discount">

                <p> -30% </p>

              </div>

              <div class="product__caption">

                <h5 class="product__caption--name"> Syltherine </h5>

                <p class="product__caption--name"> Stylish cafe chair </p>

                <div class="product__price">

                  <h6> Rp 2.500.000 </h6>

                  <del> Rp 3.500.000 </del>

                </div>

              </div>

              <div class="product__hover">

                <div class="product__hover-content">

                  <div class="product__hover-content--button">

                    <button> Add to card </button>

                  </div>

                  <div class="product__hover--img">

                    <div>

                      <img src="img/share.svg">

                      <span> Share </span>

                    </div>

                    <div>

                      <a href="product-comparison.html">

                        <img src="img/compare.svg">

                        <span> Compare </span>

                      </a>

                    </div>

                    <div>

                      <img src="img/heart1.svg">

                      <span> Like </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

            <div class="products__product">

              <img src="img/product2.png">

              <div class="product__caption">

                <h5 class="product__caption--name"> Leviosa </h5>

                <p class="product__caption--name"> Stylish cafe chair </p>

                <h6> Rp 2.500.000 </h6>

              </div>

              <div class="product__hover">

                <div class="product__hover-content">

                  <div class="product__hover-content--button">

                    <button> Add to card </button>

                  </div>

                  <div class="product__hover--img">

                    <div>

                      <img src="img/share.svg">

                      <span> Share </span>

                    </div>

                    <div>

                      <a href="product-comparison.html">

                        <img src="img/compare.svg">

                        <span> Compare </span>

                      </a>

                    </div>

                    <div>

                      <img src="img/heart1.svg">

                      <span> Like </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

            <div class="products__product">

              <img src="img/product3.png">

              <div class="product__discount">

                <p> -50% </p>

              </div>

              <div class="product__caption">

                <h5 class="product__caption--name"> Lolito </h5>

                <p class="product__caption--name"> Luxury big sofa </p>

                <div class="product__price">

                  <h6> Rp 7.000.000 </h6>

                  <del> Rp 14.000.000 </del>

                </div>

              </div>

              <div class="product__hover">

                <div class="product__hover-content">

                  <div class="product__hover-content--button">

                    <button> Add to card </button>

                  </div>

                  <div class="product__hover--img">

                    <div>

                      <img src="img/share.svg">

                      <span> Share </span>

                    </div>

                    <div>

                      <a href="product-comparison.html">

                        <img src="img/compare.svg">

                        <span> Compare </span>

                      </a>

                    </div>

                    <div>

                      <img src="img/heart1.svg">

                      <span> Like </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

            <div class="products__product">

              <img src="img/product4.png">

              <div class="product__marker">

                <p> New </p>

              </div>

              <div class="product__caption">

                <h5 class="product__caption--name"> Respira </h5>

                <p class="product__caption--name"> Outdoor bar table and stool </p>

                <h6> Rp 500.000 </h6>

              </div>

              <div class="product__hover">

                <div class="product__hover-content">

                  <div class="product__hover-content--button">

                    <button> Add to card </button>

                  </div>

                  <div class="product__hover--img">

                    <div>

                      <img src="img/share.svg">

                      <span> Share </span>

                    </div>

                    <div>

                      <a href="product-comparison.html">

                        <img src="img/compare.svg">

                        <span> Compare </span>

                      </a>

                    </div>

                    <div>

                      <img src="img/heart1.svg">

                      <span> Like </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

            <div class="products__product">

              <img src="img/product1.png">

              <div class="product__discount">

                <p> -30% </p>

              </div>

              <div class="product__caption">

                <h5 class="product__caption--name"> Syltherine </h5>

                <p class="product__caption--name"> Stylish cafe chair </p>

                <div class="product__price">

                  <h6> Rp 2.500.000 </h6>

                  <del> Rp 3.500.000 </del>

                </div>

              </div>

              <div class="product__hover">

                <div class="product__hover-content">

                  <div class="product__hover-content--button">

                    <button> Add to card </button>

                  </div>

                  <div class="product__hover--img">

                    <div>

                      <img src="img/share.svg">

                      <span> Share </span>

                    </div>

                    <div>

                      <a href="product-comparison.html">

                        <img src="img/compare.svg">

                        <span> Compare </span>

                      </a>

                    </div>

                    <div>

                      <img src="img/heart1.svg">

                      <span> Like </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

            <div class="products__product">

              <img src="img/product2.png">

              <div class="product__caption">

                <h5 class="product__caption--name"> Leviosa </h5>

                <p class="product__caption--name"> Stylish cafe chair </p>

                <h6> Rp 2.500.000 </h6>

              </div>

              <div class="product__hover">

                <div class="product__hover-content">

                  <div class="product__hover-content--button">

                    <button> Add to card </button>

                  </div>

                  <div class="product__hover--img">

                    <div>

                      <img src="img/share.svg">

                      <span> Share </span>

                    </div>

                    <div>

                      <a href="product-comparison.html">

                        <img src="img/compare.svg">

                        <span> Compare </span>

                      </a>

                    </div>

                    <div>

                      <img src="img/heart1.svg">

                      <span> Like </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

            <div class="products__product">

              <img src="img/product3.png">

              <div class="product__discount">

                <p> -50% </p>

              </div>

              <div class="product__caption">

                <h5 class="product__caption--name"> Lolito </h5>

                <p class="product__caption--name"> Luxury big sofa </p>

                <div class="product__price">

                  <h6> Rp 7.000.000 </h6>

                  <del> Rp 14.000.000 </del>

                </div>

              </div>

              <div class="product__hover">

                <div class="product__hover-content">

                  <div class="product__hover-content--button">

                    <button> Add to card </button>

                  </div>

                  <div class="product__hover--img">

                    <div>

                      <img src="img/share.svg">

                      <span> Share </span>

                    </div>

                    <div>

                      <a href="product-comparison.html">

                        <img src="img/compare.svg">

                        <span> Compare </span>

                      </a>

                    </div>

                    <div>

                      <img src="img/heart1.svg">

                      <span> Like </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>

            <div class="products__product">

              <img src="img/product4.png">

              <div class="product__marker">

                <p> New </p>

              </div>

              <div class="product__caption">

                <h5 class="product__caption--name"> Respira </h5>

                <p class="product__caption--name"> Outdoor bar table and stool </p>

                <h6> Rp 500.000 </h6>

              </div>

              <div class="product__hover">

                <div class="product__hover-content">

                  <div class="product__hover-content--button">

                    <button> Add to card </button>

                  </div>

                  <div class="product__hover--img">

                    <div>

                      <img src="img/share.svg">

                      <span> Share </span>

                    </div>

                    <div>

                      <a href="product-comparison.html">

                        <img src="img/compare.svg">

                        <span> Compare </span>

                      </a>

                    </div>

                    <div>

                      <img src="img/heart1.svg">

                      <span> Like </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>`}d(a);d(b);p(".products__product > img",".product__caption h5",".product__caption h6",".product__hover-content--button button");n()}localStorage.setItem("whatFilterUse",v.innerHTML);localStorage.setItem("applyFilterOnProduct",e.innerHTML);setTimeout(()=>{e.style.display="block";g.style.display="none"},2e3)})})}L();var r=document.getElementById("networkShow");var s=document.getElementById("product-box-network");var R=document.getElementById("product-box-list");function y(o,t,c,i){o.style.display="block";t.style.display="none";o.disabled=true;t.disabled=false;var d=document.querySelector(c);var r=document.querySelector(i);d.style.filter="brightness(0) saturate(100%) invert(45%) sepia(0%) saturate(1074%) hue-rotate(254deg) brightness(97%) contrast(83%)";r.removeAttribute("style")}r.onclick=function(){y(s,R,"#networkShow > img","#listShow > img");localStorage.setItem("whatFilterUse",v.innerHTML);localStorage.setItem("applyFilterOnProduct",e.innerHTML)};var F=document.getElementById("listShow");F.onclick=function(){y(R,s,"#listShow > img","#networkShow > img");localStorage.setItem("whatFilterUse",v.innerHTML);localStorage.setItem("applyFilterOnProduct",e.innerHTML)};o(e,true,v);