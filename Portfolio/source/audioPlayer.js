window.onload = setupPage

let currentPlayingAudioElement;
let currentAudioCard;

let audioControls;
let progressSlider;
let songName;
let currentTime;
let songLength;
let pausePlayuButton;

let mouseDownOnSlider;

function setupPage()
{
    progressSlider = document.querySelector("#songProgressSlider");

    progressSlider.addEventListener("mousedown", () => { mouseDownOnSlider = true; });
    progressSlider.addEventListener("mouseup", () => { mouseDownOnSlider = false; });

    songName = document.querySelector("#songName");

    audioControls = document.querySelector("#audioPlayerControls");
    currentTime = document.querySelector("#currentTime");
    songLength = document.querySelector("#songLength");

    pausePlayButton = document.querySelector("#pausePlayButton");

    pausePlayButton.addEventListener("click", pausePlayCurrentAudioFromControls);

    let buttons = document.querySelectorAll(".musicButton");
    for(let i = 0; i < buttons.length; i++){
        buttons[i].addEventListener("click", toggleAudio);
    }
}

function pausePlayCurrentAudioFromControls(event)
{
    if(currentPlayingAudioElement != null)
    {
        pausePlayCurrentAudio();
    }
}

function pausePlayCurrentAudio()
{
    // If the audio is paused, play
    if(currentPlayingAudioElement.paused)
    {
        currentPlayingAudioElement.play();
        currentAudioCard.children[1].classList.add("playingDisk");
        currentAudioCard.children[1].classList.remove("pausedDisk");
        pausePlayButton.innerHTML = "⏸︎";
    }
    // Otherwise, pause it.
    else {
        currentPlayingAudioElement.pause();
        currentAudioCard.children[1].classList.add("pausedDisk");
        currentAudioCard.children[1].classList.remove("playingDisk");
        pausePlayButton.innerHTML = "⏵︎";
    }
}

function toggleAudio(event)
{
    let audioElement = event.currentTarget.children[0];
    currentAudioCard = event.currentTarget;

    // Show the player if this is the first audio clip users are clicking on
    if(currentPlayingAudioElement == null)
    {
        audioControls.style.opacity = 1;
    }

    // If there is a song playing, and it is not the song the user clicked on.
    if (currentPlayingAudioElement != audioElement)
    {
        // If there is a song already playing
        if(currentPlayingAudioElement != null)
        {
            // Pauses current audio
            currentPlayingAudioElement.pause();
            currentPlayingAudioElement.currentTime = 0;

            // Removes event listeners
            currentPlayingAudioElement.removeEventListener("timeupdate", updateSliderFromAudio);
            progressSlider.removeEventListener("change", updateAudioFromSlider);
            
            // Removes disc classes from the node
            currentPlayingAudioElement.parentNode.children[1].classList.remove("playingDisk");
            currentPlayingAudioElement.parentNode.children[1].classList.remove("pausedDisk");
            currentPlayingAudioElement.parentNode.children[1].classList.remove("selectedDisk");
            currentPlayingAudioElement.parentNode.children[1].classList.add("unselectedDisk");
        }

        // Update player with title of song
        songName.innerHTML = event.currentTarget.children[2].children[0].innerHTML;

        // Set length of bar in the audio player to be the length of the song
        progressSlider.max = audioElement.duration;
        progressSlider.value = 0;

        // Update the audio player text to show how long the song is
        songLength.innerHTML = formatMinutesAndSeconds(audioElement.duration);
        currentTime.innerHTML = formatMinutesAndSeconds(0);

        // Add classes to disk image so it displays properly
        event.currentTarget.children[1].classList.remove("unselectedDisk");
        event.currentTarget.children[1].classList.add("selectedDisk");

        // Update currently playing audio element
        currentPlayingAudioElement = audioElement;
        
        // Add event listeners for the audio player
        audioElement.addEventListener("timeupdate", updateSliderFromAudio);
        progressSlider.addEventListener("change", updateAudioFromSlider);
        progressSlider.addEventListener("input", updateTextFromSliding);
    }

    if(currentPlayingAudioElement != null)
    {
        pausePlayCurrentAudio();
    }
}

function updateSliderFromAudio(event)
{
    if(!mouseDownOnSlider){
        progressSlider.value = event.target.currentTime;
        currentTime.innerHTML = formatMinutesAndSeconds(event.target.currentTime);
        console.log(event.target.currentTime + " / " + event.target.duration);
        console.log(formatMinutesAndSeconds(event.target.currentTime) + " / " + formatMinutesAndSeconds(event.target.duration));
        console.log(" ");
    }
}

function updateAudioFromSlider(event)
{
    currentPlayingAudioElement.currentTime = event.target.value;
}

function updateTextFromSliding(event)
{
    currentTime.innerHTML = formatMinutesAndSeconds(event.target.value);
}

function formatMinutesAndSeconds(value)
{
    roundedValue = Math.floor(value);
    minutes = Math.floor(roundedValue / 60);
    seconds = roundedValue % 60

    if(seconds < 10){
        seconds = "0" + seconds;
    }

    return minutes + ":" + seconds
}
