
export function register(runtime) {
    runtime.registerGenerator('gradient', (canvas, params) => {
        const ctx = canvas.getContext('2d');
        let g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height); g.addColorStop(0, params.startColor || 'black'); g.addColorStop(1, params.endColor || 'white'); ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
    });
}
