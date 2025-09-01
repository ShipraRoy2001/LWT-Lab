let imagesarray=["bird.jpg","cat.jpg","lion.jpg","nature.jpg"]
let index = 0
let image = document.getElementById("togglebutton")

image.src = "images/" + imagesarray[index];


image.addEventListener("click",imagetoggle)

function imagetoggle(){
    index = (index + 1) % imagesarray.length;
    image.src="images/"+imagesarray[index]
}

imagesarray.shift();

imagesarray.push("picture1.jpg");

index =-1
