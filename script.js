const container = document.querySelector(".container");

const survey = `<section class="survey">
        <img
          class="survey__icon"
          src="./images/icon-star.svg"
          alt="star icon"
        />
        <h1 class="survey__title">How did we do?</h1>
        <p class="survey__subtitle">
          Please let us know how we did with your support request. All feedback
          is appreciated to help us improve our offering!
        </p>
        <div class="survey__buttons">
          <button class="survey__btn">1</button>
          <button class="survey__btn">2</button>
          <button class="survey__btn">3</button>
          <button class="survey__btn">4</button>
          <button class="survey__btn">5</button>
        </div>
        <button class="survey__submit">Submit</button>
      </section>`;

const thanks = `<section class="thanks">
        <img
          class="thanks__icon"
          src="./images/illustration-thank-you.svg"
          alt="a receipt machine"
        />
        <p class="thanks__selection">You have selected 4 out of 5</p>
        <h2 class="thanks__title">Thank you!</h2>
        <p class="thanks__subtitle">
          We appreciate you taking the time to give a rating. If you ever need
          more support, don't hesitate to get in touch!
        </p>
      </section>`;

container.innerHTML = survey;

let selectedRating = null;

container.addEventListener("click", (e) => {
  if (e.target.classList.contains("survey__btn")) {
    document
      .querySelectorAll(".survey__btn")
      .forEach((btn) => btn.classList.remove("selected"));
    e.target.classList.add("selected");
    selectedRating = e.target.textContent;
  }

  if (e.target.classList.contains("survey__submit")) {
    if (!selectedRating) {
      alert("Please select a rating first!");
      return;
    }

    container.innerHTML = thanks;
    const selectionText = container.querySelector(".thanks__selection");
    selectionText.textContent = `You have selected ${selectedRating} out of 5`;
  }
});
