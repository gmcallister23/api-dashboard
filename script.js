const dogApi = document.getElementById('dog-api');

//Dog Image

async function getDogImage() {
    const response = await fetch ();
    const data = await response.json();
    const dogApi = document.getElementById('dog-output');
    if (dogApi) dogApi.innerHTML= "";
    const img = document.createElement('img');
    img.src = data.message;
    dogApi.appendChild(img);
    console.log('Dog Image URL:', data.message);
}

//Weather API

