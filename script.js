// Quantum Growth Simulator
class QuantumGrowthSimulator {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;
        this.isRunning = false;
        this.animationId = null;
        
        // Quantum states for plants
        this.plants = [];
        this.time = 0;
        
        this.init();
    }
    
    init() {
        // Create multiple quantum plant states
        for (let i = 0; i < 5; i++) {
            this.plants.push({
                x: this.width / 2 + (Math.random() - 0.5) * 100,
                y: this.height / 2 + (Math.random() - 0.5) * 100,
                size: 5 + Math.random() * 10,
                growthRate: 0.5 + Math.random() * 0.5,
                phase: Math.random() * Math.PI * 2,
                state: Math.random(), // Quantum superposition state
                color: Math.random() > 0.5 ? '#4CAF50' : '#FF9800'
            });
        }
    }
    
    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.animate();
    }
    
    stop() {
        this.isRunning = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    }
    
    reset() {
        this.stop();
        this.plants = [];
        this.time = 0;
        this.init();
        this.draw();
    }
    
    animate() {
        if (!this.isRunning) return;
        
        this.time += 0.02;
        this.update();
        this.draw();
        
        this.animationId = requestAnimationFrame(() => this.animate());
    }
    
    update() {
        // Update quantum states using wave function
        this.plants.forEach(plant => {
            // Quantum superposition: plant exists in multiple states
            plant.state = (plant.state + 0.01) % 1;
            plant.size = 10 + Math.sin(this.time * plant.growthRate + plant.phase) * 5;
            
            // Quantum probability wave
            const probability = Math.sin(this.time * 2 + plant.phase) * 0.5 + 0.5;
            plant.opacity = 0.3 + probability * 0.7;
            
            // Quantum entanglement effect
            plant.x += Math.sin(this.time + plant.phase) * 0.5;
            plant.y += Math.cos(this.time + plant.phase) * 0.5;
        });
    }
    
    draw() {
        // Clear canvas with semi-transparent background for trail effect
        this.ctx.fillStyle = 'rgba(78, 52, 46, 0.1)';
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        // Draw quantum field
        this.drawQuantumField();
        
        // Draw plants in superposition
        this.plants.forEach(plant => {
            this.drawPlant(plant);
        });
        
        // Draw quantum probability waves
        this.drawProbabilityWaves();
    }
    
    drawQuantumField() {
        // Draw quantum field lines
        this.ctx.strokeStyle = 'rgba(76, 175, 80, 0.2)';
        this.ctx.lineWidth = 1;
        
        for (let i = 0; i < 10; i++) {
            const y = (this.height / 10) * i;
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            for (let x = 0; x < this.width; x += 5) {
                const wave = Math.sin((x / 50) + this.time * 2) * 10;
                this.ctx.lineTo(x, y + wave);
            }
            this.ctx.stroke();
        }
    }
    
    drawPlant(plant) {
        const ctx = this.ctx;
        const x = plant.x;
        const y = plant.y;
        const size = plant.size;
        
        // Draw multiple states (superposition)
        for (let i = 0; i < 3; i++) {
            const offset = (i - 1) * 15;
            const opacity = plant.opacity * (1 - Math.abs(i - 1) * 0.3);
            
            ctx.save();
            ctx.globalAlpha = opacity;
            ctx.fillStyle = plant.color;
            
            // Stem
            ctx.beginPath();
            ctx.moveTo(x + offset, y);
            ctx.lineTo(x + offset, y + size * 2);
            ctx.lineWidth = 3;
            ctx.strokeStyle = plant.color;
            ctx.stroke();
            
            // Leaves (quantum states)
            ctx.beginPath();
            ctx.arc(x + offset - size * 0.7, y + size * 0.5, size * 0.6, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(x + offset + size * 0.7, y + size * 0.5, size * 0.6, 0, Math.PI * 2);
            ctx.fill();
            
            // Quantum energy particles
            for (let j = 0; j < 5; j++) {
                const angle = (j / 5) * Math.PI * 2 + this.time;
                const radius = size * 1.5;
                const px = x + offset + Math.cos(angle) * radius;
                const py = y + size + Math.sin(angle) * radius;
                
                ctx.beginPath();
                ctx.arc(px, py, 2, 0, Math.PI * 2);
                ctx.fillStyle = '#FF9800';
                ctx.fill();
            }
            
            ctx.restore();
        }
    }
    
    drawProbabilityWaves() {
        this.ctx.strokeStyle = 'rgba(255, 152, 0, 0.4)';
        this.ctx.lineWidth = 2;
        
        this.plants.forEach(plant => {
            const radius = plant.size * 3;
            const waves = 3;
            
            for (let i = 0; i < waves; i++) {
                const waveRadius = radius + (i * 10) + Math.sin(this.time * 2) * 5;
                this.ctx.beginPath();
                this.ctx.arc(plant.x, plant.y, waveRadius, 0, Math.PI * 2);
                this.ctx.stroke();
            }
        });
    }
}

// Garden State Visualizer
class GardenStateVisualizer {
    constructor(container) {
        this.container = container;
        this.cells = [];
        this.init();
    }
    
    init() {
        // Create 12 plant cells
        for (let i = 0; i < 12; i++) {
            const cell = document.createElement('div');
            cell.className = 'plant-cell';
            const canvas = document.createElement('canvas');
            canvas.width = 150;
            canvas.height = 150;
            cell.appendChild(canvas);
            this.container.appendChild(cell);
            
            this.cells.push({
                element: cell,
                canvas: canvas,
                ctx: canvas.getContext('2d'),
                state: Math.random(),
                growthPhase: Math.random() * Math.PI * 2,
                type: Math.random() > 0.5 ? 'photosynthesis' : 'nutrient'
            });
        }
        
        this.animate();
    }
    
    animate() {
        this.cells.forEach(cell => {
            this.drawPlant(cell);
        });
        
        requestAnimationFrame(() => this.animate());
    }
    
    drawPlant(cell) {
        const ctx = cell.ctx;
        const width = cell.canvas.width;
        const height = cell.canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;
        
        // Clear canvas
        ctx.clearRect(0, 0, width, height);
        
        // Update quantum state
        cell.state = (cell.state + 0.005) % 1;
        cell.growthPhase += 0.02;
        
        const time = Date.now() * 0.001;
        const size = 20 + Math.sin(cell.growthPhase) * 10;
        const opacity = 0.4 + Math.sin(time + cell.state * Math.PI * 2) * 0.3;
        
        // Draw quantum superposition states
        const states = 3;
        for (let i = 0; i < states; i++) {
            const offset = (i - 1) * 8;
            const stateOpacity = opacity * (1 - Math.abs(i - 1) * 0.4);
            
            ctx.save();
            ctx.globalAlpha = stateOpacity;
            
            if (cell.type === 'photosynthesis') {
                ctx.fillStyle = '#4CAF50';
                ctx.strokeStyle = '#4CAF50';
            } else {
                ctx.fillStyle = '#FF9800';
                ctx.strokeStyle = '#FF9800';
            }
            
            // Draw stem
            ctx.beginPath();
            ctx.moveTo(centerX + offset, centerY + 20);
            ctx.lineTo(centerX + offset, centerY - 20);
            ctx.lineWidth = 4;
            ctx.stroke();
            
            // Draw leaves/flowers
            const leafCount = cell.type === 'photosynthesis' ? 4 : 6;
            for (let j = 0; j < leafCount; j++) {
                const angle = (j / leafCount) * Math.PI * 2 + cell.growthPhase;
                const leafX = centerX + offset + Math.cos(angle) * size;
                const leafY = centerY - 20 + Math.sin(angle) * size * 0.5;
                
                ctx.beginPath();
                ctx.arc(leafX, leafY, size * 0.3, 0, Math.PI * 2);
                ctx.fill();
            }
            
            // Quantum particles
            for (let k = 0; k < 8; k++) {
                const particleAngle = (k / 8) * Math.PI * 2 + time * 2;
                const particleRadius = size * 1.2;
                const px = centerX + offset + Math.cos(particleAngle) * particleRadius;
                const py = centerY - 20 + Math.sin(particleAngle) * particleRadius * 0.5;
                
                ctx.beginPath();
                ctx.arc(px, py, 2, 0, Math.PI * 2);
                ctx.fill();
            }
            
            ctx.restore();
        }
        
        // Draw probability wave
        ctx.strokeStyle = cell.type === 'photosynthesis' ? 'rgba(76, 175, 80, 0.3)' : 'rgba(255, 152, 0, 0.3)';
        ctx.lineWidth = 1;
        const waveRadius = size * 1.5 + Math.sin(time * 2) * 5;
        ctx.beginPath();
        ctx.arc(centerX, centerY - 20, waveRadius, 0, Math.PI * 2);
        ctx.stroke();
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Initialize growth simulator
    const growthCanvas = document.getElementById('growthCanvas');
    const simulator = new QuantumGrowthSimulator(growthCanvas);
    
    // Draw initial state
    simulator.draw();
    
    // Button handlers
    document.getElementById('startSimulation').addEventListener('click', () => {
        simulator.start();
    });
    
    document.getElementById('resetSimulation').addEventListener('click', () => {
        simulator.reset();
    });
    
    // Initialize garden visualizer
    const gardenGrid = document.getElementById('gardenGrid');
    const visualizer = new GardenStateVisualizer(gardenGrid);
});

