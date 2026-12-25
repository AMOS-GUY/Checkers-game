const canvas = document.querySelector('.canvas');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const ctx = canvas.getContext('2d'); // 2d context is used to draw 2d graphics on the canvas
/*ctx.fillStyle = 'pink';
ctx.fillRect(0, 0, 100, 100);
ctx.fillStyle = 'rgba(0, 0, 255, 0.5)';
ctx.fillRect(400, 100, 100, 100);
ctx.fillStyle = 'rgba(0, 255, 0, 0.5)';
ctx.fillRect(200, 200, 100, 100);
ctx.fillStyle = 'rgba(255, 255, 0, 0.5)';
ctx.fillRect(300, 300, 100, 100);

//Lines
for(let i = 0; i < 100; i++){
    let x = Math.random() * window.innerWidth;
    let y = Math.random() * window.innerHeight;
    let randomColor1 = Math.random() * 255;
    let randomColor2 = Math.random() * 255;
    let randomColor3 = Math.random() * 255;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.random() * 100, y + Math.random() * 100);
    //ctx.lineWidth = Math.random() * 10;
    ctx.strokeStyle = `rgba(${randomColor1}, ${randomColor2}, ${randomColor3}, 1)`;
    ctx.stroke();
}*/

//Arcs / Circles
/*for(let i = 0; i < 100; i++){
    ctx.beginPath();
    let x = Math.random() * window.innerWidth;
    let y = Math.random() * window.innerHeight;
    let randomColor1 = Math.random() * 255;
    let randomColor2 = Math.random() * 255;
    let randomColor3 = Math.random() * 255;
    ctx.arc(x, y, 30, 0, Math.PI * 2, false);
    ctx.strokeStyle = `rgba(${randomColor1}, ${randomColor2}, ${randomColor3}, 1)`;
    ctx.stroke();
}*/

function Circle(x, y, dx, dy, radius){
    this.x = x;
    this.y = y;
    this.dx = dx;
    this.dy = dy;
    this.radius = radius;
    this.draw = function(){
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
        ctx.strokeStyle = 'blue';
        ctx.stroke();
        ctx.fill();
    }
    this.update = function(){
        if(this.x + this.radius > innerWidth || this.x - this.radius < 0){
            this.dx = -this.dx;
        }
        if(this.y + this.radius > innerHeight || this.y - this.radius < 0){
            this.dy = -this.dy;
        }
        this.x += this.dx;
        this.y += this.dy;
        this.draw();
    }
}

let circleArray = [];

for(let i = 0; i < 100; i++){
    let radius = 30;
    let x = Math.random() * (innerWidth - radius * 2) + radius;
    let y = Math.random() * (innerHeight - radius * 2) + radius;
    let dx = (Math.random() - .5) * 10;
    let dy = (Math.random() - .5) * 10;
    circleArray.push(new Circle(x, y, dx, dy, radius));
}

/*ctx.beginPath();
ctx.arc(200, 200, 100, 0, Math.PI * 2, false);
ctx.strokeStyle = 'blue';
ctx.stroke();*/

/*let x = Math.random() * innerWidth  ;
let y = Math.random() * innerHeight;
let dx = (Math.random() - .5) * 10;
let dy = (Math.random() - .5) * 10;
let radius = 30;*/

function animate(){
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, innerWidth, innerHeight);

    for(let i = 0; i < circleArray.length; i++){
        circleArray[i].update();
    }

}

animate();