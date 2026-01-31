const zoomIn = document.getElementById('zoom-in');
const zoomOut = document.getElementById('zoom-out');
const parent = document.querySelector('.block-test');

const factorIn = 1.1;
const factorOut = 0.9;

zoomIn.addEventListener('click', function(){
    const enfants = Array.from(parent.chlidren);
    
    enfants.forEach(enfant =>{
    const currentWidth = parseFloat(getComputedStyle(enfant).width) / parseFloat(getComputedStyle(parent).width) * 100;
    const currentHeight = parseFloat(getComputedStyle(enfant).height) / parseFloat(getComputedStyle(parent).height) * 100;

        enfants.style.width = currentWidth * factorIn + "px";
        enfants.style.height = currentHeight * factorIn + "px";
    })
})


zoomOut.addEventListener('click', function(){
    const enfants = Array.from(parent.children);
    enfants.forEach(enfant => {
        const currentWidth = parseFloat(getComputedStyle(enfant).width) / parseFloat(getComputedStyle(parent).width) * 100;
        const currentHeight = parseFloat(getComputedStyle(enfant).height) / parseFloat(getComputedStyle(parent).height) * 100;

        enfant.style.width = currentWidth * factorOut + "%";
        enfant.style.height = currentHeight * factorOut + "%";
    });
});