const output = document.getElementById("output");

function getNumbers() {
  return new Promise((resolve) => {
    setTimeout(() => resolve([1, 2, 3, 4]), 3000);
  });
}

function filterOdds(arr) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const evens = arr.filter((n) => n % 2 === 0);
      output.textContent = evens.join(",");
      resolve(evens);
    }, 1000);
  });
}

function doubleEvens(evensPromise) {
  return new Promise((resolve) => {
    setTimeout(() => {
      evensPromise.then((evens) => {
        const doubled = evens.map((n) => n * 2);
        output.textContent = doubled.join(",");
        resolve(doubled);
      });
    }, 2000);
  });
}

getNumbers().then((arr) => {
  const evensPromise = filterOdds(arr);
  return doubleEvens(evensPromise);
});