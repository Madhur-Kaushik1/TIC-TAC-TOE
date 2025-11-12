const one = document.querySelector(".box1");
const two = document.querySelector(".box2");
const three = document.querySelector(".box3");
const four = document.querySelector(".box4");
const five = document.querySelector(".box5");
const six = document.querySelector(".box6");
const seven = document.querySelector(".box7");
const eight = document.querySelector(".box8");
const nine = document.querySelector(".box9");
const reset = document.getElementById("do");

arr = [one, two, three, four, five, six, seven, eight, nine];
let curr = "x";
const X = '<i class="fa-solid fa-xmark"></i>';
const O = '<i class="fa-solid fa-o"></i>';

const reset_fun = () => {
  arr.forEach((element) => {
    element.innerHTML = "";
    delete element.dataset.value;
  });

  curr = "x";
};

const draw = () => {
  return arr.every((element) => element.dataset.value);
};

reset.onclick = reset_fun;

arr.forEach((element) => {
  element.addEventListener("click", () => {
    if (element.innerHTML.trim() !== "") {
      return;
    } else if (curr === "x") {
      element.innerHTML = X;
      element.dataset.value = "X";
      curr = "o";
    } else {
      element.innerHTML = O;
      element.dataset.value = "O";
      curr = "x";
    }

    winner();
  });
});

winning_pattern = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
  [1, 4, 7],
  [2, 5, 8],
  [3, 6, 9],
  [1, 5, 9],
  [3, 5, 7],
];

const winner = () => {
  for (let i of winning_pattern) {
    const [a, b, c] = i;

    const A = arr[a - 1].dataset.value;
    const B = arr[b - 1].dataset.value;
    const C = arr[c - 1].dataset.value;

    if (A === "X" && B == "X" && C == "X") {
      alert("X Wins!");
      reset_fun();
      return;
    } else if (A === "O" && B == "O" && C == "O") {
      alert("O wins!");
      reset_fun();
      return;
    }
  }

  if (draw()) {
    alert("It's a draw!");
    reset_fun();
  }
};
