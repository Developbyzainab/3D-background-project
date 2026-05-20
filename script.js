const cubes = document.querySelectorAll('.cube')

cubes.forEach(cube =>  {
    const size = Math.random() * 30 + 20;
    cube.style.width = `${size}px`;
    cube.style.height = `${size}px`;

    cube.style.top = `${Math.random() * 100}%`
     cube.style.left = `${Math.random() * 100}%`

     cube.style.animationDuration = `${Math.random() * 10 + 5}s`

});