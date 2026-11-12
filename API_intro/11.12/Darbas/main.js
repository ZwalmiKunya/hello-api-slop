const URL = "https://coffee.alexflipnote.dev/random.json"

const getPhoto = async()=>{
    const result = await fetch(URL);
    // console.log(result);

    const dataLink = await result.json();
    // console.log(dataLink);

    const oldImg = document.getElementById("IMAGE")
    if (oldImg) {
        oldImg.remove()
    }
    
    const image = document.createElement("img")
    image.src = dataLink.file;
    image.alt = "c o f f e e"
    image.id = "IMAGE"
    image.style.height = "400px"
    image.style.display = "block"
    image.style.margin = "auto"

    document.querySelector("body").appendChild(image)
}

const fetchPhotoButton = document.getElementById("getPhoto")
fetchPhotoButton.addEventListener("click", getPhoto)






// FUNCTIONS
const createPost = (article, container) =>{
    const divCard = document.createElement("div");
    const articleHeading = document.createElement("h3")
    const articleParagraph = document.createElement("p")
            
    divCard.style.paddingLeft = "0.5rem"
    divCard.style.paddingRight = "0.5rem"
    divCard.style.margin = "1rem 5px 1rem, 5px"
    divCard.style.border = "1px solid black"
    divCard.style.borderRadius = "0.5rem"

    articleHeading.textContent = article.title
    articleParagraph.textContent = article.body

    divCard.append(articleHeading, articleParagraph)
    container.append(divCard)
}


// ==============================================================================
const container = document.getElementById("container")
const numberInput = document.getElementById("numberInput")
const button = document.getElementById("getButton")

const posts_URL = "https://jsonplaceholder.typicode.com/posts"

const getPosts = () =>{
    const newPostsURL = posts_URL.concat("/")

    fetch(newPostsURL + numberInput.value)
        .then(response => response.json())
        .then(json => {
            console.log(json)

            createPost(json, container)
        })
}

button.addEventListener("click", getPosts)


// ==============================================================================
const containerMultiplePosts = document.getElementById("containerMultiplePosts")
const userNumberInput = document.getElementById("userNumberInput")
const getUserPostsButton = document.getElementById("getUserPostsButton")

const getAllUserPosts = () =>{
    const newPostsURL = posts_URL.concat("?userId=")

    fetch(newPostsURL + userNumberInput.value)
        .then(response => response.json())
        .then(json => {
            console.log(json)

            json.forEach(article => {
                createPost(article, containerMultiplePosts)
            });
        })
}


getUserPostsButton.addEventListener("click", getAllUserPosts)