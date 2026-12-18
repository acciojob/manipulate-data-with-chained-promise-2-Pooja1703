let output = document.getElementById("output");

let arr = [1, 2, 3, 4];

function firstPromise() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(arr);
    }, 3000);
  });
}

firstPromise()
  .then((result) => {
    let even = result.filter(num => num % 2 === 0);

    return new Promise((resolve) => {
      setTimeout(() => {
        output.innerText = even;
        resolve(even);
      }, 1000);
    });
  })

  .then((result) => {
    let multiply = result.map(num => num * 2);

    return new Promise((resolve) => {
      setTimeout(() => {
        output.innerText = multiply;
        resolve(multiply);
      }, 2000);
    });
  });
