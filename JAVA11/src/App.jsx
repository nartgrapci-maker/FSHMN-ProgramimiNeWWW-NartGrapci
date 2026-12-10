import React, { useState } from "react";
import { activities } from "./data.js";
import { search, reserve, total, formatPrice } from "./logic.js";

function SearchBar({ value, onChange }) {
  return (
    <label>
      Kërko aktivitet ose kategori{" "}
      <input type="search" value={value} placeholder="p.sh. Art" onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

function ActivityCard({ activity, onReserve }) {
  const full = activity.places === 0;
  return (
    <article className="card">
      <h3>{activity.title}</h3>
      <p className="muted">{activity.category}</p>
      <p>Çmimi: {formatPrice(activity.price)}</p>
      <p className={full ? "error" : undefined}>{full ? "Nuk ka vende" : `Vende të lira: ${activity.places}`}</p>
      <button type="button" disabled={full} onClick={() => onReserve(activity)}>
        {full ? "Plot" : "Rezervo"}
      </button>
    </article>
  );
}

function Summary({ reservations, onClear }) {
  if (reservations.length === 0) return <p className="muted">Ende nuk ke rezervuar asnjë aktivitet.</p>;
  return (
    <section className="panel" aria-labelledby="rez">
      <h2 id="rez">Rezervimet</h2>
      <ul>
        {reservations.map((r, i) => (
          <li key={i}>
            {r.title} — {formatPrice(r.price)}
          </li>
        ))}
      </ul>
      <p>
        <strong>Totali: {total(reservations)} €</strong>
      </p>
      <button type="button" onClick={onClear}>
        Anulo të gjitha
      </button>
    </section>
  );
}

export default function App() {
  const [list, setList] = useState(activities);
  const [query, setQuery] = useState("");
  const [reservations, setReservations] = useState([]);

  const visible = search(list, query);

  function handleReserve(activity) {
    setList((prev) => reserve(prev, activity.id));
    setReservations((prev) => [...prev, activity]);
  }

  function handleClear() {
    setList(activities);
    setReservations([]);
  }

  return (
    <main>
      <h1>Pikënisja</h1>
      <p>Zgjidh një aktivitet dhe rezervo vendin tënd.</p>
      <div className="controls">
        <SearchBar value={query} onChange={setQuery} />
      </div>
      {visible.length === 0 && <p className="muted">Nuk u gjet asnjë aktivitet.</p>}
      <output aria-live="polite">
        {visible.length} aktivitete · {reservations.length} rezervime
      </output>
      <div className="grid">
        {visible.map((a) => (
          <ActivityCard key={a.id} activity={a} onReserve={handleReserve} />
        ))}
      </div>
      <Summary reservations={reservations} onClear={handleClear} />
    </main>
  );
}
