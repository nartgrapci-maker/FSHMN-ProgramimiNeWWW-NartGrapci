import React, { useState } from "react";
import { items } from "./data.js";
import { selectExpenses, sumExpenses, isOver } from "./logic.js";
const budget = 20;
function Card({ item }) {
  return <article className="card">
    <h1>{item.title}</h1>
    <p>Cmimi: {item.amount} EURO</p>
    <p>Kategoria: {item.category}</p>
  </article>;
}

export default function App() {
  const[query, setQuery] = useState("Të gjitha");
  const shown = selectExpenses(items, query);
  return <main>
    <h1>Menaxhimi i shpenzimeve</h1>
    <label>Kategoria <select value={query} onChange={(e) => setQuery(e.target.value)}>
        <option >Të gjitha</option><option>Ushqim</option><option>Transport</option>
        <option>Studime</option><option>Argëtim</option>
      </select></label>
      <p>Totali: {sumExpenses(shown)}</p>
      {isOver(sumExpenses(shown), budget)?<p>Buxheti u tejkalua</p>:<p>Brenda buxhetit</p> }
    <div className="grid">
      {shown.map(item =><Card key={item.id} />)}
    </div>
  </main>;
}
