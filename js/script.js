function math() {
  let x = 10;
  let y = 15;
  let z = x + y;
  console.log(z);
}

math();

let x = ["a", "b", "c"];
console.log(x);

let color = ["red", "blue", "grey"];
console.log(color[1]);
console.log(color[0]);

let team = {
  name: "Sakib Al Hasan",
  age: 39,
  area: "Magura",
};
console.log(team);

let numb = [10, 20, 30, 40, 50, 60];
numb.push(70);
console.log(numb);

numb.pop();
console.log(numb);
numb.shift();
console.log(numb);
numb.unshift(5, 10);
console.log(numb);

for (let i = 1; i <= 20; i++) {
  console.log(i);
}
for (let i = 1; i <= 20; i += 2) {
  console.log(i);
}
for (let i = 2; i <= 20; i += 2) {
  console.log(i);
}

let namta = 38;
for (let i = 1; i <= 10; i++) {
  console.log(`${namta} X ${i} = ${namta * i}`);
}

let multiply = 4900;
for (i = 1; i <= 10; i++) {
  console.log(`${multiply} X ${i} = ${multiply * i}`);
}

let t = [10, 20, 30, 40, 50, 60];

t.map((item)=>{
    console.log(item);
    

});
