const slinger = "##.###..#.####.#";

let huidigStuk = 0;
let langsteStuk = 0;

for (const lichtje of slinger) {
  if (lichtje === "#") {
    huidigStuk++;

    if (huidigStuk > langsteStuk) {
      langsteStuk = huidigStuk;
    }
  } else {
    huidigStuk = 0;
  }
}

console.log(langsteStuk);