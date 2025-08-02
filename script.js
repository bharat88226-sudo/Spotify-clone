 async function testToBackend() {
const respose= await fetch("http://localhost:3000/");
    console.log(respose.text())
}

console.log("Welcome for Spotify");


let index = 0;
let audioElement =new Audio('songs/1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar'); 
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let songItem = Array.from(document.getElementsByClassName('songItem')); 

let songs =[
    {songName:"Salam-e-Ishq", filePath:"songs/1.mp3",coverPath:"img.png"},
    {songName:"Salam-e-Ishq", filePath:"songs/2.mp3",coverPath:"img.png"},
    {songName:"Salam-e-Ishq", filePath:"songs/3.mp3",coverPath:"img.png"},
    {songName:"Salam-e-Ishq", filePath:"songs/4.mp3",coverPath:"img.png"},
    {songName:"Salam-e-Ishq", filePath:"songs/5.mp3",coverPath:"img.png"},
    {songName:"Salam-e-love", filePath:"songs/6.mp3",coverPath:"img.png"},
    {songName:"Salam-e-Ishq", filePath:"songs/7.mp3",coverPath:"img.png"},
    {songName:"Salam-e-Ishq", filePath:"songs/8.mp3",coverPath:"img.png"},
];

songItem.forEach((element,i)=>{
   
     element.getElementsByTagName("img")[0].src= songs[i].coverPath;
    element.getElementsByClassName("songName")[0].innerText= songs[i].songName;

})
 
masterPlay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        masterPlay.src = 'pause.jpg';
        gif.style.opacity = 1;
    } else {
        audioElement.pause();
        masterPlay.src = 'p.png';
        gif.style.opacity = 0;
    }
});

audioElement.addEventListener('timeupdate', () => {
    let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
    myProgressBar.value = progress;
});

myProgressBar.addEventListener('change', () => {
    audioElement.currentTime = (myProgressBar.value * audioElement.duration) / 100;
});

const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItem')).forEach((element) => {
        element.classList.remove('pause-songItem');
        element.classList.add('play-songItem');
    });
};

Array.from(document.getElementsByClassName('songItem')).forEach((element) => {
    element.addEventListener('click', (e) => {
        makeAllPlays();
         
        let index = parseInt(e.target.id); 

        e.target.classList.remove('play-songItem');
        e.target.classList.add('pause-songItem');

        
        audioElement.src = songs[index].filePath;
        masterSongName.innerText = songs[index].songName;
        audioElement.currentTime = 0;
        audioElement.play();

        masterPlay.src = 'pause.jpg';
        gif.style.opacity = 1;
    });
});
document.getElementById('next').addEventListener('click', () => {
    if (index >= 7) { 
        index = 0;
    } else {
        index += 1;
    }
    audioElement.src = songs[index].filePath;
     masterSongName.innerText = songs[index].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.src = 'pause.jpg';
    gif.style.opacity = 1;
});

document.getElementById('previous').addEventListener('click', () => {
    if (index <= 0) {
        index = 0;
    } else {
        index -= 1;
    }
    audioElement.src = songs[index].filePath;
    masterSongName.innerText = songs[index].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.src = 'pause.jpg';
    gif.style.opacity = 1;
});