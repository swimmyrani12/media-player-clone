const speedUp=document.querySelector("#speedUp");
const speedDown=document.querySelector("#speedDown");
const volumeUp=document.querySelector("#volumeUp");
const volumeDown=document.querySelector("#volumeDown");
const videoBtn=document.querySelector("#videoBtn");
const videoInput=document.querySelector("#videoInput");
const videoPlayer=document.querySelector("#main");
const toast=document.querySelector(".toast") 

const handleInput =()=>{
    videoInput.click();
}
const acceptinputHandeler=(obj)=>{
    const selectedVideo=obj.target.files[0];
    const link=URL.createObjectURL(selectedVideo);
    const videoElement=document.createElement("video");
    videoElement.src=link;
    videoElement.setAttribute("class","video");
    videoPlayer.appendChild(videoElement);

    videoElement.addEventListener("timeupdate", () => {
        timer.textContent =
            `${formatTime(videoElement.currentTime)} / ${formatTime(videoElement.duration)}`;
    });
    
    videoElement.play();
    videoElement.volume=0.3;
    
}
const speedUpHandeler=()=>{
    const videoElement=document.querySelector("video");
    if(videoElement==null){
        return;
    }
    const increaseSpeed =videoElement.playbackRate+ 0.5;
    videoElement.playbackRate=increaseSpeed;
    showToast(increaseSpeed+"X");
}
const speedDownHandeler=()=>{
    const videoElement=document.querySelector("video");
    if(videoElement==null){
        return;
    }
    if(videoElement.playbackRate>0){
        const decreaseSpeed =videoElement.playbackRate - 0.5;
        videoElement.playbackRate=decreaseSpeed;
        showToast(decreaseSpeed+"X");
    }
    
    
}
const volumeUpHandeler=()=>{
    const videoElement=document.querySelector("video");
    if(videoElement==null){
        return;
    }if(videoElement.volume >=1){
        return;
    }
    const increasedVolume= Math.min(1,Math.round((videoElement.volume + 0.1) * 10) / 10); 
    videoElement.volume=increasedVolume;
    const percentage=(increasedVolume *100) +"%";
    showToast(percentage);
}
const volumeDownHandeler =()=>{
    const videoElement=document.querySelector("video");
    if(videoElement==null){
        return;
    }if(videoElement.volume<=0.1){
        videoElement.volume=0;
        return;
    }
    const decreasedVolume= Math.max(0,Math.round((videoElement.volume - 0.1) * 10) / 10);
    videoElement.volume=decreasedVolume;
    const percentage=(decreasedVolume*100) +"%";
    showToast(percentage);
}
function showToast(message){
    toast.textContent=message;
    toast.style.display="block";
    setTimeout(() => {
        toast.style.display="none"
    },2000);
}

speedUp.addEventListener("click",speedUpHandeler );
speedDown.addEventListener("click",speedDownHandeler );
volumeUp.addEventListener("click",volumeUpHandeler );
volumeDown.addEventListener("click",volumeDownHandeler );


videoBtn.addEventListener("click", handleInput);
videoInput.addEventListener("change",acceptinputHandeler);

const handleFullScreen =()=> {
    videoPlayer.requestFullscreen();
}
const fullScreenElem=document.querySelector("#fullScreen");
fullScreenElem.addEventListener("click",handleFullScreen);

const play=document.querySelector("#play");
const pause=document.querySelector("#pause");
const backward=document.querySelector("#backward");
const forward=document.querySelector("#forward");
const timer = document.querySelector("#timer");


const playHandeler=()=>{
    const videoElement = document.querySelector("video");
    videoElement.play();
}
const pauseHandeler=()=>{
    const videoElement = document.querySelector("video");
    videoElement.pause();
}
const backwardhandeler=()=>{
    const videoElement = document.querySelector("video");
    if(videoElement==null){
        return;
    }
    videoElement.currentTime=videoElement.currentTime -5;


}
const forwardhandeler =()=>{
    const videoElement = document.querySelector("video");
    if(videoElement==null){
        return;
    }
    console.log("forward clicked");
    console.log("before:", videoElement.currentTime);
    videoElement.currentTime=videoElement.currentTime + 10;
    console.log("after:", videoElement.currentTime);
}
const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
};
play.addEventListener("click",playHandeler);
pause.addEventListener("click",pauseHandeler);
backward.addEventListener("click",backwardhandeler);
forward.addEventListener("click",forwardhandeler);