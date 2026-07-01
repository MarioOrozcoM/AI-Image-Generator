const prompt = document.getElementById('prompt');
const submitButton = document.getElementById('generate-btn');
const loadingIndicator = document.getElementById('loading-text');
const generatedImage = document.getElementById('generated-image');

submitButton.addEventListener('click',()=>{
    // Check if the prompt is empty, if so, alert the user to enter a prompt
    if(prompt.value.trim() === ''){
        alert('Please enter a prompt');
        return;
    }
    // Trim the prompt value to remove any leading or trailing whitespace
    prompt.value = prompt.value.trim();
    // Generate the image URL using the prompt value and a unique seed based on the current timestamp
    const imageUrl = `https://image.pollinations.ai/p/${encodeURIComponent(prompt.value)}?seed=${Date.now()}&height=600`;
    // Hide the generated image and show the loading indicator while the image is being loaded
    generatedImage.style.display = 'none';
    // Show the loading indicator while the image is being loaded
    loadingIndicator.style.display = 'block';
    // Set the onload event for the generated image to display it and hide the loading indicator once the image has finished loading
    generatedImage.onload = () =>{
        generatedImage.style.display = 'block';
        loadingIndicator.style.display = 'none';
    };
    // show the image
    generatedImage.src = imageUrl;
});