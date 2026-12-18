export function selectExpenses(items, category) {
  let lista;
  if(category =="Të gjitha") return items;
  else for(let l=0;l<items.length;l++){
    let x = items[l];
    if(x.category===category) lista.push(x);}
  return lista;
}

export function sumExpenses(shown) {
  let sum=0;
  for(const x of shown){
    sum+=x.amount;
  }
  return sum;
}

export function isOver(total, budget) {
  return total>budget;
}
