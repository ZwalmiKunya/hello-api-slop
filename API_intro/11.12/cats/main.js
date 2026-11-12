const URL = "https://cataas.com/cat/cute?filter=mono"

const getPhoto = async()=>{
    // const newPostsURL = URL.concat("/")
    
    fetch(URL)
    .then(json => {
        console.log(json);
        
        const oldImg = document.getElementById("CATIMAGE")
        if (oldImg) {
            oldImg.remove()
        }
        
        const image = document.createElement("img")
        image.src = json.url;
        image.alt = "c a t"
        image.id = "CATIMAGE"
        image.style.height = "400px"
        image.style.display = "block"
        image.style.margin = "auto"

        document.querySelector("body").appendChild(image)

        document.getElementById("copyableLink").textContent = URL
    })
}

getPhoto()
