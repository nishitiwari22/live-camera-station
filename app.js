const video = document.getElementById("video");
const canvas = document.getElementById("overlay");
const ctx = canvas.getContext("2d");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const statusText = document.getElementById("statusText");
const statusDot = document.getElementById("statusDot");
const cameraState = document.getElementById("cameraState");
const placeholder = document.getElementById("placeholder");
const boxesToggle = document.getElementById("boxesToggle");
let model = null, stream = null, running = false, busy = false, animationId = null;
let lastPredictions = [];

function setStatus(message, ready=false) {
  statusText.textContent = message;
  statusDot.classList.toggle("ready", ready);
}
function fitCanvas() {
  const rect = video.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
}
function render(predictions) {
  const rect = video.getBoundingClientRect();
  ctx.clearRect(0,0,rect.width,rect.height);
  if (!boxesToggle.checked || !video.videoWidth) return;
  // The video uses object-fit: contain, so calculate its displayed image area.
  const scale = Math.min(rect.width/video.videoWidth, rect.height/video.videoHeight);
  const shownW = video.videoWidth*scale, shownH = video.videoHeight*scale;
  const offsetX = (rect.width-shownW)/2, offsetY = (rect.height-shownH)/2;
  predictions.forEach(p => {
    const [x,y,w,h] = p.bbox;
    const bx=offsetX+x*scale, by=offsetY+y*scale, bw=w*scale, bh=h*scale;
    ctx.lineWidth=3; ctx.strokeStyle="#61e1dc"; ctx.strokeRect(bx,by,bw,bh);
    const label = `${p.class} ${(p.score*100).toFixed(1)}%`;
    ctx.font="bold 13px Segoe UI, Arial";
    const tw=ctx.measureText(label).width;
    ctx.fillStyle="#61e1dc"; ctx.fillRect(bx,Math.max(0,by-25),tw+14,24);
    ctx.fillStyle="#07151c"; ctx.fillText(label,bx+7,Math.max(0,by-8));
  });
}
function showPredictions(predictions) {
  lastPredictions = predictions;
  const sorted = [...predictions].sort((a,b)=>b.score-a.score);
  document.getElementById("objectCount").textContent = sorted.length;
  const confidence = document.getElementById("confidence");
  const main = document.getElementById("mainResult");
  const list = document.getElementById("detections");
  if (!sorted.length) {
    confidence.textContent="—";
    main.className="main-result empty";
    main.innerHTML='<div class="result-icon">✦</div><div><b>No familiar object detected</b><span>Try moving it closer or changing the lighting.</span></div>';
    list.innerHTML='<p class="muted">No detections in this frame.</p>';
    return;
  }
  const top=sorted[0], pct=(top.score*100).toFixed(1);
  confidence.textContent=`${pct}%`;
  main.className="main-result";
  main.innerHTML=`<div class="result-icon">✦</div><div><b>${escapeHtml(top.class)}</b><span>Top prediction · ${pct}% confidence</span></div>`;
  list.innerHTML=sorted.map(p=>`<div class="detection-row"><span>${escapeHtml(p.class)}</span><span>${(p.score*100).toFixed(1)}%</span></div>`).join("");
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
async function detectLoop() {
  if (!running || busy) return;
  if (video.readyState >= 2 && model) {
    busy=true;
    try {
      const predictions=await model.detect(video,20,0.45);
      showPredictions(predictions);
      render(predictions);
    } catch(e) { console.error(e); }
    busy=false;
  }
  if (running) animationId=requestAnimationFrame(detectLoop);
}
async function start() {
  startBtn.disabled=true;
  try {
    setStatus("Loading AI model…");
    if (!model) {
      if (!window.tf || !window.cocoSsd) throw new Error("AI libraries did not load. Check your internet connection and reload the page.");
      await tf.ready();
      model=await cocoSsd.load({base:"lite_mobilenet_v2"});
    }
    setStatus("AI model ready",true);
    stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment",width:{ideal:1280},height:{ideal:720}},audio:false});
    video.srcObject=stream;
    await video.play();
    placeholder.style.display="none";
    cameraState.textContent="Camera is running";
    running=true; stopBtn.disabled=false; startBtn.textContent="Restart camera";
    fitCanvas(); detectLoop();
  } catch(err) {
    console.error(err);
    setStatus("Setup needs attention");
    alert("Could not start the camera/AI.\n\n"+(err.message || err.name)+"\n\nCheck camera permission, use Chrome or Edge, and open this project through the START file (localhost).");
    startBtn.disabled=false;
  }
}
function stop() {
  running=false;
  if(animationId) cancelAnimationFrame(animationId);
  if(stream) stream.getTracks().forEach(t=>t.stop());
  stream=null; video.srcObject=null;
  ctx.clearRect(0,0,canvas.width,canvas.height);
  placeholder.style.display="flex";
  cameraState.textContent="Camera is off";
  stopBtn.disabled=true; startBtn.disabled=false; startBtn.textContent="Start camera & AI";
  setStatus(model?"AI model ready":"Model not loaded",!!model);
  document.getElementById("objectCount").textContent="0";
  document.getElementById("confidence").textContent="—";
  document.getElementById("mainResult").className="main-result empty";
  document.getElementById("mainResult").innerHTML='<div class="result-icon">✦</div><div><b>Waiting for an object</b><span>Start the camera and show an object.</span></div>';
  document.getElementById("detections").innerHTML='<p class="muted">No detections yet.</p>';
}
startBtn.addEventListener("click",start);
stopBtn.addEventListener("click",stop);
boxesToggle.addEventListener("change",()=>render(lastPredictions));
window.addEventListener("resize",()=>{if(running){fitCanvas();render(lastPredictions);}});
window.addEventListener("beforeunload",()=>{if(stream)stream.getTracks().forEach(t=>t.stop());});
