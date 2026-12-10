const logboek = `14:00 IN 12
14:05 IN 25
14:20 UIT 7
14:30 IN 6
14:45 UIT 20
15:00 UIT 16`;

const regels = logboek.split("\n");
let opHetIJs = 0;
let hoogsteAantal = 0;

for (const regel of regels) {
  const delen = regel.split(" ");
  const richting = delen[1];
  const aantal = Number(delen[2]);

  if (richting === "IN") {
    opHetIJs += aantal;
  } else {
    opHetIJs -= aantal;
  }

  if (opHetIJs > hoogsteAantal) {
    hoogsteAantal = opHetIJs;
  }
}

console.log(hoogsteAantal);