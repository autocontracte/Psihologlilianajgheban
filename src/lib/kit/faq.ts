import { PRET_PARTE_LEI } from "../ghid/parti";

/* Întrebările frecvente despre ghidul pe părți. Le folosesc pagina /kit (lista
   și datele pentru Google) și Ana, ca să răspundă la fel ca pagina. */
export const INTREBARI_FRECVENTE = [
  {
    q: "Cum funcționează?",
    a: `Alegi situația care ți se potrivește și completezi chestionarul ei, gratuit, în jur de 5 minute. Primești imediat o interpretare generală și afli care ghid ți se potrivește. Dacă vrei, iei ghidul respectiv cu ${PRET_PARTE_LEI} lei: primești raportul tău personal, scris pe răspunsurile tale, și ghidul, într-un singur PDF.`,
  },
  {
    q: `Ce primesc pentru ${PRET_PARTE_LEI} de lei?`,
    a: "Raportul tău personal (rezumat, analiza fiecărei zone, resurse, lucruri la care să fii atent, plan pe 30 de zile, întrebări de reflecție și ordinea în care să citești capitolele), pe ecran și în PDF, plus ghidul ales, scris de Liliana Jgheban.",
  },
  {
    q: "De unde știu ce ghid mi se potrivește?",
    a: "Din chestionar. Primele întrebări sunt despre situația ta (dacă sunteți împreună, în despărțire sau după divorț, dacă aveți copii), iar rezultatul îți spune ce ghid te privește cel mai direct. Poți alege și alt ghid, dacă simți că ți se potrivește mai bine.",
  },
  {
    q: "Pot lua mai multe ghiduri?",
    a: "Da. Fiecare ghid se ia separat, cu raportul personal scris pe răspunsurile din chestionarul care te-a dus la el.",
  },
  {
    q: "Este un test psihologic acreditat?",
    a: "Nu. Este un instrument de reflecție și autocunoaștere, creat pe baza experienței clinice a Lilianei și a ghidurilor ei, nu un test psihologic standardizat. Nu pune diagnostice. Pentru o evaluare psihologică propriu-zisă, te poți programa la o ședință.",
  },
  {
    q: "Cine scrie raportul personal?",
    a: "Scorurile se calculează din răspunsurile tale. Raportul detaliat e generat automat, pornind de la răspunsuri și de la principiile din ghidul respectiv, cu reguli stricte: fără diagnostice, fără sfaturi juridice sau medicale, fără să-ți spună ce decizie să iei.",
  },
  {
    q: "Ce se întâmplă cu răspunsurile mele?",
    a: "Sunt confidențiale și sunt folosite doar pentru rezultatul și raportul tău, accesibile doar prin linkul tău personal.",
  },
  {
    q: "Înlocuiește o ședință de terapie?",
    a: "Nu. E psihoeducație, un punct de plecare bun. O ședință îți oferă ce nu poate oferi un raport: pe cineva care te ascultă și lucrează cu tine, pe situația ta.",
  },
];
