const fetchData = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((data) => {
      showData(data.data);
    });
};
const getId = (id) => document.getElementById(id);
// make levels
const showData = (data) => {
  const lessonContainer = getId("lesson-container");
  lessonContainer.innerHTML = "";
  data.forEach((level) => {
    const addLevel = document.createElement("div");
    addLevel.innerHTML = `
        <button id="level-btn-${level.level_no}" onclick = "levelClick(${level.level_no})"
            class="btn btn-outline btn-primary  rounded-sm font-medium flex items-center gap-2 p-2 removeThisClass">
            <img src="./assets/fa-book-open.png" alt="" />
            lesson - ${level.level_no}
          </button>
        `;
    lessonContainer.append(addLevel);
  });
};
//get levels data
const levelClick = (level) => {
  fetch(`https://openapi.programming-hero.com/api/level/${level}`)
    .then((res) => res.json())
    .then((data) => {
      const levelBtn = getId(`level-btn-${level}`);
      const classes = document.querySelectorAll(".removeThisClass");
      classes.forEach((element) => {
        element.classList.remove("bg-blue-800", "text-white");
      });
      levelBtn.classList.add("bg-blue-800", "text-white");
      levelCard(data.data);
    });
};
const levelCard = (data) => {
  const levelCard = getId("level-card");
  levelCard.innerHTML = "";
  if (data.length === 0) {
    const levelCard = getId("level-card");
    levelCard.innerHTML = "";
    const errorCard = document.createElement("div");
    errorCard.innerHTML = `
           <div class="text-center coll-span-full p-12 space-y-5 bg-blue-50 rounded-lg flex flex-col items-center">
           <img src="./assets/alert-error.png" class="">
            <h4 class="text-gray-400 font-bold" >এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।
            </h4>
            <h1 class="font-bold text-4xl">নেক্সট Lesson এ যান</h1>
            </div>
            `;
    levelCard.append(errorCard);
    return;
  } else {
    data.forEach((word) => {
      const newCard = document.createElement("div");
      newCard.innerHTML = `
            <div
          class="bg-white rounded-2xl shadow-lg p-4 flex flex-col text-center  space-y-6">
          <div>
            <h2 class="text-4xl font-bold text-gray-900">${
              word.word ? word.word : "ওয়ার্ড পাওয়া যায় নাই "
            }</h2>
          </div>
          <div class="space-y-5">
            <h3 class="text-lg font-semibold text-gray-800">Meaning / Pronunciation</h3>
            <h1 class="text-gray-600 text-4xl mt-1">${
              word.meaning ? word.meaning : "ওয়ার্ড পাওয়া যায় নাই "
            } / ${
        word.pronunciation ? word.pronunciation : "ওয়ার্ড পাওয়া যায় নাই "
      }</h1>
          </div>
          <div class="mt-6 flex justify-between">
            <button onclick="getmodal(${word.id})"
              class="p-2 bg-gray-100 rounded-xl hover:bg-blue-200"
            >
              <i class="fa-solid fa-circle-info"></i>
            </button>
            <button
              class="p-2 bg-gray-100 rounded-xl hover:bg-blue-200"
            >
              <i class="fa-solid fa-volume-high"></i>
            </button>
          </div>
        </div>  
    `;
      levelCard.append(newCard);
    });
  }
};
const getmodal = (id) => {
  fetch(`https://openapi.programming-hero.com/api/word/${id}`)
    .then((res) => res.json())
    .then((data) => {
      modal(data.data);
    });
};
const modal = (details) => {
  console.log(details);
  const modalBox = document.getElementById("modal-box");
  modalBox.innerHTML = `
          <div class="flex items-start flex-col rounded-lg shadow p-6 space-y-3">
  <h2 class="text-lg font-bold">
    ${details.word} <span class="text-gray-500 text-base">(${details.pronunciation})</span>
  </h2>
  <div>
    <p class="font-semibold">Meaning</p>
    <p class="text-gray-700">${details.meaning}</p>
  </div>
  <div>
    <p class="font-semibold">Example</p>
    <p class="text-gray-700">${details.sentence}</p>
  </div>
  <div>
    <p class="font-semibold">সমার্থক শব্দ গুলো</p>
    <div class="flex flex-wrap gap-2 mt-2">
      <span class="bg-blue-50 text-gray-700 px-3 py-1 rounded">${details.synonyms[0]}</span>
      <span class="bg-blue-50 text-gray-700 px-3 py-1 rounded">${details.synonyms[1]}</span>
      <span class="bg-blue-50 text-gray-700 px-3 py-1 rounded">${details.synonyms[2]}</span>
    </div>
  </div>
        <div class="modal-action">
          <form method="dialog">
            <button class="btn bg-blue-700 rounded-md text-white">Complete Learning</button>
          </form>
        </div>
</div>
  `;
  document.getElementById("my_modal").showModal();
};
fetchData();

// সমারথক  শব্দ এর মদ্ধে লুপ চলবে