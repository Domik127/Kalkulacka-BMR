# TypeScript: JavaScript, který dokáže předcházet chybám

*Úvod do moderního programování webových aplikací na příkladu interaktivní BMI kalkulačky.*

## 1. Proč potřebujeme TypeScript?

Představte si, že vytváříte webovou aplikaci, která dokáže vypočítat index tělesné hmotnosti (BMI). Uživatel zadá své jméno, hmotnost a výšku. Aplikace vypočítá BMI, zařadí výsledek do příslušné kategorie a uloží jej do přehledné tabulky.

Na první pohled jde o poměrně jednoduchý úkol. Základy HTML, CSS a JavaScriptu už známe, takže dokážeme vytvořit formulář, zpracovat uživatelský vstup a zobrazit výsledek.

Co když ale uživatel zadá místo hmotnosti text? Co když se některý HTML prvek nepodaří najít? Co když se do pole výsledků omylem uloží objekt, ve kterém hmotnost nebude číslo, ale řetězec? A jak zajistíme, aby funkce pro vyhodnocení BMI vracela pouze jednu ze čtyř přípustných kategorií?

S některými problémy si JavaScript poradí. Jiné mohou způsobit chybu, která se projeví až při spuštění programu. A právě zde přichází ke slovu **TypeScript (TS)**.

TypeScript je programovací jazyk vyvinutý společností Microsoft. Vychází z JavaScriptu, zachovává jeho základní syntaxi a rozšiřuje ho především o systém statických datových typů. Díky nim můžeme přesněji popsat, s jakými údaji aplikace pracuje, jak mají vypadat její objekty a jaké hodnoty smějí funkce přijímat a vracet.

Nejde tedy o náhradu JavaScriptu, ale o jeho rozšíření, které pomáhá vytvářet přehlednější a spolehlivější programy.

### JavaScript nám dovolí téměř všechno

Podívejme se na jednoduchý příklad:

```javascript
let hmotnost = 75;
hmotnost = "sedmdesát pět";
```

JavaScript takový zápis bez problémů přijme. Proměnná nejprve obsahuje číslo a potom textový řetězec.

To je pro dynamicky typovaný jazyk zcela normální. Jenže pokud s proměnnou později počítáme, můžeme získat nesprávný výsledek.

V TypeScriptu můžeme napsat:

```typescript
let hmotnost: number = 75;
hmotnost = "sedmdesát pět"; // Typová chyba
```

Zápis `: number` stanoví, že proměnná má obsahovat číslo. Jakmile se do ní pokusíme přiřadit řetězec, TypeScript nás upozorní.

Vývojové prostředí, například Visual Studio Code, dokáže podobné chyby označit už během psaní programu. Není tedy nutné čekat, až aplikaci spustíme a zjistíme, že něco nefunguje.

### Co znamená statické typování?

Statické typování znamená, že programovací prostředí dokáže kontrolovat datové typy před spuštěním programu.

JavaScript je dynamicky typovaný jazyk: typ patří hodnotě a proměnná může během vykonávání programu odkazovat na hodnoty různých typů.

TypeScript naproti tomu sleduje, jaké hodnoty mohou být do určité proměnné přiřazeny, a kontroluje, zda s nimi pracujeme odpovídajícím způsobem.

To však neznamená, že TypeScript automaticky zabrání všem chybám. Dokáže například poznat, že předáváme text do funkce očekávající číslo. Nedokáže ale sám rozhodnout, zda jsme použili správný matematický vzorec.

**TypeScript kontroluje především správné zacházení s datovými typy. Správnost algoritmů a význam hodnot musí nadále zajistit programátor.**

---

## 2. Jak TypeScript vlastně funguje?

TypeScript používá příponu `.ts`. Základní rozdíl oproti JavaScriptu spočívá v tom, že běžný webový prohlížeč přímo nespouští TypeScriptový zdrojový kód. Před použitím v prohlížeči ho proto převedeme na JavaScript.

K tomu slouží překladač TypeScriptu, označovaný jako **TypeScript Compiler**, zkráceně `tsc`.

```text
      app.ts
    TypeScript
        │
        ▼
  Kontrola datových typů
        │
        ▼
  TypeScript Compiler
        │
        ▼
      app.js
    JavaScript
        │
        ▼
  Webový prohlížeč
        │
        ▼
  Výsledná aplikace
```

Tomuto převodu se často říká *transpilace*, protože převádíme zdrojový kód z jednoho programovacího jazyka do jiného na podobné úrovni abstrakce.

Zkusme jednoduchou ukázku z naší BMI kalkulačky.

**TypeScript (`app.ts`):**

```typescript
function vypocitejBMI(
  hmotnost: number,
  vyskaCm: number
): number {
  const vyskaM = vyskaCm / 100;
  return hmotnost / (vyskaM * vyskaM);
}
```

**Výsledný JavaScript (`app.js`):**

```javascript
function vypocitejBMI(hmotnost, vyskaCm) {
  const vyskaM = vyskaCm / 100;
  return hmotnost / (vyskaM * vyskaM);
}
```

Všimněte si, že z výsledného programu zmizely deklarace `: number`.

Proč? Protože tyto informace potřeboval především překladač během kontroly zdrojového kódu. Prohlížeč už je nepotřebuje.

TypeScript tedy do výsledné aplikace obvykle nepřidává žádnou novou vrstvu typové kontroly při běhu. Statická typová kontrola probíhá předem.

Důležitou výhodou je, že **nemusíme opouštět znalosti JavaScriptu**. Nadále používáme stejné proměnné, funkce, cykly, pole, podmínky i události. Jen je můžeme přesněji popisovat.

---

## 3. Seznamujeme se s projektem BMI kalkulačka

Naše ukázková aplikace je určena pro orientační vyhodnocování BMI dospělých osob.

Po zadání jména, hmotnosti a výšky vypočítá BMI podle vzorce:

\[
BMI=\frac{m}{h^2}
\]

kde \(m\) představuje hmotnost v kilogramech a \(h\) výšku v metrech.

Výslednou hodnotu program zařadí do jedné ze čtyř kategorií.

| Kategorie | Rozmezí BMI |
|---|---|
| Podváha | méně než 18,5 |
| Běžné rozmezí | 18,5 až méně než 25 |
| Nadváha | 25 až méně než 30 |
| Obezita | 30 a více |

BMI je pouze orientační ukazatel. Nezohledňuje například individuální složení těla a samo o sobě nepředstavuje lékařskou diagnózu.

Z hlediska programování nás ovšem zajímá především to, jak aplikace zpracovává údaje a jak TypeScript pomáhá kontrolovat jejich správnost.

Aplikace obsahuje vstupní formulář, tabulku výsledků, nabídku možností řazení a tlačítko pro odstranění uložených záznamů.

Je tvořena čtyřmi soubory:

| Soubor | Úloha |
|---|---|
| `index.html` | Struktura stránky, formulář, tabulka a vzhled |
| `app.ts` | Zdrojový kód programu v TypeScriptu |
| `app.js` | Přeložený JavaScript používaný prohlížečem |
| `tsconfig.json` | Konfigurace překladače TypeScriptu |

Soubor `index.html` využívá pro stylování také Tailwind CSS. Ten však není podmínkou použití TypeScriptu. Stejnou aplikaci bychom mohli stylovat běžným CSS.

Program v `app.ts` je rozdělen do osmi logických částí, od deklarace datových typů přes výpočty a práci s formulářem až po správu tabulky.

Na těchto částech si vysvětlíme nejdůležitější vlastnosti TypeScriptu.

---

## 4. Základní datové typy: jak popsat naše hodnoty

Začněme od nejjednodušších údajů, se kterými program pracuje.

BMI kalkulačka potřebuje jméno osoby, hmotnost, výšku a vypočtenou hodnotu BMI.

Jednotlivé proměnné bychom mohli deklarovat například takto:

```typescript
let jmeno: string = "Jana";
let hmotnost: number = 68;
let vyska: number = 172;
let bmi: number = 0;
```

Za názvem proměnné následuje dvojtečka a požadovaný datový typ.

Nejdůležitější základní typy TypeScriptu jsou:

| Typ | Význam | Příklad |
|---|---|---|
| `string` | Textový řetězec | `"Jana"` |
| `number` | Číslo | `68`, `172.5` |
| `boolean` | Logická hodnota | `true`, `false` |
| `null` | Záměrná absence hodnoty | `null` |
| `undefined` | Nedefinovaná hodnota | `undefined` |

Typ `number` používáme pro celá i desetinná čísla. TypeScript pro běžné číselné proměnné nerozlišuje samostatné typy `integer` a `float`.

### Musíme všude uvádět datové typy?

Nemusíme. TypeScript umí v mnoha situacích datový typ automaticky odvodit.

Tomuto mechanismu říkáme **type inference**, tedy odvozování typů.

```typescript
const jmeno = "Jana";
const hmotnost = 68;
const vyska = 172;
```

Překladač správně rozpozná, že `jmeno` je řetězec a zbývající hodnoty jsou čísla.

Podobně v původním programu:

```typescript
const vyskaM = vyskaCm / 100;
```

TypeScript ví, že `vyskaCm` je číslo. Proto dokáže odvodit také číselný typ výsledku.

Není tedy nutné psát:

```typescript
const vyskaM: number = vyskaCm / 100;
```

Přesto je tento zápis správný.

Odvozování typů představuje zásadní výhodu TypeScriptu: získáme typovou kontrolu, ale nemusíme zatěžovat každou proměnnou rozsáhlými deklaracemi.

### Rozdíl mezi `let` a `const`

Stejně jako v JavaScriptu používáme `let` pro proměnné, kterým můžeme později přiřazovat nové hodnoty, a `const` pro vazby, které nelze znovu přiřadit.

```typescript
let hmotnost: number = 68;
hmotnost = 70; // V pořádku

const vyska: number = 172;
// vyska = 175; // Chyba
```

Důležité je, že `const` neznamená automatickou neměnnost celého objektu nebo pole. Zabraňuje pouze novému přiřazení do stejné proměnné.

Právě této vlastnosti později využijeme při ukládání výsledků.

---

## 5. Vlastní typy: když potřebujeme popsat složitější data

Základní datové typy nestačí pro reprezentaci celého výsledku jedné osoby.

U každého záznamu potřebujeme uchovávat jméno, hmotnost, výšku, BMI a kategorii. Kdybychom pro každou vlastnost použili samostatné pole, program by se rychle stal nepřehledným.

V JavaScriptu můžeme všechny informace spojit do jednoho objektu:

```javascript
const osoba = {
  jmeno: "Jana",
  hmotnost: 68,
  vyska: 172,
  bmi: 23,
  kategorie: "Běžné rozmezí"
};
```

TypeScript nám umožňuje předem určit, jak má struktura podobného objektu vypadat.

### Typový alias pomocí `type`

Nejprve se podívejme na první část souboru `app.ts`:

```typescript
type Kategorie =
  "Podváha" |
  "Běžné rozmezí" |
  "Nadváha" |
  "Obezita";
```

Tento zápis vytváří nový pojmenovaný typ `Kategorie`.

Není to běžný textový řetězec, do kterého můžeme uložit cokoliv. Povolené jsou pouze čtyři uvedené hodnoty.

```typescript
let kategorie: Kategorie;

kategorie = "Nadváha"; // Správně
kategorie = "Výborně"; // Typová chyba
```

Tento mechanismus využívá dva důležité principy TypeScriptu.

Prvním jsou **literal types**, tedy typy představující konkrétní hodnoty. Například `"Podváha"` zde není pouze řetězec, ale také označení přípustné hodnoty.

Druhým jsou **union types**, tedy sjednocení typů.

Symbol `|` znamená „nebo“. Proměnná tedy může obsahovat jednu z uvedených variant.

Podobně je v naší aplikaci definován způsob řazení:

```typescript
type Razeni =
  "bmi-vzestupne" |
  "bmi-sestupne" |
  "jmeno";
```

Tím popisujeme tři režimy, se kterými aplikace počítá.

Takové řešení je výrazně bezpečnější než pracovat všude s libovolnými textovými řetězci. Kdybychom například omylem použili `"bmi-vzestup"`, TypeScript může na nesoulad upozornit.

### Rozhraní pomocí `interface`

Nyní přichází na řadu celá struktura záznamu:

```typescript
interface ZaznamBMI {
  jmeno: string;
  hmotnost: number;
  vyska: number;
  bmi: number;
  kategorie: Kategorie;
}
```

Klíčové slovo `interface` definuje rozhraní, které v našem případě popisuje vlastnosti objektu.

Každý objekt typu `ZaznamBMI` musí obsahovat všech pět uvedených vlastností ve správných typech.

```typescript
const osoba: ZaznamBMI = {
  jmeno: "Jana",
  hmotnost: 68,
  vyska: 172,
  bmi: 23,
  kategorie: "Běžné rozmezí"
};
```

Kdybychom omylem napsali:

```typescript
const osoba: ZaznamBMI = {
  jmeno: "Jana",
  hmotnost: "68",
  vyska: 172,
  bmi: 23,
  kategorie: "Běžné rozmezí"
};
```

překladač by upozornil na chybný typ hmotnosti.

Podobně by rozpoznal chybějící povinnou vlastnost nebo nepovolenou kategorii.

Rozhraní tedy představuje jakousi **datovou smlouvu**, kterou musí objekty dodržovat.

Všimněte si také, že `Kategorie` a `ZaznamBMI` nejsou běžné proměnné nebo objekty vytvářené při spuštění programu. Jde o popisy typů, které slouží TypeScriptu při kontrole zdrojového kódu.

### Jaký je rozdíl mezi `type` a `interface`?

Obě konstrukce umožňují vytvářet vlastní pojmenované typy. Pro jednoduché objekty se jejich možnosti částečně překrývají.

`type` je univerzálnější pro pojmenování různých typových výrazů, například sjednocení konkrétních hodnot. `interface` se velmi dobře hodí pro popis struktur objektů a jejich rozšiřování.

Proto je v naší aplikaci vhodně použita kombinace obou konstrukcí: `type` vymezuje povolené hodnoty kategorií a `interface` popisuje kompletní záznam osoby.

---

## 6. Typovaná pole: bezpečná paměť aplikace

Aplikace nepracuje pouze s jedním člověkem. Umožňuje průběžně přidávat další osoby a jejich výsledky zobrazovat v tabulce.

K jejich uchovávání použijeme pole.

V JavaScriptu bychom mohli napsat:

```javascript
const zaznamy = [];
```

Takové pole může obsahovat prakticky libovolné hodnoty.

TypeScript nabízí přesnější zápis:

```typescript
const zaznamy: ZaznamBMI[] = [];
```

Výraz `ZaznamBMI[]` označuje pole objektů typu `ZaznamBMI`.

Díky tomu TypeScript kontroluje také hodnoty, které do pole přidáváme.

```typescript
zaznamy.push(osoba);     // Správně
zaznamy.push("Jana");    // Typová chyba
```

Zápis hranatých závorek není vyhrazen pouze vlastním typům.

```typescript
const jmena: string[] = ["Jana", "Petr"];
const hodnoty: number[] = [18.5, 22.8, 30.2];
```

Stejně můžeme vytvářet pole čísel, řetězců, logických hodnot nebo objektů.

### Proč je pole deklarované pomocí `const`?

Naše aplikace používá:

```typescript
const zaznamy: ZaznamBMI[] = [];
```

Možná vás překvapí, že do takového pole později přidáváme nové záznamy a dokonce měníme jejich pořadí.

Není to v rozporu s `const`?

Není. `const` brání přiřazení jiného pole do proměnné `zaznamy`, ale nezabraňuje měnit obsah existujícího pole.

Proto jsou následující operace povolené:

```typescript
zaznamy.push(osoba);
zaznamy.sort((a, b) => a.bmi - b.bmi);
zaznamy.length = 0;
```

Všechny totiž upravují obsah původního pole, aniž by proměnné přiřazovaly nové pole.

Tuto vlastnost využijeme také při mazání výsledků.

---

## 7. Typované funkce: parametry a návratové hodnoty

Jednou z největších předností TypeScriptu je možnost přesně deklarovat vstupy a výstupy funkcí.

Podívejme se na výpočet BMI:

```typescript
function vypocitejBMI(
  hmotnost: number,
  vyskaCm: number
): number {
  const vyskaM = vyskaCm / 100;
  return hmotnost / (vyskaM * vyskaM);
}
```

Funkce přijímá dva parametry typu `number` a vrací jednu číselnou hodnotu.

Typy parametrů zapisujeme za jejich názvy. Typ návratové hodnoty uvádíme za závorkou se seznamem parametrů.

Díky tomu bude následující volání správné:

```typescript
const bmi = vypocitejBMI(68, 172);
```

Ale například tento zápis vyvolá typovou chybu:

```typescript
const bmi = vypocitejBMI("68 kg", 172);
```

První argument totiž není číslo.

### Funkce může vracet vlastní typ

Druhá důležitá funkce aplikace určuje kategorii BMI:

```typescript
function urciKategorii(bmi: number): Kategorie {
  if (bmi < 18.5) return "Podváha";
  if (bmi < 25) return "Běžné rozmezí";
  if (bmi < 30) return "Nadváha";
  return "Obezita";
}
```

Zajímavý je návratový typ `Kategorie`.

Funkce totiž nemůže podle deklarace vrátit libovolný řetězec. Musí vracet některou ze čtyř dříve definovaných hodnot.

Kdybychom do programu omylem přidali:

```typescript
return "Normální váha";
```

TypeScript by upozornil, že tento text nepatří mezi povolené varianty typu `Kategorie`.

Zde vidíme důležitou souvislost: **vlastní datové typy lze využít nejen u proměnných a objektů, ale také jako součást rozhraní funkcí.**

### Funkce bez návratové hodnoty: `void`

Některé funkce mají za úkol provést určitou činnost, aniž by vracely výsledek.

Příkladem je:

```typescript
function seradZaznamy(): void {
  // Seřazení výsledků
}
```

Návratový typ `void` vyjadřuje, že funkci nepoužíváme k získání návratové hodnoty.

Stejný typ je uveden u funkce `vykresliTabulku()`, protože jejím úkolem je upravovat obsah HTML dokumentu.

V běžném JavaScriptu taková funkce při dokončení bez příkazu `return` vrátí hodnotu `undefined`. Typ `void` zde především popisuje její zamýšlené použití.

---

## 8. TypeScript a HTML: práce s DOM

Výpočty představují pouze jednu část aplikace. Potřebujeme také získávat hodnoty z HTML formuláře a zobrazovat výsledky na stránce.

K tomu slouží DOM (*Document Object Model*), který známe z JavaScriptu.

V HTML máme například:

```html
<input
  id="hmotnost"
  name="hmotnost"
  type="number"
  min="1"
  step="any"
  required
>
```

A ve zdrojovém TypeScriptu:

```typescript
const hmotnostInput =
  document.querySelector("#hmotnost") as HTMLInputElement;
```

Metoda `querySelector()` vyhledá prvek odpovídající CSS selektoru.

Z JavaScriptu už ji pravděpodobně známe. Novinkou je zde část:

```typescript
as HTMLInputElement
```

### Co znamená `as`?

Konstrukce `as` představuje **type assertion**, tedy typové tvrzení.

Překladači říkáme, že s výsledkem vyhledávání chceme pracovat jako s objektem typu `HTMLInputElement`.

Podobně aplikace používá:

```typescript
const formular =
  document.querySelector("#bmi-form") as HTMLFormElement;

const razeniInput =
  document.querySelector("#razeni") as HTMLSelectElement;

const radky =
  document.querySelector("#radky") as HTMLTableSectionElement;

const vymazat =
  document.querySelector("#vymazat") as HTMLButtonElement;
```

Jednotlivé typy odpovídají konkrétním HTML prvkům.

| Typ | HTML prvek |
|---|---|
| `HTMLInputElement` | `<input>` |
| `HTMLFormElement` | `<form>` |
| `HTMLSelectElement` | `<select>` |
| `HTMLButtonElement` | `<button>` |
| `HTMLTableElement` | `<table>` |
| `HTMLTableSectionElement` | `<tbody>`, `<thead>` nebo `<tfoot>` |
| `HTMLParagraphElement` | `<p>` |

Proč je to užitečné?

Protože různé HTML prvky mají různé vlastnosti a metody. Například vstupní pole poskytuje vlastnosti `value` a `valueAsNumber`, zatímco formulář nabízí metodu `reset()`.

Pokud TypeScript zná konkrétní typ prvku, může nabízet odpovídající vlastnosti v editoru a kontrolovat jejich používání.

### Typové tvrzení není ověření existence

Je velmi důležité pochopit, že `as HTMLInputElement` skutečně neověřuje, zda nalezený prvek existuje nebo zda jde o input.

Pokud v HTML uvedeme nesprávné ID, `querySelector()` stále může vrátit `null`.

Proto aplikace obsahuje také kontrolu:

```typescript
if (!formular || !jmenoInput || !hmotnostInput ||
    !vyskaInput || !razeniInput || !radky ||
    !tabulka || !prazdne || !pocet ||
    !stav || !vymazat) {
  throw new Error(
    "V HTML chybí některý požadovaný prvek."
  );
}
```

Tato kontrola už skutečně probíhá za běhu programu.

Je užitečným příkladem rozdílu mezi statickou kontrolou TypeScriptu a skutečným ověřováním programu při vykonávání.

Pro ještě důslednější typovou bezpečnost bychom mohli prvek vyhledat bez typového tvrzení:

```typescript
const vstup =
  document.querySelector<HTMLInputElement>("#hmotnost");

if (vstup === null) {
  throw new Error("Vstupní pole neexistuje.");
}
```

Zde TypeScript od začátku ví, že hodnota může být `HTMLInputElement` nebo `null`, a po kontrole ji dokáže bezpečně zúžit.

---

## 9. Získávání hodnot z formuláře a jejich validace

Po odeslání formuláře potřebujeme získat zadané údaje.

V JavaScriptu bychom u textového pole použili vlastnost `value`. Ta vrací řetězec.

TypeScript tuto vlastnost zná také:

```typescript
const jmeno: string = jmenoInput.value.trim();
```

Metoda `trim()` odstraní bílé znaky ze začátku a konce řetězce.

U číselných vstupů však aplikace postupuje jinak:

```typescript
const hmotnost: number = hmotnostInput.valueAsNumber;
const vyska: number = vyskaInput.valueAsNumber;
```

Vlastnost `valueAsNumber` u číselného vstupu vrací číselnou hodnotu.

To je výhodné, protože nepotřebujeme samostatně volat například:

```typescript
const hmotnost = Number(hmotnostInput.value);
```

Zde je ovšem jeden podstatný rozdíl.

### Číslo ještě nemusí být platné číslo

TypeScript rozpozná `valueAsNumber` jako typ `number`. Přesto může být výsledkem například zvláštní číselná hodnota `NaN` (*Not a Number*), pokud není k dispozici platný číselný údaj.

Taková hodnota patří v JavaScriptu pod číselný typ, ale pro náš výpočet je nepoužitelná.

Proto následuje validace:

```typescript
if (jmeno === "" || !Number.isFinite(hmotnost) ||
    !Number.isFinite(vyska) ||
    hmotnost <= 0 || vyska <= 0) {

  stav.textContent =
    "Vyplňte platné jméno, hmotnost a výšku.";

  return;
}
```

Funkce `Number.isFinite()` ověřuje, zda je hodnota konečné číslo, tedy nikoliv `NaN`, `Infinity` nebo `-Infinity`.

Další podmínky zajišťují, že hmotnost i výška jsou kladné.

Jestliže některá kontrola neprojde, zobrazí se chybová zpráva a příkaz `return` ukončí další zpracování formuláře.

Příklad názorně dokládá, že **typová kontrola a validace dat jsou dvě odlišné, ale vzájemně se doplňující věci**.

TypeScript ověřuje, zda s hodnotou zacházíme jako s příslušným datovým typem. Validace kontroluje, zda konkrétní hodnota splňuje požadavky naší aplikace.

Současná aplikace ověřuje kladné konečné hodnoty. Neověřuje však například medicínsky realistické rozmezí hmotnosti a výšky nebo věk osoby. To by mohlo být předmětem jejího dalšího rozšíření.

---

## 10. Události: jak aplikace reaguje na uživatele

Webové aplikace obvykle čekají na určité události: kliknutí, změnu hodnoty nebo odeslání formuláře.

V JavaScriptu k tomu používáme metodu `addEventListener()`.

TypeScript podporuje stejný postup, ale dovoluje přesněji popsat i objekt události.

Naše aplikace obsahuje:

```typescript
formular.addEventListener(
  "submit",
  (udalost: SubmitEvent): void => {
    udalost.preventDefault();

    // Další zpracování formuláře
  }
);
```

V původním souboru je celý zápis na jednom úseku programu, zde jsme ho pouze zkrátili pro vysvětlení.

`SubmitEvent` označuje typ události související s odesláním formuláře.

Návratový typ `void` vyjadřuje, že obslužná funkce nevrací výsledek, který by naše aplikace dále využívala.

### Proč používáme `preventDefault()`?

Standardním chováním formuláře je jeho odeslání podle nastavených HTML pravidel, což může vést například k načtení nové stránky.

My ale chceme údaje zpracovat přímo v JavaScriptu, bez obnovení dokumentu.

Proto zavoláme:

```typescript
udalost.preventDefault();
```

Následně přečteme hodnoty, provedeme validaci, vypočítáme BMI a vytvoříme nový záznam.

### Šipkové funkce zůstávají stejné

Obslužná funkce používá šipkovou syntaxi:

```typescript
(udalost: SubmitEvent): void => {
  // Kód
}
```

Jde o stejný princip jako v JavaScriptu, pouze doplněný o typ parametru a návratovou hodnotu.

Podobně je zapsána také reakce na tlačítko pro vymazání:

```typescript
vymazat.addEventListener("click", (): void => {
  zaznamy.length = 0;
  vykresliTabulku();

  stav.textContent =
    "Všechny záznamy byly vymazány.";
});
```

Zde funkce nemá žádné deklarované parametry. Událost nepotřebujeme zpracovávat, protože pouze mažeme obsah pole.

---

## 11. Od výpočtu k objektu: jak vzniká jeden záznam

Po ověření vstupů provede program dvě důležité operace:

```typescript
const bmi = vypocitejBMI(hmotnost, vyska);
const kategorie = urciKategorii(bmi);
```

TypeScript automaticky odvodí, že `bmi` je číslo a `kategorie` má typ `Kategorie`, protože zná návratové typy obou funkcí.

Nyní můžeme výsledky spojit do objektu:

```typescript
const novyZaznam: ZaznamBMI = {
  jmeno,
  hmotnost,
  vyska,
  bmi,
  kategorie
};
```

Zápis je kratší než klasická podoba:

```typescript
const novyZaznam: ZaznamBMI = {
  jmeno: jmeno,
  hmotnost: hmotnost,
  vyska: vyska,
  bmi: bmi,
  kategorie: kategorie
};
```

JavaScript totiž umožňuje používat zkrácený zápis vlastností objektu, pokud se jejich názvy shodují s názvy proměnných.

TypeScript tuto syntaxi samozřejmě zachovává.

Nový objekt následně vložíme do pole:

```typescript
zaznamy.push(novyZaznam);
```

Protože pole je typu `ZaznamBMI[]`, překladač kontroluje, zda do něj přidáváme odpovídající objekt.

Nakonec zavoláme:

```typescript
vykresliTabulku();
```

Tato funkce zajistí aktualizaci výsledků na webové stránce.

Celý postup zpracování lze shrnout následujícím schématem:

```text
   Odeslání HTML formuláře
              │
              ▼
      Načtení hodnot
              │
              ▼
     Validace vstupů
              │
              ▼
        Výpočet BMI
              │
              ▼
      Určení kategorie
              │
              ▼
   Vytvoření ZaznamBMI
              │
              ▼
   Přidání do pole zaznamy
              │
              ▼
     Seřazení výsledků
              │
              ▼
    Aktualizace tabulky
```

Na tomto postupu je dobře vidět, jak jednotlivé typy vzájemně spolupracují. Typy nejsou izolované deklarace, ale propojují vstupní údaje, výpočty, datové objekty a zobrazování výsledků.

---

## 12. Řazení záznamů: TypeScript a metody polí

Aplikace umožňuje seřadit výsledky podle BMI vzestupně, sestupně nebo abecedně podle jména.

Uživatel vybírá způsob řazení pomocí HTML prvku `<select>`.

V TypeScriptu máme definován typ:

```typescript
type Razeni =
  "bmi-vzestupne" |
  "bmi-sestupne" |
  "jmeno";
```

A samotná funkce vypadá takto:

```typescript
function seradZaznamy(): void {
  const zpusob = razeniInput.value as Razeni;

  switch (zpusob) {
    case "bmi-vzestupne":
      zaznamy.sort((a, b) => a.bmi - b.bmi);
      break;

    case "bmi-sestupne":
      zaznamy.sort((a, b) => b.bmi - a.bmi);
      break;

    case "jmeno":
      zaznamy.sort((a, b) =>
        a.jmeno.localeCompare(b.jmeno, "cs")
      );
      break;
  }
}
```

Zápis `as Razeni` je dalším příkladem typového tvrzení. Programátor zde deklaruje, že očekává jednu ze tří hodnot definovaných vlastním typem.

Samotné tvrzení však hodnotu získanou z HTML neověřuje. Kdyby HTML obsahovalo jinou možnost, typové tvrzení by ji při běhu programu nezastavilo.

### Jak funguje metoda `sort()`?

Metoda `sort()` seřazuje prvky pole. Pokud jí předáme porovnávací funkci, očekává číselný výsledek.

Záporná hodnota znamená, že první porovnávaný prvek má být před druhým. Kladná hodnota znamená opačné pořadí. Nula označuje z hlediska daného porovnání shodné pořadí.

Proto pro vzestupné řazení čísel používáme:

```typescript
zaznamy.sort((a, b) => a.bmi - b.bmi);
```

Pro sestupné pořadí pouze obrátíme odčítání:

```typescript
zaznamy.sort((a, b) => b.bmi - a.bmi);
```

TypeScript přitom díky typu pole ví, že `a` i `b` jsou objekty typu `ZaznamBMI`. Proto je možné bezpečně přistupovat k vlastnosti `bmi`.

U řazení podle jména používáme:

```typescript
a.jmeno.localeCompare(b.jmeno, "cs")
```

Metoda `localeCompare()` porovnává řetězce s ohledem na jazyková pravidla. Argument `"cs"` označuje češtinu, což je důležité zejména při práci s českými znaky.

### Co je v této části specificky TypeScriptového?

Samotná metoda `sort()` pochází z JavaScriptu. TypeScript k ní však přidává informaci, s jakým typem prvků pracujeme.

Pokud bychom omylem napsali:

```typescript
zaznamy.sort((a, b) => a.body - b.body);
```

překladač upozorní, že typ `ZaznamBMI` nemá vlastnost `body`.

Právě zde začíná být typová kontrola prakticky velmi užitečná. Pomáhá odhalovat překlepy a nesprávné předpoklady o datových strukturách.

---

## 13. Vykreslování tabulky: pole, cykly a DOM

Po změně dat potřebujeme zobrazit aktualizovanou tabulku.

Aplikace k tomu používá funkci:

```typescript
function vykresliTabulku(): void {
  seradZaznamy();
  radky.replaceChildren();

  // Vytvoření jednotlivých řádků
}
```

Metoda `replaceChildren()` bez argumentů odstraní všechny existující potomky daného HTML prvku.

Tím získáme prázdné tělo tabulky, do kterého budeme postupně přidávat nové řádky.

### Procházení typovaného pole

Základní část tvoří metoda `forEach()`:

```typescript
zaznamy.forEach(
  (zaznam: ZaznamBMI, index: number) => {
    const tr = document.createElement("tr");

    // Vytvoření obsahu řádku
  }
);
```

Metoda `forEach()` postupně zavolá zadanou funkci pro každý prvek pole.

Parametr `zaznam` představuje aktuální objekt typu `ZaznamBMI`, zatímco `index` obsahuje jeho pozici v poli.

Protože indexování začíná nulou, zobrazované pořadové číslo vytváříme pomocí:

```typescript
String(index + 1)
```

Funkce `String()` převede číselnou hodnotu na řetězec.

### Pole textových hodnot

Z jednoho záznamu aplikace vytvoří pole hodnot, které budou tvořit jednotlivé buňky tabulky:

```typescript
const hodnoty: string[] = [
  String(index + 1),
  zaznam.jmeno,
  `${zaznam.hmotnost.toLocaleString("cs-CZ")} kg`,
  `${zaznam.vyska.toLocaleString("cs-CZ")} cm`,
  zaznam.bmi.toFixed(1).replace(".", ","),
  zaznam.kategorie
];
```

Ačkoliv původní záznam obsahuje čísla i texty, toto pole obsahuje výhradně řetězce.

Číselné hodnoty totiž převádíme do podoby vhodné pro zobrazení.

Metoda `toLocaleString("cs-CZ")` umožňuje formátovat čísla podle českých jazykových zvyklostí.

Metoda `toFixed(1)` zaokrouhlí číslo pro zobrazení na jedno desetinné místo a vrátí řetězec.

Proto můžeme následně použít:

```typescript
zaznam.bmi.toFixed(1).replace(".", ",")
```

Výsledkem je text s desetinnou čárkou namísto tečky.

Důležité je, že **formátování zobrazení nemění původní číselnou hodnotu BMI uloženou v objektu**. Řazení tedy nadále používá skutečné číslo, nikoliv zaokrouhlený text.

### Dynamické vytváření HTML buněk

Další část vytváří jednotlivé buňky:

```typescript
hodnoty.forEach((hodnota: string) => {
  const td = document.createElement("td");
  td.textContent = hodnota;
  tr.appendChild(td);
});
```

Povšimněte si použití `textContent`.

Na rozdíl od `innerHTML` nevkládá zadaný text jako HTML značky. Pokud tedy uživatel zadá například jméno obsahující znaky `<` nebo `&`, budou interpretovány jako text.

To je nejen vhodné pro zobrazení dat, ale také důležité z bezpečnostního hlediska.

Po vytvoření buněk připojíme celý řádek:

```typescript
radky.appendChild(tr);
```

TypeScript zde kontroluje typy HTML objektů, přístup k jejich vlastnostem i práci s poli. Vlastní vytváření elementů však stále probíhá pomocí známého JavaScriptového DOM API.

---

## 14. Typ `boolean` a podmíněné zobrazování prvků

V aplikaci se pracuje také s logickými hodnotami.

Typ `boolean` může obsahovat pouze `true` nebo `false`.

Příkladem je vlastnost `hidden`, která určuje, zda má být HTML prvek skryt.

V našem programu se objevuje:

```typescript
const n = zaznamy.length;

tabulka.hidden = n === 0;
prazdne.hidden = n !== 0;
```

Pokud pole neobsahuje žádný záznam, tabulka se skryje a zobrazí se zpráva, že zatím nejsou k dispozici žádné výsledky.

Jakmile přidáme první záznam, situace se obrátí.

Operátory `===` a `!==` vracejí logické hodnoty. TypeScript tedy ví, že výraz `n === 0` má typ `boolean`, který odpovídá vlastnosti `hidden`.

### Ternární operátor

V aplikaci se objevuje také následující zápis:

```typescript
pocet.textContent =
  `${n} ${
    n === 1
      ? "záznam"
      : n >= 2 && n <= 4
        ? "záznamy"
        : "záznamů"
  }`;
```

Ve zdrojovém souboru je výraz zapsán na jednom řádku.

Jeho účelem je vytvořit správný český text podle počtu uložených záznamů.

Ternární operátor má obecný tvar:

```typescript
podminka ? hodnotaAno : hodnotaNe
```

Používá se pro jednoduché podmíněné výrazy a je součástí JavaScriptu.

V našem případě je vnořený, aby rozlišoval tři varianty českého množného čísla.

Tento příklad zároveň ukazuje, že TypeScript nijak nenahrazuje základní programovací konstrukce. Podmínky, operátory a logické výrazy fungují stejně jako v JavaScriptu.

---

## 15. Správa paměti: přidávání, řazení a mazání výsledků

Všechna dosud zadaná měření uchováváme v poli:

```typescript
const zaznamy: ZaznamBMI[] = [];
```

Když uživatel odešle formulář, vznikne nový objekt a uloží se pomocí:

```typescript
zaznamy.push(novyZaznam);
```

Potom aplikace překreslí tabulku:

```typescript
vykresliTabulku();
```

Při změně způsobu řazení se zavolá stejná funkce:

```typescript
razeniInput.addEventListener(
  "change",
  vykresliTabulku
);
```

Předáváme zde samotnou funkci jako obslužnou funkci události.

Aplikace tedy nemusí opakovat kód pro kreslení tabulky na několika místech. Vytvořili jsme jednu funkci, kterou voláme vždy, když je potřeba aktualizovat zobrazení.

### Vymazání všech výsledků

Při kliknutí na tlačítko „Vymazat vše“ se provede:

```typescript
zaznamy.length = 0;
vykresliTabulku();
```

Nastavením délky pole na nulu odstraníme všechny jeho prvky.

TypeScript stále ví, že jde o pole objektů typu `ZaznamBMI`, i když je nyní prázdné.

### Proč se údaje po obnovení stránky ztratí?

Naše aplikace ukládá data pouze do operační paměti stránky. Pole `zaznamy` existuje po dobu běhu příslušného JavaScriptového programu.

Po obnovení stránky se program spustí znovu a vytvoří nové prázdné pole.

Pokud bychom chtěli výsledky uchovávat dlouhodobě, mohli bychom později použít například `localStorage` nebo databázi.

Samotný TypeScript ovšem způsob ukládání dat nemění. Poskytuje pouze prostředky pro jejich typově bezpečnější zpracování.

---

## 16. Jak se TypeScript liší od výsledného JavaScriptu?

V přiložených souborech máme k dispozici obě verze programu: `app.ts` a `app.js`.

Je zajímavé je porovnat, protože výsledný JavaScript je téměř stejně čitelný jako původní TypeScript.

### Deklarace vlastních typů

Ve zdrojovém souboru najdeme:

```typescript
type Kategorie =
  "Podváha" | "Běžné rozmezí" |
  "Nadváha" | "Obezita";

interface ZaznamBMI {
  jmeno: string;
  hmotnost: number;
  vyska: number;
  bmi: number;
  kategorie: Kategorie;
}
```

V přeloženém JavaScriptu tyto deklarace vůbec nejsou.

### Typy parametrů funkcí

TypeScript:

```typescript
function vypocitejBMI(
  hmotnost: number,
  vyskaCm: number
): number {
  // ...
}
```

JavaScript:

```javascript
function vypocitejBMI(hmotnost, vyskaCm) {
  // ...
}
```

### Typy polí

TypeScript:

```typescript
const zaznamy: ZaznamBMI[] = [];
```

JavaScript:

```javascript
const zaznamy = [];
```

### Typová tvrzení

TypeScript:

```typescript
const jmenoInput =
  document.querySelector("#jmeno") as HTMLInputElement;
```

JavaScript:

```javascript
const jmenoInput =
  document.querySelector("#jmeno");
```

Překladač tedy odstranil všechny informace určené výhradně pro typovou kontrolu.

Výsledný JavaScript ale zachovává vlastní algoritmy, podmínky, výpočty, události i manipulaci s DOM.

**TypeScript není náhradní knihovna, která by musela být připojena ke každé webové stránce. Je to jazyk a vývojový nástroj, díky kterému můžeme výsledný JavaScript vytvářet kontrolovanějším způsobem.**

---

## 17. Konfigurace projektu pomocí `tsconfig.json`

Abychom mohli TypeScriptový soubor přeložit, potřebujeme překladač.

Ten se obvykle instaluje prostřednictvím Node.js a správce balíčků npm.

V adresáři projektu můžeme použít:

```bash
npm init -y
npm install --save-dev typescript
```

První příkaz připraví soubor `package.json`, druhý nainstaluje TypeScript jako vývojovou závislost.

Překlad potom spustíme příkazem:

```bash
npx tsc
```

Chování překladače lze nastavit v souboru `tsconfig.json`.

Naše BMI kalkulačka používá následující konfiguraci:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "none",
    "lib": ["ES2020", "DOM"],
    "strict": true,
    "noEmitOnError": true
  },
  "files": ["app.ts"]
}
```

### `target`: cílová verze JavaScriptu

```json
"target": "ES2020"
```

Určuje, pro jakou verzi JavaScriptu má překladač generovat výstup.

V našem případě používáme poměrně moderní podobu JavaScriptu, takže není nutné převádět většinu běžných konstrukcí na starší syntaxi.

### `module`: práce s moduly

```json
"module": "none"
```

Tato volba odpovídá jednoduchému projektu, který nepoužívá JavaScriptové moduly s `import` a `export`.

Zdrojový kód je jeden samostatný skript.

Proto také HTML používá:

```html
<script src="app.js" defer></script>
```

Atribut `defer` zajistí, že se skript vykoná až po zpracování HTML dokumentu, takže jsou jeho prvky při spouštění programu k dispozici.

U rozsáhlejších projektů bychom často používali modulový systém a další vývojové nástroje.

### `lib`: dostupné typové definice

```json
"lib": ["ES2020", "DOM"]
```

Toto nastavení zpřístupňuje typové definice pro standardní JavaScript a prostředí HTML DOM.

Díky části `DOM` TypeScript rozumí například rozhraním `HTMLInputElement`, `HTMLFormElement` nebo metodě `document.querySelector()`.

### `strict`: přísná typová kontrola

```json
"strict": true
```

Zapíná skupinu přísnějších kontrol.

Patří k nim zejména důslednější práce s možnými hodnotami `null` a `undefined` nebo upozornění na některé situace, kdy by TypeScript jinak musel použít nebezpečně obecný typ `any`.

Pro nové projekty je vhodné přísný režim používat.

### `noEmitOnError`: negenerovat chybný výstup

```json
"noEmitOnError": true
```

Pokud překladač nalezne chyby, nevygeneruje nové výstupní soubory.

Tím předcházíme situaci, kdy bychom omylem používali nově přeložený kód obsahující známé typové chyby.

Případný starší soubor `app.js` však může na disku zůstat. Pokud se překlad nepodaří, je proto vhodné zkontrolovat nejen stránku, ale také zprávy překladače.

### `files`: výběr zdrojových souborů

```json
"files": ["app.ts"]
```

Určuje, který zdrojový soubor se má překládat.

V našem případě jde o `app.ts`. Při práci s dodanými soubory je tedy důležité, aby TypeScriptový soubor měl právě tento název, nikoliv například `app(1).ts`.

### Průběžný překlad

Při vývoji nemusíme zadávat příkaz pro překlad po každé úpravě.

Můžeme spustit:

```bash
npx tsc --watch
```

Překladač potom sleduje změny ve zdrojových souborech a automaticky provádí nový překlad.

To je praktické při kombinaci TypeScriptu s lokálním vývojovým serverem.

---

## 18. Jaký je rozdíl mezi `any`, `unknown` a přesně definovaným typem?

Zatím jsme používali poměrně přesné typy, například `number`, `string`, `ZaznamBMI` nebo `Kategorie`.

TypeScript ale obsahuje také zvláštní typ `any`.

```typescript
let hodnota: any = 68;
hodnota = "šedesát osm";
hodnota = true;
```

Proměnná typu `any` může obsahovat prakticky libovolnou hodnotu a TypeScript u ní vynechává velkou část obvyklé typové kontroly.

To může být někdy užitečné při převádění starších JavaScriptových projektů, ale při nadměrném používání ztrácíme významnou část výhod TypeScriptu.

Představme si, že bychom místo našeho typovaného pole použili:

```typescript
const zaznamy: any[] = [];
```

Pak bychom do něj mohli vložit i zcela nesprávná data:

```typescript
zaznamy.push({
  jmeno: "Petr",
  hmotnost: "devadesát"
});
```

Aplikace by později mohla selhat při výpočtu nebo při vykreslování tabulky.

Typ `ZaznamBMI[]` nás před podobnými chybami chrání podstatně lépe.

### Bezpečnější alternativa: `unknown`

TypeScript nabízí také typ `unknown`, který označuje hodnotu neznámého typu.

```typescript
let hodnota: unknown = 68;
```

Na rozdíl od `any` nám však nedovolí bez dalšího ověření provádět libovolné operace.

Například:

```typescript
if (typeof hodnota === "number") {
  console.log(hodnota.toFixed(1));
}
```

Uvnitř podmínky TypeScript ví, že `hodnota` je číslo, protože jsme její typ ověřili operátorem `typeof`.

Tento mechanismus se nazývá **type narrowing**, tedy zužování typu.

V naší BMI kalkulačce není typ `unknown` potřeba, protože pracujeme s předem známou strukturou dat. Může se ale hodit například při načítání neznámých údajů z externích zdrojů.

---

## 19. TypeScript není zárukou bezchybného programu

Vraťme se ještě k funkci pro výpočet BMI.

```typescript
function vypocitejBMI(
  hmotnost: number,
  vyskaCm: number
): number {
  const vyskaM = vyskaCm / 100;
  return hmotnost / (vyskaM * vyskaM);
}
```

Z hlediska typového systému je funkce správně.

Ale představme si, že bychom omylem použili:

```typescript
return hmotnost / vyskaM;
```

Typově by bylo všechno v pořádku. Parametry jsou čísla a návratová hodnota je také číslo.

Matematický vzorec by však byl chybný.

Podobně TypeScript nezajistí, že zadaná hmotnost skutečně odpovídá reálnému člověku nebo že použité hranice kategorií BMI odpovídají zamýšlené metodice.

Nenahrazuje proto testování aplikace, kontrolu výpočtů ani validaci uživatelských údajů.

Jeho hlavním přínosem je, že výrazně zpřehledňuje vztahy mezi jednotlivými částmi programu a pomáhá odhalovat chyby, které vznikají nesprávným použitím dat.

---

## 20. Proč je TypeScript důležitý pro moderní webové aplikace?

Naše BMI kalkulačka je poměrně malá. Přesto v ní využíváme několik výhod TypeScriptu.

Máme přesně definovanou strukturu záznamu, povolené kategorie BMI, typované funkce a pole, přehlednější práci s HTML prvky i kontrolu návratových hodnot.

Představme si nyní, že by aplikace obsahovala stovky funkcí, komunikovala se serverem a její zdrojový kód upravovalo několik programátorů.

Pokud bychom například změnili vlastnost `hmotnost` na `vaha`, TypeScript by dokázal označit místa, kde se stále používá původní název a kde tím vznikl typový nesoulad.

Při práci s rozsáhlým programem to může ušetřit mnoho času.

TypeScript proto nachází uplatnění v moderních webových technologiích, například v aplikacích postavených na Reactu, Angularu, Vue, Svelte nebo Astro.

Využívá se také při programování serverových aplikací v prostředí Node.js.

To ovšem neznamená, že k jeho studiu potřebujeme nějaký framework. Jak ukazuje naše BMI kalkulačka, můžeme s ním velmi dobře začít prostřednictvím obyčejné webové stránky.

---

## 21. Co bychom mohli na BMI kalkulačce dále zlepšit?

Přiložená aplikace představuje funkční základ, na němž můžeme postupně procvičovat další možnosti TypeScriptu.

Například bychom mohli rozšířit rozhraní `ZaznamBMI` o čas vytvoření záznamu:

```typescript
interface ZaznamBMI {
  jmeno: string;
  hmotnost: number;
  vyska: number;
  bmi: number;
  kategorie: Kategorie;
  vytvoreno: Date;
}
```

Následně bychom museli při vytváření nového záznamu doplnit také datum a čas.

TypeScript by nás na chybějící povinnou vlastnost upozornil.

Podobně bychom mohli vytvořit nepovinnou poznámku:

```typescript
interface ZaznamBMI {
  jmeno: string;
  hmotnost: number;
  vyska: number;
  bmi: number;
  kategorie: Kategorie;
  poznamka?: string;
}
```

Otazník znamená, že vlastnost nemusí být přítomna.

Další možností je přidat jednoduché filtrování záznamů podle kategorie:

```typescript
const nadvaha = zaznamy.filter(
  zaznam => zaznam.kategorie === "Nadváha"
);
```

TypeScript díky typu pole ví, že jednotlivé záznamy mají vlastnost `kategorie` a dokáže odvodit typ výsledného pole.

Tím se otevírá cesta k dalšímu zpracování dat, statistikám nebo grafickému zobrazení výsledků.

Aplikaci bychom mohli doplnit také o ukládání do `localStorage`, export do CSV nebo pokročilejší kontrolu vstupních hodnot.

Taková rozšíření by přirozeně navazovala na principy, které jsme si již vysvětlili.

---

## 22. Shrnutí: co nás BMI kalkulačka naučila?

TypeScript rozšiřuje JavaScript o statický typový systém. Umožňuje nám předem popisovat datové typy a kontrolovat, zda s nimi program pracuje správným způsobem.

Na naší BMI kalkulačce jsme poznali řadu jeho důležitých vlastností.

Deklarace jako `string`, `number` a `boolean` popisují základní hodnoty. Vlastní typy `Kategorie` a `Razeni` vymezují povolené varianty textových údajů. Rozhraní `ZaznamBMI` definuje strukturu objektu, kterým reprezentujeme jedno měření.

Typované pole `ZaznamBMI[]` slouží jako paměť aplikace a funkce `vypocitejBMI()` nebo `urciKategorii()` ukazují, jak lze kontrolovat parametry a návratové hodnoty.

Při práci s HTML jsme se seznámili s typy DOM prvků a s konstrukcí `as`, která slouží k typovému tvrzení. Současně jsme zjistili, proč musíme i nadále ověřovat existenci elementů a správnost uživatelských vstupů.

Při procházení a řazení pole jsme využili známé JavaScriptové metody `forEach()` a `sort()`, zatímco TypeScript kontroloval, zda s prvky pracujeme prostřednictvím jejich skutečně definovaných vlastností.

Nakonec jsme porovnali zdrojový soubor `app.ts` s výsledným `app.js` a poznali, že deklarace typů při překladu zmizí. Prohlížeč potom spouští obyčejný JavaScript.

Nejdůležitější poznatek je, že TypeScript nemění základní logiku programování. Umožňuje nám ale **přesněji popsat data a vztahy v programu, a tím předcházet velké skupině chyb ještě před spuštěním aplikace**.

## Otázky a úkoly k procvičení

**A. Porozumění kódu**

1. Jaký je rozdíl mezi typovým aliasem `Kategorie` a rozhraním `ZaznamBMI`?
2. Proč je pole `zaznamy` deklarováno jako `ZaznamBMI[]` místo obecného `any[]`?
3. Co označuje návratový typ `void` u funkce `vykresliTabulku()`?
4. Proč `valueAsNumber` samo o sobě nezaručuje, že uživatel zadal platnou hodnotu?
5. Jaký je rozdíl mezi konstrukcí `as HTMLInputElement` a skutečnou kontrolou existence HTML prvku?
6. Proč může funkce `sort()` používat vlastnost `bmi`, aniž by bylo nutné typovat každý její parametr ručně?

**B. Praktické experimenty**

1. Změňte typ vlastnosti `hmotnost` v rozhraní `ZaznamBMI` z `number` na `string`. Sledujte chyby překladače.
2. Doplňte do typu `Kategorie` novou hodnotu `"Neurčeno"` a upravte funkci `urciKategorii()`, aby ji za vhodných podmínek vracela.
3. Přidejte do rozhraní nepovinnou vlastnost `poznamka?: string` a upravte HTML formulář tak, aby ji uživatel mohl vyplnit.
4. Přidejte další způsob řazení podle hmotnosti. Upravte typ `Razeni`, HTML `<select>` i funkci `seradZaznamy()`.
5. Vytvořte funkci `prumerneBMI(): number | null`, která vrátí průměrné BMI všech záznamů, případně `null`, pokud pole neobsahuje žádné údaje.
6. Zkuste některé typové deklarace odstranit a sledujte, které typy TypeScript dokáže automaticky odvodit.

### Doporučené zdroje

- [Oficiální dokumentace TypeScriptu](https://www.typescriptlang.org/docs/)
- [TypeScript Handbook – základní typy](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
- [TypeScript – práce s DOM](https://www.typescriptlang.org/docs/handbook/dom-manipulation.html)
- [TypeScript Playground – online editor](https://www.typescriptlang.org/play/)
- [W3Schools – TypeScript Tutorial](https://www.w3schools.com/typescript/)