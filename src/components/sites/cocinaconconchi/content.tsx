import type { ReactNode } from "react";

/**
 * Copy and media lists of https://www.cocinaconconchi.com/, in source order, translated into English.
 * (The images themselves — covers, book pages — and the video stay in Spanish.)
 */

export const BOOK_TITLE = "Grandma Conchi's Recipe Book";

export const dishes: { file: string; name: string }[] = [
  { file: "plato-003-v.jpg", name: "Castilian chickpea stew" },
  { file: "plato-023-v.jpg", name: "Spanish potato omelette" },
  { file: "plato-058-v.jpg", name: "Torrijas" },
  { file: "plato-062-v.jpg", name: "Stew croquettes" },
  { file: "plato-004-v.jpg", name: "Lentils with chorizo" },
  { file: "plato-070-v.jpg", name: "Egg flan" },
  { file: "plato-030-v.jpg", name: "Flamenco-style eggs" },
  { file: "plato-045-v.jpg", name: "Grandma's meatballs" },
  { file: "plato-069-v.jpg", name: "Rice pudding" },
  { file: "plato-095-v.jpg", name: "Salamanca hornazo" },
  { file: "plato-014-v.jpg", name: "Garlic soup" },
  { file: "plato-055-v.jpg", name: "Hake in green sauce" },
  { file: "plato-034-v.jpg", name: "Stuffed eggs" },
  { file: "plato-077-v.jpg", name: "Village sponge cake" },
  { file: "plato-043-v.jpg", name: "Oxtail stew" },
  { file: "plato-028-v.jpg", name: "Baker's potatoes" },
];

export const recipePages: { file: string; page: number }[] = [
  { file: "libro-p164-07accb72.jpg", page: 164 },
  { file: "libro-p165-b5cba8f4.jpg", page: 165 },
  { file: "libro-p166-1490cb81.jpg", page: 166 },
  { file: "libro-p167-5bf1fc48.jpg", page: 167 },
];

export const recipeOrder: ReactNode[] = [
  <><strong>A photo of the finished dish</strong>, so you know how it should look.</>,
  <><strong>How many it serves and how long it takes</strong>, right at the top.</>,
  <><strong>The ingredients with exact measurements</strong>: grams, millilitres and spoonfuls, nothing “by eye”.</>,
  <><strong>Step by step, in order</strong>, with the heat and the minutes for each step.</>,
  <><strong>Why it works</strong>, and <strong>what to do if something goes wrong</strong>.</>,
  <><strong>Swaps and variations</strong>, plus <strong>how to store it</strong> and how many days it keeps.</>,
];

export const numbers: { n: string; label: string }[] = [
  { n: "100", label: "recipes in 9 chapters" },
  { n: "359", label: "pages" },
  { n: "331", label: "cooking tips" },
  { n: "3", label: "bonus books" },
];

export const chapters: { title: string; dishes: string; count: string; page: string }[] = [
  { title: "Legumes and stews", dishes: "Castilian chickpea stew, lentils with chorizo, La Granja butter beans", count: "13 recipes", page: "10" },
  { title: "Soups and broths", dishes: "Garlic soup, stockpot broth, cream of pumpkin", count: "9 recipes", page: "55" },
  { title: "Potatoes, vegetables and eggs", dishes: "One-flip potato omelette, paprika mashed potatoes, Castilian pisto", count: "12 recipes", page: "83" },
  { title: "Meat, game and the pig slaughter", dishes: "Oxtail stew, Grandma's meatballs, garlic rabbit", count: "13 recipes", page: "121" },
  { title: "Fish and salt cod", dishes: "Rioja-style salt cod, hake in green sauce, battered cod strips", count: "9 recipes", page: "168" },
  { title: "Using it up: stale bread and leftovers", dishes: "Shepherd's migas, torrijas, stew croquettes", count: "12 recipes", page: "200" },
  { title: "Village sweets and desserts", dishes: "Rice pudding, egg flan, aniseed doughnuts", count: "12 recipes", page: "239" },
  { title: "The pantry: preserves and quince paste", dishes: "Quince paste, homemade tomato sauce, roasted peppers", count: "8 recipes", page: "277" },
  { title: "Feast days", dishes: "Salamanca hornazo, almond soup, Three Kings' cake", count: "12 recipes", page: "302" },
];

export const realPages: { file: string; caption: string }[] = [
  { file: "mira-p003-4227a3e6.jpg", caption: "Conchi's letter" },
  { file: "mira-p005-e626cb45.jpg", caption: "Conchi's pantry" },
  { file: "mira-p022-343cf86e.jpg", caption: "Stewed lentils" },
  { file: "mira-p023-c1b00837.jpg", caption: "…and its recipe page" },
  { file: "mira-p216-477af860.jpg", caption: "Stew croquettes" },
  { file: "mira-p217-d87840c7.jpg", caption: "…and its recipe page" },
  { file: "mira-p243-5afd92ba.jpg", caption: "Egg flan" },
  { file: "mira-p244-441ca00e.jpg", caption: "…and its recipe page" },
  { file: "mira-p204-094f1a65.jpg", caption: "Torrijas" },
  { file: "mira-p205-6b08b4ac.jpg", caption: "…and its recipe page" },
  { file: "mira-p345-8feca384.jpg", caption: "If something goes wrong: the troubleshooting index" },
];

export const gifts: { file: string; title: string; text: string }[] = [
  {
    file: "regalo-1-6d2b37d6.jpg",
    title: "The money-saving guide",
    text: "How to shop smarter, use up leftovers and spend less on electricity and gas. With what each dish costs.",
  },
  {
    file: "regalo-2-a22b9b9e.jpg",
    title: "The 4-week menu",
    text: "Lunch and dinner for two through autumn and winter, with the shopping list for every week.",
  },
  {
    file: "regalo-3-73b70872.jpg",
    title: "The seasonal calendar",
    text: "What to buy each month, when it's usually cheapest, and what to cook with it.",
  },
];

export const reviews: { quote: string; name: string; place: string }[] = [
  {
    quote: "“I loved it. Lots of the recipes remind me of what my mother cooked when we were little. I've already made the lentils and they came out delicious.”",
    name: "María del Carmen G.",
    place: "Ávila",
  },
  {
    quote: "“At last, a recipe book with normal food, the kind we've always eaten. No strange ingredients or things that are hard to find.”",
    name: "José Luis R.",
    place: "Salamanca",
  },
  {
    quote: "“I'm from a village in Ávila and I was so happy to find recipes we used to make at home. It brought back lovely memories.”",
    name: "Teresa G.",
    place: "Arenas de San Pedro",
  },
  {
    quote: "“My grandmother made potatoes very like the ones in here. I'd spent years trying to remember how she made them. What a joy to find them.”",
    name: "Rosario F.",
    place: "Talavera de la Reina",
  },
  {
    quote: "“I gave it to my daughter because she's always asking how I make our family dishes. Now she can learn without having to ring me every five minutes.”",
    name: "Isabel C.",
    place: "Valladolid",
  },
  {
    quote: "“What I like most is that you can make these recipes any day, with whatever you have at home. No complicating your life. It makes cooking a pleasure.”",
    name: "Carmen M.",
    place: "Zamora",
  },
  {
    quote: "“There are dishes my mother made when we were small that you hardly ever see now. I loved finding those recipes again, explained so simply.”",
    name: "Antonio G.",
    place: "Valladolid",
  },
  {
    quote: "“I'm 68 and I've cooked all my life, but it's always good to be reminded of a little trick. Some recipes are excellent and others I'd completely forgotten.”",
    name: "Pilar S.",
    place: "Toledo",
  },
  {
    quote: "“It's lovely to find an old-fashioned recipe book, with spoon dishes, stews and the food we grew up with. And everything is explained without any fuss.”",
    name: "Mercedes R.",
    place: "Cuenca",
  },
];

export const steps: { title: string; text: string }[] = [
  { title: "Buy securely", text: "Press the button and the payment page opens. Pay by card or PayPal." },
  { title: "Download it instantly", text: "When you finish, the download button appears, and you also get an email with the link." },
  { title: "Use it whenever you like", text: "On your phone, tablet or computer, or print it at home." },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "I've never bought anything online. Is it difficult?",
    a: "No. You press the buy button and the payment page opens: you enter your email, choose card or PayPal and pay. The button to download the book appears straight away, and you also get an email with the link.",
  },
  {
    q: "How do I get it after paying?",
    a: "As soon as you pay, the download button appears in the same window. You also get an email with the link, so you have it saved and can download it whenever you want.",
  },
  {
    q: "What exactly do I get?",
    a: "A PDF ebook with the 100 recipes, the kitchen cheat sheet (one page with the most-used times and measurements) and three gifts, also as PDFs: the money-saving guide, the 4-week menu with its shopping lists and the seasonal calendar. You can read it on your phone, tablet or computer, and print it at home.",
  },
  {
    q: "How do I open it on my phone?",
    a: "When you finish paying, tap the download button and the book is saved to your phone, usually in the “Downloads” or “Files” folder. Then just tap it to open it, as you would a photo.",
  },
  {
    q: "Can I give it to my mother or father?",
    a: "Yes. Buy it yourself and forward them the email with the download link, or open it for them on their phone or tablet.",
  },
  {
    q: "Can I print it?",
    a: "Yes, the book is also designed to be printed at home, in full or one recipe at a time, on any ordinary printer.",
  },
  {
    q: "How do I pay?",
    a: "By card or PayPal. Payment is handled by Payhip, a secure payment platform: we never see your card details.",
  },
];
