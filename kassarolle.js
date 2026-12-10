const tekst = `wafels
3.50
7.00
3.50

glühwein
4.00
4.00
4.00
8.00

kerstballen
12.95

oliebollen
2.50
5.00
2.50
5.00

wafels
3.50
3.50`;

const rollen = tekst.trim().split("\n\n");
const omzetPerKraam = {};

for (const rol of rollen) {
  const regels = rol.split("\n");
  const naam = regels[0];
  let omzet = 0;

  for (let i = 1; i < regels.length; i++) {
    omzet += Number(regels[i]);
  }

  if (omzetPerKraam[naam] === undefined) {
    omzetPerKraam[naam] = 0;
  }

  omzetPerKraam[naam] += omzet;
}

let hoogsteOmzet = 0;

for (const naam in omzetPerKraam) {
  if (omzetPerKraam[naam] > hoogsteOmzet) {
    hoogsteOmzet = omzetPerKraam[naam];
  }
}

console.log(hoogsteOmzet.toFixed(2));