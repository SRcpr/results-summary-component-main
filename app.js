let showList = document.getElementById("showlist");
const bgCategoryStyles = {
  Reaction: "bg-light-red",
  Memory: "bg-light-yellow",
  Verbal: "bg-light-green",
  Visual: "bg-light-gray",
};
const textCategoryStyles = {
  Reaction: "text-light-red",
  Memory: "text-dark-orange",
  Verbal: "text-dark-green",
  Visual: "text-cobalt-dark",
};
fetch("./data.json")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((item) => {
      let bgDynamicColor = bgCategoryStyles[item.category];
      let textDynamicColor = textCategoryStyles[item.category];
      showList.innerHTML += `<div class="section__card flex flex-item-center flex-space-between ${bgDynamicColor}"
      >
        <div class="section__card__img flex flex-item-center flex-gap ">
          <img src="${item.icon}" alt="Visual" />
          <div class="section__card__text ${textDynamicColor}">${item.category}</div>
        </div>
        <div class="section__card__marks">
          ${item.score} <span class="full__marks"> / 100</span>
        </div>
      </div>`;
    });
  });
