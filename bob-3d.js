'use strict';

window.Bob3D = (() => {
  const geometry=window.BobGeometry;
  const markers=window.BobMarkers;
  const sideView=[Math.PI/2+.13,.07];
  const rearOrder=[
    '① 中央由右往左剪',
    '② 从中央继续向左剪',
    '③ 回到中央检查长度',
    '④ 右侧从右往中央剪',
  ];
  const steps = [
    { short:'定点分区', title:'沿后颈发际分出第一排', seconds:7, page:18, photos:'1–3',
      text:'先让头略微前倾。后区从最靠近后颈的第一排开始。',
      beats:[
        ['找后颈三个位置','在后区正中找到 14 号后枕凹处，再看 15 号后中点和两侧的 16 号发际外角。'],
        ['从中间向两边连线','先沿头部正中线分开左右，再从后枕凹处向两边分。绿色分片线中间高、两侧低，顺着后颈的发际走。'],
        ['放下第一排头发','把绿色线以下的头发放下来。原书示范的分片约 2 厘米厚，后面会从这一排里再取更小的发片。'],
      ],
      view:[Math.PI-.18,.23], marks:['分片线','正中线'] },
    { short:'分片与提拉', title:'取中央发片，梳下再夹住', seconds:8, page:19, photos:'4–7',
      text:'这一款的中央发片沿自然垂落的方向梳下，在颈部中段夹住。',
      beats:[
        ['找后区正中央','从第一排中间取一小片，发根对着后中线。先只操作这一片。'],
        ['沿发根往下梳','梳子竖着从发根向下梳，过了发际再翻转梳子，让发片顺着自然落向梳直。'],
        ['把发片夹平','左手食指和中指在颈部中段夹住发片，中指碰到后区正中央。让头发平铺在两指间，黄线标出这一刀的位置。'],
      ],
      view:[Math.PI,.11], marks:['中央发片','定长位置'] },
    { short:'剪中央与两侧', title:'沿中央的长度，把左右剪齐', seconds:10, page:20, photos:'10–15',
      text:'中央的第一刀用原书第 18 页照片 8–9 对照，两侧的剪法见下一页。',
      beats:[
        ['先剪中央这一下','沿中指平剪中央发片。剪完看中间的发尾，左右两侧接下来都照这个长度剪。'],
        ['把发片拉成板状','从上方看蓝色截线。两侧发片拉到同一平面时，这条线是直的。从后方沿黄线水平剪，左右两端就能接上同一条底线。'],
        ['按原书四个动作剪齐','以右手为例，中央先由右往左剪，接着向左侧推进。回到中央核对长度，再从右侧往中央剪。虚线表示剪刀移动和停下来检查的位置。'],
      ],
      view:[Math.PI-.36,.12], marks:['拉出的发片','后区剪切线'], sources:[[19,'8–9']] },
    { short:'逐排剪齐', title:'第二排照着第一排剪', seconds:9, page:21, photos:'16–21',
      text:'头保持前倾，从后枕凹处上方的骨点分出第二排。分片线与第一排平行。先照着第一排的长度剪中央，再往左、往右把这一排剪齐。',
      beats:[
        ['找高一点的骨点','第一排从 14 号后枕凹处起。第二排往上移，找 13 号后枕凹处上方的骨点。'],
        ['平行取下一条分片线','从 13 号往两边分出第二条八字形线。把两条绿线对照着看，它们的走向一致。'],
        ['放下第二排，沿底线剪','先让第二排和第一排一起垂下来。以第一排为引导，剪中央，再剪两边。每剪完一排，用左手轻轻向上推发尾，检查它向内弯起来的样子。'],
      ],
      view:[Math.PI-.32,.19], marks:['分片线','已建立的底线'] },
    { short:'先剪齐耳后', title:'先拿后区的长度剪齐耳后', seconds:12, page:27, photos:'45–50',
      text:'先只处理绿色这小片。它往后梳时用后区定长度，剪完再往侧面梳，给下一步留下引导。',
      beats:[
        ['找到耳后分界','先找 10 号黄金点，再找耳后。原书这条分区线经过黄金点，从耳后下来。'],
        ['向后梳，照后区剪齐','看绿发片向后拉平。黄线先从已经剪好的后区接过来，再沿这条线剪掉绿色发片下面露出的长度。'],
        ['改向侧面梳，修掉长梢','仍是同一片。把它梳向侧面，耳后端头会露出长发尾。沿侧面底线修齐，留下下一片可跟随的长度。'],
      ],
      views:[[2.27,.16],[2.78,.12],sideView], marks:['耳后这片','后区到耳后的剪切线'],
      sources:[[27,'45'],[27,'46–49'],[28,'51–56']] },
    { short:'再剪侧区', title:'从耳后剪向脸侧，前端留长', seconds:13, page:29, photos:'57–62',
      text:'耳后剪好的那一小段是侧区的起点。绿发片从耳后向脸侧展开，黄线在靠脸一端略低一些。',
      beats:[
        ['先找接线起点','先看已经剪好的耳后引导，再找 5 号太阳穴和 8 号头侧凸点，用它们确定侧区的分片。'],
        ['从耳后延长湿剪底线','从耳后引导往脸侧延长黄线。靠脸一端略低，所以湿剪时这一端会留得稍长。'],
        ['剪到脸侧，再看发尾回缩','顺着黄线从耳后剪到脸侧。剪完留意前端的小竖标。发尾吹干后向内收、位置上抬，逐渐接近后区的水平底线。也可以点湿剪和干发反复对照。'],
      ],
      view:sideView, marks:['侧区发片','剪切线 · 虚线为对照'],
      compare:true, sources:[[29,'57–59'],[29,'60–62'],[30,'63–68']] },
    { short:'检查底线', title:'从左右两端检查底线', seconds:8, page:42, photos:'133–136',
      text:'吹干后，头发会往里卷，表层和靠脸的头发尤其容易显短。等头发自然落下来，再检查左右两边和底线，修掉超出轮廓的发尾。',
      beats:[
        ['先看左右两个端点','让头发自然落下来，从后面看两边的发尾是不是一样高。再沿着底线往中间看。'],
        ['找出伸出底线的发尾','看黄线下面有没有零星长发。按原书的方式，徒手修掉露出来的部分，检查从中间一直做到两端。'],
        ['让头发自然落下再复看','从侧面比较湿剪和干发。靠脸的发尾干后会往上收，最后看它是否接上后区的水平底线。'],
      ],
      views:[[Math.PI-.20,.09],[Math.PI-.20,.09],sideView], compare:true, marks:null }
  ];

  function stageLabel(step,t,override) {
    if(step===2) return rearOrder[geometry.rearAction(t)] ?? '';
    if(step===geometry.chapters.ear) {
      if(t<.31) return '';
      if(t<.49) return '耳后发片向后梳';
      if(t<.65) return '沿后区底线剪齐';
      if(t<.83) return '同一片改向侧面梳';
      if(t<.98) return '剪掉露出的长发尾';
      return '耳后引导已剪好';
    }
    if(step!==geometry.chapters.side||t<.65) return '';
    if(t<.75) return '沿耳后放下侧区发片';
    if(t<.907) return '湿剪时靠脸一端留长';
    if(override!==null) return override?'湿剪底线':'干发底线示意';
    return '干后向内收，发尾上移';
  }

  function liftDescription(step,t) {
    if(step===1||step===2&&t<.31||step===3&&t<.65) return {
      title:'后区中央 · 顺着自然落向',
      text:'把发片朝后往下梳。夹发片时，中指只碰到后区正中一点，让这一片与该处头皮保持平行。',
      source:[19,'原书第 18 页 · 注 3'], view:[Math.PI-.42,.11],
    };
    if(step===2||step===3||step===geometry.chapters.ear&&t<.65) return {
      title:'后区两侧 · 向下拉成同一平面',
      text:'朝后梳下，把左右发片拉平到同一个面里。此后，剪刀顺着黄线走。蓝色框标的是发片所在的面。',
      source:[20,'原书第 19 页 · 注 5'], view:[Math.PI-.48,.14],
    };
    if(step===geometry.chapters.ear||step===geometry.chapters.side) return {
      title:'耳后接侧区 · 0° 平面',
      text:'从耳上骨骼凸点垂直向下，沿蓝色的 0° 平面梳理和拉出发片。湿剪的黄线在脸侧略低，表示那一端留得稍长。',
      source:[30,'原书第 29 页 · 注 14'], view:[Math.PI*.72,.13],
    };
    return null;
  }

  const canvasVertex = `
    precision mediump float;
    attribute vec3 aPosition;
    attribute vec3 aNormal;
    attribute vec3 aColor;
    uniform vec2 uOrbit;
    uniform float uAspect;
    uniform float uDistance;
    uniform float uTilt;
    varying vec3 vNormal;
    varying vec3 vColor;
    vec3 headPose(vec3 p) {
      float c=cos(uTilt), s=sin(uTilt);
      return vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z);
    }
    void main() {
      vec3 p=headPose(aPosition-vec3(0.,.82,0.))+vec3(0.,.82-1.34,0.);
      float sy=sin(uOrbit.x), cy=cos(uOrbit.x);
      float sp=sin(uOrbit.y), cp=cos(uOrbit.y);
      vec3 yaw=vec3(cy*p.x-sy*p.z,p.y,sy*p.x+cy*p.z);
      vec3 view=vec3(yaw.x,cp*yaw.y-sp*yaw.z,sp*yaw.y+cp*yaw.z);
      float w=uDistance-view.z;
      gl_Position=vec4(view.x*2.63/uAspect,view.y*2.63,.97*w-.84,w);
      vNormal=headPose(aNormal);
      vColor=aColor;
    }
  `;
  const canvasFragment = `
    precision mediump float;
    varying vec3 vNormal;
    varying vec3 vColor;
    uniform vec2 uOrbit;
    void main() {
      vec3 n=normalize(vNormal);
      vec3 view=vec3(sin(uOrbit.x)*cos(uOrbit.y),sin(uOrbit.y),cos(uOrbit.x)*cos(uOrbit.y));
      vec3 key=normalize(vec3(-.55,.82,.51)+.52*view);
      float diffuse=max(dot(n,key),0.);
      float spec=pow(max(dot(n,normalize(view+key)),0.),20.);
      float rim=pow(1.-abs(dot(n,view)),2.);
      vec3 fill=vec3(.63,.70,.66);
      vec3 color=vColor*(fill+diffuse*.48)+vec3(.080,.080,.063)*spec+vec3(.031,.056,.046)*rim;
      gl_FragColor=vec4(color,1.);
    }
  `;

  function programFor(gl) {
    function shader(kind,source) {
      const s=gl.createShader(kind);
      gl.shaderSource(s,source);
      gl.compileShader(s);
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    }
    const vert=shader(gl.VERTEX_SHADER,canvasVertex);
    const frag=shader(gl.FRAGMENT_SHADER,canvasFragment);
    const program=gl.createProgram();
    gl.attachShader(program,vert);
    gl.attachShader(program,frag);
    gl.linkProgram(program);
    gl.deleteShader(vert);
    gl.deleteShader(frag);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    return program;
  }

  function makeRenderer(canvas) {
    const gl=canvas.getContext('webgl',{alpha:true,antialias:true,depth:true,premultipliedAlpha:false});
    if(!gl) return null;
    const program=programFor(gl);
    gl.useProgram(program);
    gl.enable(gl.DEPTH_TEST);
    const attributes=['aPosition','aNormal','aColor'].map(n=>gl.getAttribLocation(program,n));
    for(const a of attributes) gl.enableVertexAttribArray(a);
    const uniform=Object.fromEntries(['uOrbit','uAspect','uDistance','uTilt'].map(n=>[n,gl.getUniformLocation(program,n)]));
    const bottom=gl.createBuffer(), head=gl.createBuffer(), moving=gl.createBuffer();
    function upload(buffer,mesh,usage) {
      gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
      gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(mesh.data),usage);
      return mesh.data.length/9;
    }
    const baseCount=upload(bottom,geometry.standMesh(),gl.STATIC_DRAW);
    const headCount=upload(head,geometry.scalpMesh(),gl.STATIC_DRAW);
    let dynamicCount=0, lastFrame='';
    function drawBuffer(buffer,count,tilt) {
      gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
      attributes.forEach((a,i)=>gl.vertexAttribPointer(a,3,gl.FLOAT,false,36,i*12));
      gl.uniform1f(uniform.uTilt,tilt);
      gl.drawArrays(gl.TRIANGLES,0,count);
    }
    function draw(state) {
      const bounds=canvas.getBoundingClientRect();
      const density=Math.min(2,window.devicePixelRatio||1);
      const w=Math.round(bounds.width*density),h=Math.round(bounds.height*density);
      if(!w||!h) return;
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
      gl.viewport(0,0,w,h);
      gl.clearColor(0,0,0,0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const key=[state.step,state.progress,state.wet,state.pointMode,state.boardShape].join('/');
      if(key!==lastFrame) {
        lastFrame=key;
        dynamicCount=state.pointMode==='all' ? 0 :
          upload(moving,geometry.stage(state.step,state.progress,state.wet,undefined,state.boardShape),gl.DYNAMIC_DRAW);
      }
      gl.uniform2f(uniform.uOrbit,state.yaw,state.pitch);
      gl.uniform1f(uniform.uAspect,w/h);
      gl.uniform1f(uniform.uDistance,state.distance);
      const tilt=geometry.tilt(state.step,state.progress,state.pointMode);
      drawBuffer(bottom,baseCount,0);
      drawBuffer(head,headCount,tilt);
      drawBuffer(moving,dynamicCount,tilt);
    }
    return {draw,dispose(){
      for(const buffer of [bottom,head,moving]) gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    }};
  }

  function projectWithCanvas(canvas) {
    const ctx=canvas.getContext('2d');
    if(!ctx) return null;
    const base=geometry.standMesh(.54).data;
    const head=geometry.scalpMesh(.55).data;
    let key='',moving=[];
    const vertex=new Float64Array(9);

    function draw(state) {
      const bounds=canvas.getBoundingClientRect();
      const density=Math.min(1.65,window.devicePixelRatio||1);
      const w=Math.round(bounds.width*density),h=Math.round(bounds.height*density);
      if(!w||!h) return;
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
      const newKey=[state.step,state.progress,state.wet,state.pointMode,state.boardShape].join('/');
      if(newKey!==key){
        key=newKey;
        moving=state.pointMode==='all' ? [] : geometry.stage(state.step,state.progress,state.wet,.60,state.boardShape).data;
      }
      const sy=Math.sin(state.yaw),cy=Math.cos(state.yaw),sp=Math.sin(state.pitch),cp=Math.cos(state.pitch);
      const eye=[sy*cp,sp,cy*cp];
      const lighting=[-.55+.52*eye[0],.82+.52*eye[1],.51+.52*eye[2]];
      const length=Math.hypot(...lighting);
      for(let i=0;i<3;i++) lighting[i]/=length;
      const tilt=geometry.tilt(state.step,state.progress,state.pointMode);
      const tris=[];
      function collect(data,rotate) {
        const c=Math.cos(rotate),s=Math.sin(rotate);
        for(let at=0;at<data.length;at+=27) {
          let nx=(data[at+3]+data[at+12]+data[at+21])/3;
          const y=(data[at+4]+data[at+13]+data[at+22])/3;
          const z=(data[at+5]+data[at+14]+data[at+23])/3;
          let ny=c*y-s*z,nz=s*y+c*z;
          const mag=Math.hypot(nx,ny,nz)||1;
          nx/=mag;ny/=mag;nz/=mag;
          const facing=nx*eye[0]+ny*eye[1]+nz*eye[2];
          if(facing<-.14) continue;
          for(let j=0;j<3;j++){
            const off=at+j*9;
            const x=data[off],ay=data[off+1]-.82,az=data[off+2];
            const yr=c*ay-s*az-.52,zr=s*ay+c*az;
            const depth=sy*x+cy*zr;
            const yv=cp*yr-sp*depth,zv=sp*yr+cp*depth;
            const zoom=1.315*h/(state.distance-zv);
            vertex[j*3]=w/2+(cy*x-sy*zr)*zoom;
            vertex[j*3+1]=h/2-yv*zoom;
            vertex[j*3+2]=zv;
          }
          const diffuse=Math.max(0,nx*lighting[0]+ny*lighting[1]+nz*lighting[2]);
          const gloss=.08*Math.max(0,(diffuse+facing)/2)**13;
          const rim=(1-Math.abs(facing))**2;
          const tone=[.64,.70,.66].map((fill,i)=>{
            const v=(data[at+6+i]+data[at+15+i]+data[at+24+i])/3;
            return Math.round(255*geometry.clamp(v*(fill+.48*diffuse)+gloss+.046*rim));
          });
          tris.push({depth:(vertex[2]+vertex[5]+vertex[8])/3, color:'rgb('+tone.join(',')+')',
            points:[vertex[0],vertex[1],vertex[3],vertex[4],vertex[6],vertex[7]]});
        }
      }
      collect(base,0);
      collect(head,tilt);
      collect(moving,tilt);
      tris.sort((a,b)=>a.depth-b.depth);
      ctx.clearRect(0,0,w,h);
      ctx.lineWidth=.55;
      ctx.lineJoin='round';
      for(const {color,points:p} of tris) {
        ctx.fillStyle=color;
        ctx.strokeStyle=color;
        ctx.beginPath();
        ctx.moveTo(p[0],p[1]);ctx.lineTo(p[2],p[3]);ctx.lineTo(p[4],p[5]);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }
    return {draw,dispose(){}};
  }

  function drawCrossSection(canvas,shape) {
    const c=canvas.getContext('2d');
    if(!c) return;
    const width=canvas.width,height=canvas.height;
    const x=p=>width/2+p*102;
    const y=p=>height*.36+p*54;
    c.clearRect(0,0,width,height);
    c.beginPath();c.ellipse(width/2,y(0),66,36,0,0,Math.PI*2);
    c.fillStyle='#dce9df';c.fill();
    c.strokeStyle='#7d9b8d';c.lineWidth=1.4;c.stroke();
    c.beginPath();c.setLineDash([4,5]);
    c.moveTo(width/2,12);c.lineTo(width/2,height-9);
    c.strokeStyle='#789586';c.stroke();c.setLineDash([]);
    const trace=geometry.rearProfile(shape);
    c.beginPath();
    trace.forEach(([a,b],i)=>i ? c.lineTo(x(a),y(b)) : c.moveTo(x(a),y(b)));
    c.lineWidth=3.4;c.strokeStyle='#157487';c.stroke();
    for(const [a,b] of [trace[0],trace.at(-1)]) {
      c.beginPath();c.arc(x(a),y(b),3.6,0,Math.PI*2);
      c.fillStyle='#aa691a';c.fill();
    }
  }

  function markup() {
    return `<section class="bob-lab" aria-label="水平波波头 3D 动画">
      <div class="bob-grid">
        <div class="bob-visual">
          <div class="bob-beats" role="group" aria-label="点、线、面分段播放">
            ${['点','线','面'].map((label,i)=>'<button type="button" data-bob-beat="'+i+'"><b>'+label+
              '</b><span></span></button>').join('')}
          </div>
          <div class="bob-stage">
            <canvas data-bob-model tabindex="0" aria-label="三维头模。拖动旋转，或用键盘方向键切换视角。"></canvas>
            <canvas class="bob-overlay" data-bob-overlay aria-hidden="true"></canvas>
            <div class="bob-stage-top"><span>三维头模</span><span data-bob-direction>后侧</span></div>
            <div class="bob-stage-action" data-bob-action hidden></div>
            <p data-bob-fallback hidden>当前浏览器无法显示三维头模。仍可逐步查看说明和对应的原书照片。</p>
            <div class="bob-stage-tip" data-bob-orbit>拖动旋转 · 双击复位</div>
          </div>
          <div class="bob-view">
            <div class="bob-views" aria-label="预设视角">
              <button data-bob-view="rear" type="button">后面</button>
              <button data-bob-view="side" type="button">侧面</button>
              <button data-bob-view="front" type="button">正面</button>
              <button data-bob-lift type="button" hidden aria-pressed="true">提拉参照</button>
            </div>
            <label class="bob-lens">缩放 <input data-bob-zoom type="range" min="0" max="100" value="44" aria-label="头模缩放"></label>
          </div>
          <div class="bob-playbar">
            <button type="button" class="bob-primary" data-bob-play>播放动画</button>
            <button type="button" class="bob-repeat" data-bob-repeat aria-label="重播本步">重播本步</button>
            <label class="sr" for="bob-scrub">本步进度</label>
            <input type="range" id="bob-scrub" data-bob-scrub min="0" max="100" value="0">
          </div>
        </div>
        <div class="bob-explain">
          <p class="bob-count" data-bob-count></p>
          <h2 data-bob-title></h2>
          <p class="bob-copy" data-bob-text></p>
          <div class="bob-cue" aria-live="polite"><p data-bob-cue></p></div>
          <div class="bob-legend" data-bob-legend></div>
          <div class="bob-board-note" data-bob-board-note hidden>
            <div class="bob-board-options" role="group" aria-label="比较发片形状">
              <button type="button" data-bob-board="flat">拉成板状</button>
              <button type="button" data-bob-board="curve">沿头型弯曲</button>
            </div>
            <div class="bob-cross">
              <span>从头顶看发片</span>
              <canvas width="216" height="99" data-bob-cross aria-hidden="true"></canvas>
            </div>
            <p data-bob-board-text></p>
            <a href="#lesson/bob1/20">原书第 19 页 · 注 5</a>
          </div>
          <div class="bob-order" data-bob-order hidden>
            <button type="button" data-bob-compare-board>看板状对照</button>
            <div class="bob-order-options" role="group" aria-label="右手剪裁顺序">
              ${['① 中央','② 左侧','③ 回中检查','④ 右侧'].map((label,i)=>
                '<button type="button" data-bob-order-part="'+i+'">'+label+'</button>').join('')}
            </div>
            <p>点击编号，单独重放这一下。</p>
            <a href="#lesson/bob1/20">原书第 19 页 · 注 4</a>
          </div>
          <div class="bob-lift-note" data-bob-lift-note hidden>
            <strong data-bob-lift-title></strong>
            <p data-bob-lift-text></p>
            <a data-bob-lift-source></a>
          </div>
          <div class="bob-compare" data-bob-compare hidden>
            <button type="button" data-bob-wet="yes">湿剪底线</button>
            <button type="button" data-bob-wet="no">干发底线</button>
          </div>
          <div class="bob-markup" data-bob-markup>
            <div class="bob-marker-tabs" role="group" aria-label="点位显示">
              <button type="button" data-bob-mode="step">本步点位</button>
              <button type="button" data-bob-mode="all">16 个骨骼点</button>
              <button type="button" data-bob-mode="off">隐藏</button>
            </div>
            <div class="bob-point-options" data-bob-points aria-label="选择点位"></div>
            <p class="bob-point-note" data-bob-point-note hidden></p>
            <a href="#page/bob1/11" class="bob-anatomy-link" data-bob-anatomy hidden>核对原书点位图 · 第 10 页</a>
          </div>
          <a class="bob-source" data-bob-source>看原书照片</a>
        </div>
      </div>
      <div class="bob-timeline" aria-label="选择动画步骤">
        ${steps.map(({short},i)=>'<button type="button" data-bob-step="'+i+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+short+'</button>').join('')}
      </div>
    </section>`;
  }

  let active=null;
  function mount(root) {
    active?.();
    active=null;
    if(!root) return;
    const get=s=>root.querySelector(s);
    const all=s=>Array.from(root.querySelectorAll(s));
    let canvas=get('[data-bob-model]');
    const overlayCanvas=get('[data-bob-overlay]');
    const overlay=markers.overlay(overlayCanvas);
    const scrub=get('[data-bob-scrub]');
    const zoom=get('[data-bob-zoom]');
    const play=get('[data-bob-play]');
    const direction=get('[data-bob-direction]');
    const action=get('[data-bob-action]');
    const state={step:0,progress:0,wet:null,pointMode:'step',pointId:null,liftGuide:true,boardShape:'flat',
      yaw:steps[0].view[0],pitch:steps[0].view[1],distance:5.15};
    let renderer, running=false, pending=0, previous=0, camera=null, origin=null, dead=false;
    let playUntil=null, lastBeat='', autoView=true;
    try{renderer=makeRenderer(canvas);}catch(error){console.warn('WebGL:',error.message);}
    if(!renderer) {
      const replacement=canvas.cloneNode(false);
      canvas.replaceWith(replacement);
      canvas=replacement;
      renderer=projectWithCanvas(canvas);
    }
    if(!renderer){
      canvas.hidden=true;
      get('[data-bob-fallback]').hidden=false;
      get('[data-bob-orbit]').hidden=true;
      get('[data-bob-markup]').hidden=true;
      canvas.closest('.bob-stage').classList.add('bob-static');
      get('.bob-view').hidden=true;
    }
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function request() {
      if(!pending&&!dead) pending=requestAnimationFrame(frame);
    }

    function readout() {
      scrub.value=String(Math.round(state.progress*100));
      const wet=geometry.moisture(state.progress,state.wet,state.step)>.5;
      for(const b of all('[data-bob-wet]')) b.setAttribute('aria-pressed',String(wet===(b.dataset.bobWet==='yes')));
    }

    function pointControls(focus=false) {
      const options=markers.list(state.step,state.pointMode,state.progress);
      const guide=state.liftGuide&&geometry.beatIndex(state.progress)>0&&geometry.liftGuide(state.step,state.progress);
      overlayCanvas.hidden=!renderer||state.pointMode==='off'&&!guide;
      for(const b of all('[data-bob-mode]')) b.setAttribute('aria-pressed',String(b.dataset.bobMode===state.pointMode));
      const list=get('[data-bob-points]');
      list.classList.toggle('anatomy',state.pointMode==='all');
      list.innerHTML=options.map(p=>
        '<button type="button" data-bob-point="'+p.id+'" aria-pressed="'+(state.pointId===p.id)+'"'+
        ' aria-label="'+(p.number?p.number+' ':'')+p.name+'">'+
        (p.number?'<span>'+p.number+'</span>':'')+(state.pointMode==='all'?'':p.name)+'</button>'
      ).join('');
      const item=options.find(p=>p.id===state.pointId);
      const note=get('[data-bob-point-note]');
      note.textContent=item?item.name+'。'+item.note:state.pointMode==='all'?'点编号看位置。编号沿用原书，位置按头模示意。':'';
      note.hidden=!note.textContent;
      get('[data-bob-anatomy]').hidden=state.pointMode!=='all';
      if(focus&&state.pointId) list.querySelector('[data-bob-point="'+state.pointId+'"]')?.focus({preventScroll:true});
    }

    function liftControls() {
      const item=liftDescription(state.step,state.progress);
      const button=get('[data-bob-lift]');
      button.hidden=!item||state.pointMode==='all';
      button.setAttribute('aria-pressed',String(state.liftGuide&&geometry.beatIndex(state.progress)>0));
      const note=get('[data-bob-lift-note]');
      note.hidden=!item||state.pointMode==='all';
      if(!item) return;
      get('[data-bob-lift-title]').textContent=item.title;
      get('[data-bob-lift-text]').textContent=item.text;
      const source=get('[data-bob-lift-source]');
      source.href='#lesson/bob1/'+item.source[0];
      source.textContent=item.source[1];
    }

    function boardControls() {
      const rear=state.step===2&&state.pointMode!=='all';
      const i=geometry.beatIndex(state.progress);
      get('[data-bob-order]').hidden=!rear;
      const compare=get('[data-bob-board-note]');
      compare.hidden=!rear||i!==1;
      if(compare.hidden) return;
      for(const b of all('[data-bob-board]')) b.setAttribute('aria-pressed',String(b.dataset.bobBoard===state.boardShape));
      drawCrossSection(get('[data-bob-cross]'),state.boardShape);
      get('[data-bob-board-text]').textContent=state.boardShape==='flat' ?
        '两端之间的蓝线是直的。后区发片拉到这个平面里，才好沿同一条黄线剪齐。' :
        '蓝线沿后脑的圆弧弯过去。发片中间和两端落在不同的前后位置。';
    }

    function rearOrderReadout() {
      if(state.step!==2) return;
      const active=geometry.rearAction(state.progress);
      for(const b of all('[data-bob-order-part]')) {
        if(Number(b.dataset.bobOrderPart)===active) b.setAttribute('aria-current','step');
        else b.removeAttribute('aria-current');
      }
    }

    function beatControls() {
      const i=geometry.beatIndex(state.progress);
      const key=state.step+'/'+i;
      if(key===lastBeat) return;
      lastBeat=key;
      const item=steps[state.step];
      for(const b of all('[data-bob-beat]')) {
        const index=Number(b.dataset.bobBeat);
        b.querySelector('span').textContent=item.beats[index][0];
        if(index===i) b.setAttribute('aria-current','step');
        else b.removeAttribute('aria-current');
      }
      get('[data-bob-cue]').textContent=item.beats[i][1];
      const source=get('[data-bob-source]');
      const [page,photos]=item.sources?.[i] ?? [item.page,item.photos];
      source.href='#lesson/bob1/'+page;
      source.textContent='看原书照片 '+photos;
      if(!markers.list(state.step,state.pointMode,state.progress).some(p=>p.id===state.pointId)) state.pointId=null;
      pointControls();
      liftControls();
      boardControls();
      if(item.views&&autoView) easeView(viewForBeat(state.step,i));
    }

    function controls() {
      const item=steps[state.step];
      get('[data-bob-count]').textContent='第 '+(state.step+1)+' 步 / '+steps.length;
      get('[data-bob-title]').textContent=item.title;
      get('[data-bob-text]').textContent=item.text;
      get('[data-bob-legend]').innerHTML=item.marks ?
        '<span class="bob-green">'+item.marks[0]+'</span><span class="bob-gold">'+item.marks[1]+'</span>' :
        '<span class="bob-gold">底线参考</span>';
      get('[data-bob-compare]').hidden=!item.compare;
      for(const b of all('[data-bob-step]')) {
        if(Number(b.dataset.bobStep)===state.step) b.setAttribute('aria-current','step');
        else b.removeAttribute('aria-current');
      }
      lastBeat='';
      beatControls();
      readout();
    }

    function viewForBeat(step,index) {
      const item=steps[step];
      return item.views?.[index] ?? item.view;
    }

    function easeView(target) {
      if(!renderer) return;
      const yaw=state.yaw+Math.atan2(Math.sin(target[0]-state.yaw),Math.cos(target[0]-state.yaw));
      if(reduced){state.yaw=yaw;state.pitch=target[1];camera=null;}
      else camera={from:[state.yaw,state.pitch],to:[yaw,target[1]],start:performance.now()};
      request();
    }

    function setPlaying(status) {
      if(status&&state.boardShape!=='flat'){
        state.boardShape='flat';
        boardControls();
      }
      if(status&&state.pointMode==='all') {
        state.pointMode='step';
        state.pointId=null;
        pointControls();
        liftControls();
        boardControls();
      }
      running=status;
      if(!status) playUntil=null;
      previous=0;
      play.textContent=running?'暂停':'播放动画';
      play.setAttribute('aria-pressed',String(running));
      if(running) request();
    }

    function jump(index,progress) {
      state.step=index;
      state.progress=progress;
      state.wet=null;
      state.boardShape='flat';
      if(state.pointMode==='all') state.pointMode='step';
      state.pointId=null;
      autoView=true;
      controls();
      if(!steps[index].views) easeView(steps[index].view);
      request();
    }

    function frame(now) {
      pending=0;
      if(camera){
        const t=geometry.clamp((now-camera.start)/530);
        [state.yaw,state.pitch]=geometry.mix(camera.from,camera.to,geometry.ease(t));
        if(t===1) camera=null;
      }
      if(running) {
        const span=previous ? Math.min(now-previous,70) : 0;
        previous=now;
        const next=Math.min(playUntil??1,state.progress+span/(1000*steps[state.step].seconds));
        state.progress=next;
        if(playUntil!==null&&next>=playUntil) setPlaying(false);
        else if(state.progress===1){
          if(state.step===steps.length-1) setPlaying(false);
          else jump(state.step+1,0);
        }
        beatControls();
        readout();
      }
      if(renderer) {
        renderer.draw(state);
        overlay.draw(state);
        const description=stageLabel(state.step,state.progress,state.wet);
        if(description!==action.textContent) action.textContent=description;
        action.hidden=!description;
        const angle=Math.atan2(Math.sin(state.yaw),Math.cos(state.yaw));
        const abs=Math.abs(angle);
        direction.textContent=abs<.38?'正面':abs>Math.PI-.30?'后面':
          abs<1.21?'前侧':abs<1.91?'侧面':'后侧';
      }
      rearOrderReadout();
      if(camera||running) request();
    }

    const resize=renderer ? new ResizeObserver(request) : null;
    resize?.observe(canvas);
    root.addEventListener('click',event=>{
      const b=event.target.closest('button');
      if(!b) return;
      const d=b.dataset;
      if(d.bobStep!==undefined){
        setPlaying(false);
        jump(Number(d.bobStep),0);
      } else if(d.bobCompareBoard!==undefined || d.bobBoard) {
        setPlaying(false);
        state.progress=.633;
        state.boardShape=d.bobBoard??'flat';
        autoView=false;
        beatControls();
        boardControls();
        readout();
        easeView([Math.PI-.22,1.06]);
        request();
      } else if(d.bobOrderPart!==undefined) {
        const [from,to]=geometry.rearActions[Number(d.bobOrderPart)];
        jump(2,from);
        easeView([Math.PI-.13,.14]);
        playUntil=to-.001;
        setPlaying(true);
      } else if(d.bobBeat!==undefined) {
        const index=Number(d.bobBeat);
        state.wet=null;
        state.progress=geometry.beats[index];
        playUntil=index===2 ? 1 : geometry.beats[index+1]-.002;
        setPlaying(true);
        beatControls();
        readout();
      } else if(d.bobPlay!==undefined) {
        if(running){setPlaying(false);return;}
        if(state.progress>=1) {
          jump(state.step===steps.length-1?0:state.step+1,0);
        }
        state.wet=null;
        setPlaying(true);
      } else if(d.bobRepeat!==undefined) {
        jump(state.step,0);
        playUntil=1;
        setPlaying(true);
      } else if(d.bobView) {
        autoView=false;
        easeView({rear:[Math.PI,.12],side:[Math.PI/2,.05],front:[0,.05]}[d.bobView]);
      } else if(d.bobLift!==undefined) {
        state.liftGuide=!(state.liftGuide&&geometry.beatIndex(state.progress)>0);
        if(state.liftGuide) {
          setPlaying(false);
          autoView=false;
          if(geometry.beatIndex(state.progress)===0) state.progress=.53;
          easeView(liftDescription(state.step,state.progress).view);
          beatControls();
          readout();
        }
        pointControls();
        liftControls();
        boardControls();
        request();
      } else if(d.bobWet) {
        setPlaying(false);
        state.wet=d.bobWet==='yes';
        state.progress=1;
        autoView=true;
        beatControls();
        easeView(viewForBeat(state.step,2));
        readout();
        request();
      } else if(d.bobMode) {
        if(d.bobMode==='all') setPlaying(false);
        state.pointMode=d.bobMode;
        state.pointId=null;
        pointControls();
        liftControls();
        if(d.bobMode==='all') easeView([Math.PI-.70,.20]);
        request();
      } else if(d.bobPoint) {
        setPlaying(false);
        autoView=false;
        state.pointId=d.bobPoint;
        pointControls(true);
        const view=markers.viewFor(state.pointId,state);
        if(view) easeView(view);
        request();
      }
    });
    scrub.addEventListener('input',()=>{
      setPlaying(false);
      state.progress=Number(scrub.value)/100;
      state.wet=null;
      beatControls();
      readout();
      request();
    });
    zoom.addEventListener('input',()=>{
      state.distance=7.3-Number(zoom.value)*.049;
      request();
    });
    canvas.addEventListener('pointerdown',event=>{
      if(event.button!==0) return;
      autoView=false;
      camera=null;
      origin=[event.clientX,event.clientY,state.yaw,state.pitch];
      canvas.setPointerCapture(event.pointerId);
    });
    canvas.addEventListener('pointermove',event=>{
      if(!origin) return;
      state.yaw=origin[2]-(event.clientX-origin[0])*.012;
      state.pitch=geometry.clamp(origin[3]+(event.clientY-origin[1])*.009,-.72,1.1);
      request();
    });
    canvas.addEventListener('lostpointercapture',()=>{origin=null;});
    canvas.addEventListener('dblclick',()=>{
      autoView=true;
      easeView(viewForBeat(state.step,geometry.beatIndex(state.progress)));
    });
    canvas.addEventListener('keydown',event=>{
      const delta={ArrowLeft:[.18,0],ArrowRight:[-.18,0],ArrowUp:[0,.12],ArrowDown:[0,-.12]}[event.key];
      if(!delta) return;
      event.preventDefault();
      event.stopPropagation();
      autoView=false;
      camera=null;
      state.yaw+=delta[0];
      state.pitch=geometry.clamp(state.pitch+delta[1],-.72,1.1);
      request();
    });
    active=()=>{
      dead=true;
      if(pending) cancelAnimationFrame(pending);
      resize?.disconnect();
      renderer?.dispose();
    };
    controls();
    request();
  }

  return {markup,mount};
})();
