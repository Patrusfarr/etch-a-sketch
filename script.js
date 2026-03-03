const body = document.querySelector("body");
let grid = null;

const button = document.querySelector("button");
button.addEventListener("click", resetGrid)

let densities = [];

function resetGrid()
{
    let resolution = prompt("Enter resolution", 16);
    resolution = parseInt(resolution);
    
    if(isNaN(resolution) == false)
    {
        resolution = Math.min(resolution, 100);
        resolution = Math.max(resolution, 1);
        createGrid(resolution);
    } 
    else
    {
        resetGrid();
    }
}


function createGrid(resolution)
{
    if(grid)
    {
        body.removeChild(grid);
    }

    grid = document.createElement("div");
    grid.classList.add("grid");

    body.appendChild(grid);

    let size = (8*resolution).toString() + "px";

    grid.style.width = size;
    grid.style.height = size;

    for(let i = 0; i < resolution; i++)
    {
        for(let j = 0; j < resolution; j++)
        {
            let cell = document.createElement("div");
            cell.classList.add("cell");

            cell.style.width = "8px";
            cell.style.height = "8px";

            let index = i*resolution + j;
            densities[index] = 1;

            cell.addEventListener("mouseenter",() => accumulate(cell, index));

            grid.appendChild(cell);
        }
    }
}

function accumulate(cell, index)
{
    cell.style.backgroundColor = "black";
    densities[index] *= .9;

    let color = 255 * densities[index];

    cell.style.backgroundColor = "rgb(" +color+ "," +color+ "," +color+ " )"
}