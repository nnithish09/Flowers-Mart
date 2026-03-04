const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
let w = 0, h = 0;

// Utility function to create multiple instances
function many(count, creator) {
    return Array.from({ length: count }, () => creator());
}

// Function to spawn a spider object
function spawn() {
    return {
        x: Math.random() * window.innerWidth, // Random initial x position
        y: Math.random() * window.innerHeight, // Random initial y position
        vx: 0, // Velocity x
        vy: 0, // Velocity y
        follow(targetX, targetY) {
            // Adjust velocity to move towards target
            const dx = targetX - this.x;
            const dy = targetY - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const speed = 2; // Adjust speed here
            if (distance > 1) {
                this.vx = (dx / distance) * speed;
                this.vy = (dy / distance) * speed;
            }
        },
        tick(deltaTime) {
            // Update position based on velocity
            this.x += this.vx * deltaTime;
            this.y += this.vy * deltaTime;

            // Draw the spider
            ctx.beginPath();
            ctx.arc(this.x, this.y, 5, 0, Math.PI * 2); // Spider as a circle
            ctx.fill();
        }
    };
}

// Function to draw a large circle (background effect)
function drawCircle(x, y, radius) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
}

// Create spiders
const spiders = many(2, spawn);

// Pointer movement listener
addEventListener("pointermove", (e) => {
    spiders.forEach(spider => {
        spider.follow(e.clientX, e.clientY);
    });
});

// Animation loop
requestAnimationFrame(function anim(t) {
    // Resize canvas to fit the window
    if (w !== innerWidth) w = canvas.width = innerWidth;
    if (h !== innerHeight) h = canvas.height = innerHeight;

    // Clear canvas and draw the background
    ctx.fillStyle = "#000";
    drawCircle(w / 2, h / 2, Math.max(w, h)); // Large black circle in the center

    // Draw spiders
    ctx.fillStyle = ctx.strokeStyle = "#fff";
    t /= 1000; // Convert milliseconds to seconds
    spiders.forEach(spider => spider.tick(t));

    // Continue animation
    requestAnimationFrame(anim);
});
