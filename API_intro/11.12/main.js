// await // wait for result

const getDogPhoto = async()=>{
    const result = await fetch("https://dog.ceo/api/breeds/image/random");
    console.log(result);

    const dataLink = await result.json();
    console.log(dataLink);
    
    const image = document.createElement("img")
    image.src = dataLink.message;
    image.alt = "dogPhoto"
    image.style.height = "200px"

    document.querySelector("body").appendChild(image)
}

getDogPhoto()

// const button = document.getElementById("FETCH")

// button.addEventListener("click", ()=>{
//     console.log("event");
    
//     getDogPhoto()
// });

document.getElementById("FETCH").addEventListener("click", getDogPhoto)