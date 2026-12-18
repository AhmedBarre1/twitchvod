import { Button } from "ui";
import ReactPlayer from "react-player";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { pause, play } from "../utils";

export default function Video() {
  const [currtime, setCurrtime] = useState({
    textTime: "0:00",
    time: 0,
    duration: "0:00",
    durationSecs: 0,
  });
  const [playing, setPlaying] = useState(false);
  var Time = (secs:number) => {
    var sec_num = parseInt(secs, 10)
    var hours   = Math.floor(sec_num / 3600)
    var minutes = Math.floor(sec_num / 60) % 60
    var seconds = sec_num % 60

    return [hours,minutes,seconds]
        .map(v => v < 10 ? "0" + v : v)
        .filter((v,i) => v !== "00" || i > 0)
        .join(":")
}
  const changeTime = (e) => {
    document.querySelector("#video").currentTime = e.target.value;
    console.log(Time(e.target.value))
    setCurrtime({
      ...currtime,
      time: e.target.value,
      textTime: Time(e.target.value),
    });
  };
  const playStart = () => {
    let video: any = document.querySelector("#video");
    playing ? video.pause() : video.play();
    setPlaying(!playing);
  };

  if (typeof window !== "undefined") {
    useEffect(() => {
      const run = () => {
        let vid: any = document.querySelector("#video");
        var minutes = Math.floor(vid.duration / 60);
        var seconds = vid.duration - minutes * 60;
        let f = Time(Math.floor(vid.duration))
        setCurrtime({
          ...currtime,
          duration: f,
          durationSecs: vid.duration,
        });
      };
        run();
        let rel = document.querySelector("#sel");
        let div = document.createElement("div");
        let ss = div.style
        ss.backgroundColor="purple"
        ss.width='5vw'
        ss.height="5vh"
        ss.zIndex="30"
        ss.margin='10px'
        rel?.appendChild(div)
        let a = document.querySelector("#green");
let s = 0;

a.onmouseup = function(es){
    s=0
    console.log(s)


}
        a.onmousedown=(e)=>{
            s=1
            console.log(s)

            
            a.onmousemove = function(es){
                if(s==1){
                    let b = es.pageX-300
                    a.style.width = b+"px"
                }

            }
            // a?.addEventListener('mousemove',(e)=>{
            //     console.log(e.pageX)

            // })

            // rel?.addEventListener("mousemove",(el)=>{
            //     let bl:any = document.querySelector("#o")
            //     div.style.position = "absolute";
            //     div.style.left = (el.pageX-1230) + "px";
            //     // bl.style.top = (e.pageY) + "px";
    
            // })
        }
    }, []);

    let video: any = document.querySelector("#videocont");
    let playpause: any = document.querySelector("#playpause");
    playpause.style.visibility = "visible";

    video.addEventListener("mouseenter", () => {
      playpause.style.visibility = "visible";
    });
    video.addEventListener("mouseleave", () => {
      playpause.style.visibility = "hidden";
    });

    document.onkeyup = function (event) {
      if (event.which == 32 || event.keyCode == 32) {
        playStart();
        playpause.style.visibility = "visible";
      }
    };


 
  }

  let video: any =
    typeof window !== "undefined"
      ? document.querySelector("#video").duration
      : null;
  return (
    <div className="bg-black w-10/12  h-screen flex flex-col items-end">
      <div
        id="videocont"
        onClick={playStart}
        className=" justify-center z- items-center  bg-red-400 flex jus cursor-pointer z-[48] absolute p-5 text-center"
      >
        <div id="playpause">{playing ? <>{pause()}</> : <>{play()}</>}</div>
      </div>
      <video        
        className="w-full h-screen vid"
        id="video"
        src={"/video.mp4"}
      />
      <label className="text-white text-left flex justify-between items-start  w-full">
        <p>{currtime.textTime}</p>
        <p>{currtime.duration}</p>
      </label>

      <div id='sel' className='w-full h-[40vh] flex bg-blue-400'>
      <input
        value={currtime.time}
        max={currtime.durationSecs}
        onChange={changeTime}
        step="0.1"
        type="range"
        className="w-full"
      />
      <div id='green' className='p-5 absolute bottom-3 bg-green-400 w-[20px]'>s</div>
      </div>

 

    </div>
  );
}


// import React from 'react'

// const Video = () => {
//     if (typeof window !== "undefined") {

//         document.querySelector("#c").addEventListener("mousemove",(e:any)=>{
//             // console.log(e.pageX)
            // console.log(e.offsetX)
            // let bl:any = document.querySelector("#o")
            // bl.style.position = "absolute";
            // bl.style.left = (e.pageX-1230) + "px";
            // // bl.style.top = (e.pageY) + "px";



//         })

//     }
//   return (
//     <div className="bg-black w-10/12  h-screen flex flex-col items-center justify-center">
//         <div id='c' className='bg-red-400 absolute h-32 w-5/12 text-white p-2'>
//             <div id="o" className='p-2 bg-blue-400 w-1/12'>s</div>
//         </div>
        
//         </div>
//   )
// }

// export default Video