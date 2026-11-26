const URL = "https://cataas.com/cat/cute"
let currentCopyableLink = URL

const radio1 = document.getElementById("blur")

const radios = {
    [0]: document.getElementById("none"),
    [1]: document.getElementById("mono"),
    [2]: document.getElementById("negatee"),
    [3]: document.getElementById("blur"),
}
console.log(radios);

function getFilter() {
    let currentFilter = "none"
    for (let i in radios) {
        const radio = radios[i]
        if (!radio) {continue}
        if (radio.checked) {
            currentFilter = radio.id
            break
        }
    }

    return currentFilter
}

const createImage = (url) => {
    const oldImg = document.getElementById("CATIMAGE")
    if (oldImg) {
        oldImg.remove()
    }
    

    const image = document.createElement("img")
    image.src = url;
    image.alt = "c a t"
    image.id = "CATIMAGE"
    image.style.height = "400px"
    image.style.display = "block"
    image.style.margin = "auto"

    document.querySelector("body").appendChild(image)
    return image
}

const getPhoto = async()=>{
    let newPostsURL = URL
    
    const imgFilter = getFilter()
    if (imgFilter != "none"){
        if (imgFilter == "blur"){
            newPostsURL = URL.concat(`?${imgFilter}=10`)
        }else {
            newPostsURL = URL.concat("?filter=").concat(imgFilter)
        }
    }

    fetch(newPostsURL)
    .then(json => {
        console.log(json);
        
        const image = createImage(json.url)

        currentCopyableLink = json.url
        document.getElementById("copyableLink").value = currentCopyableLink
    })
}

getPhoto()

for (let i in radios) {
    const radio = radios[i]
    if (!radio) {continue}
    radio.addEventListener("click", getPhoto)
}
