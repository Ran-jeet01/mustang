const flavorlists = [
  {
    name: "Chocolate Milk",
    color: "brown",
    rotation: "md:rotate-[-8deg] rotate-0",
  },
  {
    name: "Strawberry Milk",
    color: "red",
    rotation: "md:rotate-[8deg] rotate-0",
  },
  {
    name: "Cookies & Cream",
    color: "blue",
    rotation: "md:rotate-[-8deg] rotate-0",
  },
  {
    name: "Peanut Butter Chocolate",
    color: "orange",
    rotation: "md:rotate-[8deg] rotate-0",
  },
  {
    name: "Vanilla Milkshake",
    color: "white",
    rotation: "md:rotate-[-8deg] rotate-0",
  },
  {
    name: "Max Chocolate Milk",
    color: "black",
    rotation: "md:rotate-[8deg] rotate-0",
  },
];

const nutrientLists = [
  { label: "Potassium", amount: "245mg" },
  { label: "Calcium", amount: "500mg" },
  { label: "Vitamin A", amount: "176mcg" },
  { label: "Vitamin D", amount: "5mcg" },
  { label: "Iron", amount: "1mg" },
];

const cards = [
  { flavor: "Strawberry Milk", rotation: "-10deg", offset: "-5%" },
  { flavor: "Chocolate Milk", rotation: "4deg" },
  { flavor: "Cookies & Cream", rotation: "-4deg", offset: "-5%" },
  { flavor: "Peanut Butter Chocolate", rotation: "4deg", offset: "5%" },
  { flavor: "Vanilla Milkshake", rotation: "-10deg" },
  { flavor: "Max Chocolate Milk", rotation: "4deg", offset: "5%" },
];

export { flavorlists, nutrientLists, cards };
