
createSquares(16);
function createSquares(size) {
    const container = document.querySelector('#container');
    container.innerHTML = '';

    const squareSize = 960 / size;

    for (let index = 0; index < size * size; index++) {
        const div = document.createElement('div');
        div.className = 'grid-square';
        div.style.width = `${squareSize}px`;
        div.style.height = `${squareSize}px`;

        div.addEventListener('mouseover', function () {
            // Random RGB on first hover
            if (!this.dataset.colored) {
                const r = Math.floor(Math.random() * 256);
                const g = Math.floor(Math.random() * 256);
                const b = Math.floor(Math.random() * 256);
                this.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
                this.dataset.colored = 'true';
                this.style.opacity = '0.1';
            }
            // Progressive darkening on subsequent hovers
            else {
                let currentOpacity = parseFloat(this.style.opacity);
                if (currentOpacity < 1) {
                    this.style.opacity = currentOpacity + 0.1;
                }
            }
        });
        container.appendChild(div);

    }
}
function userInput() {
    const userinput = document.getElementById('userinput')
    const button = document.getElementById('grid-size-btn');
    button.addEventListener('click', () => {
        createSquares(userinput.value);
        if (userInput.value > 100) {
            alert('Grid size must be less than 100');
            userInput.value = 100;
        }
    })

}
userInput();