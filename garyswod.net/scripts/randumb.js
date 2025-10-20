fetch('/scripts/quotes.json')
  .then((response) => {
    if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
    }
    return response.json();
  })
  .then((strings) => {
 
list = strings;
line = "what";

line = strings[Math.floor(Math.random() * list.length)];
console.log(line);

document.getElementById('random').innerHTML = line ;

  })
  .catch((error) => {
    console.error(error.message);
  });

function randomise() {
line = list[Math.floor(Math.random() * list.length)];
document.getElementById('random').innerHTML = line ;
console.log(line);
}
