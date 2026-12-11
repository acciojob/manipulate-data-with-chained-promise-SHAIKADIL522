const output = document.getElementById("output");

function getNumbers() {
  return new Promise((resolve) => {
    setTimeout(() => resolve([1, 2, 3, 4]), 3000);
  });
}

function filterOdds(arr, start) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const evens = arr.filter((n) => n % 2 === 0);
      output.textContent = evens.join(",");
      resolve(evens);
    }, 1000 - (Date.now() - start));
  });
}

function doubleEvens(arr, start) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const doubled = arr.map((n) => n * 2);
      output.textContent = doubled.join(",");
      resolve(doubled);
    }, 2000 - (Date.now() - start));
  });
}

getNumbers()
  .then((arr) => {
    const start = Date.now();
    return filterOdds(arr, start).then((evens) => doubleEvens(evens, start));
  });