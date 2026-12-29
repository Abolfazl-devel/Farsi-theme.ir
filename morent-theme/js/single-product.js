"use strict";const s=document.querySelectorAll(".preview__product-details--hover");s.forEach(function(s,r){s.onclick=function(){function s(s){s.forEach(function(s){s.style.removeProperty("border");s.style.removeProperty("transform")})}const e=document.getElementById("preview__baner");const i=document.querySelectorAll(".preview__product-details>div");const t=document.querySelectorAll(".preview__product-details div img");const c=document.querySelectorAll(".preview__product-details div > div:first-child");s(i);i[r].style.border=`2px solid #3563EA`;s(c);c[r].style.transform="scale(85%)";if(r==0){e.innerHTML=`

                <div class="preview__baner--text">

                  <h6> Sports car with the best design and acceleration </h6>

                  <p> Safety and comfort while driving a futuristic and elegant sports car </p>

                </div>

                <div class="preview__baner--img">

                  <img src="img/car2.png">

                </div>

              `;e.style.backgroundColor="#3563EA";e.style.backgroundImage="url(./img/Arrow-right.png)"}else{e.innerHTML=`                <div class="preview__baner--img">

                  <img src="${t[r].src}" style="width:100%; height:100%; padding:0;">

                </div>`;e.removeAttribute("style")}}});const r=document.getElementById("comments__button");r.onclick=function(){const e=document.getElementById("comments__title--number");const s=document.getElementById("comments__button--img");const i=document.getElementById("comments__button--txt");if(i.textContent.trim().toLowerCase()=="show all"){function t(s){const e=document.getElementById("comments");const i=document.createElement("div");i.classList.add("comments__person");i.innerHTML=s;e.insertBefore(i,r.parentElement)}for(let s=0;s<Number(e.textContent.trim())/2-1;s++){t(`<div class="comments__user-score">

  <div class="comments__user">

    <div class="comments__user--pic">

      <img src="img/user.svg">

    </div>

    <div class="comments__user--name-from">

      <h5> Alex Stanton </h5>

      <p> CEO at Bukalapak </p>

    </div>

  </div>

  <div class="comments__score">

    <div class="comments__score--date">

      <p> 7 January 2024 </p>

    </div>

    <div class="comments__score--star">

      <img src="img/star.png">

      <img src="img/star.png">

      <img src="img/star.png">

      <img src="img/star.png">

      <img src="img/star1.png">

    </div>

  </div>

</div>

<div class="comments__text">

  <p> We are very happy with the service from the MORENT App.MORENT has a low price and aslo a large

    variety

    of cars with good and comfortable facilities. In addition, the service provided by the officers is

    aslo

    very friendly and very polite </p>

</div>`);t(`<div class="comments__user-score">

  <div class="comments__user">

    <div class="comments__user--pic">

      <img src="img/user3.svg">

    </div>

    <div class="comments__user--name-from">

      <h5> Skylar Dias </h5>

      <p> CEO at Amazon </p>

    </div>

  </div>

  <div class="comments__score">

    <div class="comments__score--date">

      <p> 7 January 2024 </p>

    </div>

    <div class="comments__score--star">

      <img src="img/star.png">

      <img src="img/star.png">

      <img src="img/star.png">

      <img src="img/star.png">

      <img src="img/star1.png">

    </div>

  </div>

</div>

<div class="comments__text">

  <p> We are greatly helped by services of the MORENT Application.Morent has low prices and also a wide

    variety of cars with good and comfortable facilities.In addition, the service provided by the officers

    isaslo very friendly and very polite</p>

</div>`)}i.textContent="show less";s.style.transform="rotate(180deg)";const c=document.querySelectorAll(".comments__person");c[c.length-1].remove()}else{const c=document.querySelectorAll(".comments__person");for(let s=Number(e.textContent.trim())-1;s>1;s--){c[s].remove()}i.textContent="show all";s.removeAttribute("style")}};