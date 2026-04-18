 const container = document.getElementById('container');
   

const createGrid = function(n) {
  
   for (let i = 0; i < n*n; i++) {

 const grid = document.createElement('div');
 grid.style.width = (960/n) + 'px';
 grid.style.height = (960/n) + 'px';

 container.appendChild(grid);

 grid.addEventListener('mouseover', function (){

   grid.style.backgroundColor = 'red';
 })
 

}  


}

const btn = document.getElementById('resizeBtn');
btn.addEventListener('click', function() {
    const size = prompt('Enter number of squares per side (max 100):');
    container.innerHTML = '';
    createGrid(size);
})


createGrid(16);
