// task1

const body = document.body;
const gallery = document.querySelector(".gallery");
const nextBtn = document.querySelector(".next");
const previousBtn = document.querySelector(".previous");

const totalLi = gallery.childElementCount;
gallery.firstElementChild.style.display = "block";

let counter = 2;
nextBtn.addEventListener("click", (event) => {
  const liLast = document.querySelector(`.liPhoto${totalLi}`);
  const liAcc = document.querySelector(`.liPhoto${counter}`);
  const previousLi = document.querySelector(`.liPhoto${counter - 1}`);
  liLast.style.display = "none";
  console.log(counter);
  if (counter === 1) {
    liAcc.style.display = "block";
  } else if (counter > 1) {
    previousLi.style.display = "none";
    liAcc.style.display = "block";
  }

  if (counter === totalLi) {
    console.log(liLast);
    liAcc.style.display = "block";
    counter = 0;
  }
  counter += 1;
});

previousBtn.addEventListener("click", (event) => {
    // // counter -= 2;
    // const liAcc = document.querySelector(`.liPhoto${counter - 2}`);
    // const liPrevious = document.querySelector(`.liPhoto${counter + 1}`);
    
    // if (counter === 0) {
    //     counter = 5;
    //     gallery.firstElementChild.style.display = "none";
    //     liAcc.style.display = 'block';
    // } else if (counter < 5) {
    //     liAcc.style.display = 'block';
    //     liPrevious.style.display = 'none';
    //     counter += 1;
    // }
    
    // console.log(counter);
    
    // liAcc.style.display = 'block';
    // liPrevious.style.display = 'none';

});

// task2
// const create = document.querySelector('button[data-action="render"]');
// const quantity = document.querySelector(".inpQuontity");
// const parentDiv = document.querySelector("#controls");
// const destroy = document.querySelector('button[data-action="destroy"]');
// const boxes = document.querySelector("#boxes");

// const deleteElements = () => {
//   for (let i = 0; i < quantity.value; i++) {
//     boxes.lastChild.remove();
//   }
// };

// const createElements = () => {
//   const arr = [];
//   for (let i = 0; i < quantity.value; i++) {
//       const div = `<div class="divNum${i}"></div>`;
//       arr.push(div)
//     }
//     boxes.innerHTML = arr.join('');
//     for (let q = 0; q < quantity.value; q ++) {
//     const randNum1 = Math.floor(Math.random() * (250 - 0) + 1);
//     const randNum2 = Math.floor(Math.random() * (250 - 0) + 1);
//     const randNum3 = Math.floor(Math.random() * (250 - 0) + 1);
//     const divBox = document.querySelector(`.divNum${q}`);
//     divBox.style.backgroundColor = `rgb(${randNum1}, ${randNum2}, ${randNum3})`;
//     divBox.style.width = `${50}px`;
//     divBox.style.height = `${50}px`;
//     divBox.style.margin = `${50}px`;
// }
// };

// create.addEventListener("click", createElements);
// destroy.addEventListener("click", deleteElements);
