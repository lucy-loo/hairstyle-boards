'use strict';

// The numbering follows the anatomy diagram on printed page 10 of BOB1.
window.BobMarkers = (() => {
  const g=window.BobGeometry;
  const P=Math.PI;
  const landmarks=[
    [1,'前中点',0,2.22,'额头发际线的正中央。'],
    [2,'前区转角',.61,2.16,'从外眼角向上找到额头发际线的转角。',true],
    [3,'刘海点',0,2.36,'前额骨最凸的位置。'],
    [4,'顶点',0,2.529,'头顶骨的最高点。'],
    [5,'太阳穴',.92,1.79,'鼻翼到眉尾的连线，延长后遇到发际线的位置。',true],
    [6,'鬓角',1.27,1.42,'耳朵前方的发际。',true],
    [7,'耳上点',1.56,1.67,'耳朵最高的位置。',true],
    [8,'头侧凸点',1.55,2.11,'耳到耳分区线在头侧经过的骨骼凸点。',true],
    [9,'耳到耳线顶点',P,2.504,'连接左右耳上点的线上，头顶最高的位置。'],
    [10,'黄金点',P,2.369,'从下巴尖经耳上点引出的线，与头部正中线相交的位置。'],
    [11,'双分区点',P,2.083,'前区转角与头侧凸点连线的延长线，与头部正中线的交点。'],
    [12,'后点',P,1.773,'后区正中线上，头骨最凸的位置。'],
    [13,'后枕凹处上方的骨点',P,1.673,'后头骨下缘的骨点。剪后区第二排时，从这里取分片线。'],
    [14,'后枕凹处',P,1.543,'后头骨下方的凹陷。剪后区第一排时，从这里取分片线。'],
    [15,'后中点',P,1.399,'后颈发际线正中央。'],
    [16,'后颈发际两侧',P-.93,1.353,'颈后发际线两端的外角。',true]
  ].map(([id,name,angle,y,note,mirror])=>({id:String(id),number:id,name,angle,y,note,mirror:!!mirror}));
  const extras=[
    ['cut','中央引导','先在这里定长度，两边沿这条线剪。'],
    ['left','左侧对齐处','沿中央那一刀的剪切线向左剪齐。'],
    ['right','右侧对齐处','回到中央核对长度，再沿同一条线剪右侧。'],
    ['earBack','耳后分界','原书这一刀从耳后取分区。分界线经过 10 号黄金点。'],
    ['backGuide','已剪好的后区底线','先把耳后的发片朝后梳，以这段已经剪好的长度为准。'],
    ['backSide','后侧引导','先把耳后和后区剪齐，再用它来接向侧区。'],
    ['sideDatum','耳上凸点','从这个骨骼凸点向下找到侧区提拉的 0° 平面，见原书第 29 页注 14。'],
    ['frontHem','靠脸侧发尾','切换湿剪和干发时，看发尾高度的变化。'],
    ['leftHem','左侧检查点','让头发自然垂落，对照右侧底线的高度。'],
    ['rightHem','右侧检查点','让头发自然垂落，对照左侧底线的高度。'],
  ].map(([id,name,note])=>({id,name,note}));
  const byId=new Map([...landmarks,...extras].map(p=>[p.id,p]));
  const byBeat=[
    [['14','15','16'],['14','16'],['14','16']],
    [['14'],['14'],['cut']],
    [['14','cut'],['cut','left','right'],['cut','left','right']],
    [['12','13','14'],['13','14'],['13','cut']],
    [['10','earBack'],['earBack','backGuide'],['backSide','sideDatum']],
    [['5','8','backSide'],['backSide','sideDatum'],['frontHem','sideDatum']],
    [['leftHem','rightHem'],['leftHem','rightHem'],['frontHem']],
  ];

  function list(step,mode,t) {
    if(mode==='off') return [];
    if(mode==='all') return landmarks;
    return byBeat[step][g.beatIndex(t)].map(id=>byId.get(id));
  }

  function positions(mark,state) {
    if(!mark.number) {
      const {p,angle}=g.guidePoint(mark.id,state.step,state.progress,state.wet,state.boardShape);
      return [{p,angle,normal:[Math.sin(angle),0,Math.cos(angle)]}];
    }
    const angles=mark.mirror?[mark.angle,-mark.angle]:[mark.angle];
    return angles.map(a=>{
      let p=g.scalpPoint(a,mark.y);
      if(mark.id==='7') p=[.65*Math.sign(a),1.673,.038];
      else if(state.pointMode==='step') {
        const hair=g.shell(a,mark.y,state.step>=4);
        if(mark.id==='5'||mark.id==='8'||mark.y>1.55 || Math.cos(a)<-.64) {
          const radius=Math.hypot(p[0],p[2]-.024);
          const hairRadius=Math.hypot(hair[0],hair[2]-.024);
          if(hairRadius>radius) p=[hair[0]*1.033,hair[1],hair[2]*1.033];
        }
      }
      const y=(mark.y-1.655)/.875;
      const radius=Math.sqrt(Math.max(0,1-y*y));
      return {p,angle:a,normal:[radius*Math.sin(a),y,radius*Math.cos(a)]};
    });
  }

  function viewFor(id,state) {
    const mark=byId.get(id);
    if(!mark) return null;
    const points=positions(mark,state);
    let best=points[0];
    for(const point of points) {
      if(Math.cos(point.angle-state.yaw)>Math.cos(best.angle-state.yaw)) best=point;
    }
    if(mark.number===4||mark.number===9) return [state.yaw,.76];
    const offset=mark.mirror?-.26:mark.number&&best.angle===P?-.33:.19;
    return [best.angle+offset,.18];
  }

  function project(pos,w,h,state) {
    const sy=Math.sin(state.yaw),cy=Math.cos(state.yaw),sp=Math.sin(state.pitch),cp=Math.cos(state.pitch);
    const tilt=g.tilt(state.step,state.progress,state.pointMode);
    const c=Math.cos(tilt),s=Math.sin(tilt);
    const [nx,ny,nz]=pos.normal;
    const facing=sy*cp*nx+sp*(c*ny-s*nz)+cy*cp*(s*ny+c*nz);
    if(facing<-.045) return null;
    const projected=ontoScreen(pos.p,w,h,state,{sy,cy,sp,cp,c,s});
    if(projected.x<12||projected.x>w-12||projected.y<13||projected.y>h-13) return null;
    return {...projected,facing};
  }

  function ontoScreen(p,w,h,state,angles) {
    const {sy,cy,sp,cp,c,s}=angles;
    const [x,y,z]=p;
    const rotatedY=c*(y-.82)-s*z-.52;
    const rotatedZ=s*(y-.82)+c*z;
    const cameraZ=sy*x+cy*rotatedZ;
    const depth=sp*rotatedY+cp*cameraZ;
    const scale=1.315*h/(state.distance-depth);
    const sx=w/2+(cy*x-sy*rotatedZ)*scale;
    const screenY=h/2-(cp*rotatedY-sp*cameraZ)*scale;
    return {x:sx,y:screenY};
  }

  function box(ctx,x,y,w,h,r) {
    ctx.beginPath();
    ctx.roundRect(x,y,w,h,r);
  }

  function arrange(labels,h) {
    labels.sort((a,b)=>a.y-b.y);
    let y=42;
    for(const p of labels){p.labelY=Math.max(y,p.y);y=p.labelY+26;}
    y=h-37;
    for(const p of labels.toReversed()){p.labelY=Math.min(y,p.labelY);y=p.labelY-26;}
  }

  function drawLift(ctx,w,h,state) {
    if(!state.liftGuide || state.pointMode==='all' || g.beatIndex(state.progress)===0) return;
    const guide=g.liftGuide(state.step,state.progress);
    if(!guide) return;
    const tilt=g.tilt(state.step,state.progress,state.pointMode);
    const angles={sy:Math.sin(state.yaw),cy:Math.cos(state.yaw),sp:Math.sin(state.pitch),
      cp:Math.cos(state.pitch),c:Math.cos(tilt),s:Math.sin(tilt)};
    const screen=p=>ontoScreen(p,w,h,state,angles);
    function stroke(points,isClosed=false){
      ctx.beginPath();
      const start=points[0];
      ctx.moveTo(start.x,start.y);
      for(const p of points.slice(1)) ctx.lineTo(p.x,p.y);
      if(isClosed) ctx.closePath();
      ctx.stroke();
    }
    ctx.save();
    if(guide.plane) {
      const corners=guide.plane.map(screen);
      ctx.lineWidth=1.35;
      ctx.strokeStyle='#9bdce1';
      ctx.setLineDash([4,4]);
      stroke(corners,true);
      ctx.fillStyle='#79cbd32c';
      ctx.fill();
      ctx.strokeStyle='#9bdce17a';
      const [a,b,c,d]=guide.plane;
      for(const v of [.34,.67]) {
        stroke([screen(g.mix(a,b,v)),screen(g.mix(d,c,v))]);
      }
    }
    const [start,end]=guide.line.map(screen);
    ctx.setLineDash([]);
    ctx.strokeStyle='#bbf1f2';
    ctx.lineWidth=2.2;
    stroke([start,end]);
    const direction=Math.atan2(end.y-start.y,end.x-start.x);
    const wing=angle=>({x:end.x-9*Math.cos(direction+angle),y:end.y-9*Math.sin(direction+angle)});
    stroke([wing(-.54),end,wing(.54)]);
    ctx.font='650 '+(w<430?11.5:13)+'px system-ui,"PingFang SC",sans-serif';
    ctx.textBaseline='middle';
    const width=ctx.measureText(guide.label).width+16;
    const x=g.clamp(end.x-width/2,8,w-width-8);
    const y=g.clamp(end.y+8,34,h-53);
    box(ctx,x,y,width,22,6);
    ctx.fillStyle='#16313bf5';ctx.fill();
    ctx.lineWidth=1;
    ctx.strokeStyle='#8bd1da';ctx.stroke();
    ctx.fillStyle='#d7f7f9';ctx.fillText(guide.label,x+8,y+11);
    ctx.restore();
  }

  function overlay(canvas) {
    const ctx=canvas.getContext('2d');
    function draw(state) {
      if(!ctx) return;
      const w=canvas.clientWidth, h=canvas.clientHeight;
      if(w<=0||h<=0) return;
      const ratio=Math.min(window.devicePixelRatio||1,2);
      if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
        canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
      }
      ctx.setTransform(ratio,0,0,ratio,0,0);
      ctx.clearRect(0,0,w,h);
      drawLift(ctx,w,h,state);
      const visible=[];
      for(const mark of list(state.step,state.pointMode,state.progress)) {
        for(const p of positions(mark,state)){
          const hit=project(p,w,h,state);
          if(hit) visible.push({...hit,mark});
        }
      }
      const named=visible.filter(p=>state.pointMode==='step'||state.pointId===p.mark.id);
      const left=[],right=[];
      for(const p of named) {
        p.left=p.x<w*.46 || (p.x<w*.55 && Number(p.mark.number)%2===1);
        (p.left?left:right).push(p);
      }
      arrange(left,h);arrange(right,h);
      const font=w<450?11.8:13.2;
      ctx.font='600 '+font+'px system-ui,"PingFang SC",sans-serif';
      ctx.textBaseline='middle';
      ctx.lineWidth=1;
      for(const item of named) {
        const {x,y,labelY,mark}=item;
        let full=mark.number ? mark.number+' '+mark.name : mark.name;
        if(w<420&&mark.id==='13') full='13 后枕凹处上方';
        const tw=ctx.measureText(full).width+13;
        const side=item.left?-1:1;
        const edge=item.left?8:w-8-tw;
        const junction=item.left?edge+tw:edge;
        const elbow=item.left?Math.min(x-6,junction+12):Math.max(x+6,junction-12);
        ctx.strokeStyle=mark.number?'#b2edc8':'#ffe4a0';
        ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+side*6,y);ctx.lineTo(elbow,labelY);ctx.lineTo(junction,labelY);ctx.stroke();
        box(ctx,edge,labelY-10.5,tw,21,5);
        ctx.fillStyle='#122820f3';ctx.fill();
        ctx.strokeStyle=mark.number?'#77b997':'#b48b45';ctx.stroke();
        ctx.fillStyle='#f4f7ec';ctx.fillText(full,edge+6,labelY+.4);
      }
      for(const {x,y,mark} of visible) {
        const selected=mark.id===state.pointId;
        ctx.beginPath();ctx.arc(x,y,selected?5:3.8,0,P*2);
        ctx.fillStyle=mark.number?'#bcf0c9':'#ffcf66';ctx.fill();
        ctx.strokeStyle='#172c20';ctx.lineWidth=1.2;ctx.stroke();
        if(state.pointMode==='all'&&!selected) {
          ctx.font='700 10px system-ui,sans-serif';
          ctx.textAlign='center';
          ctx.lineWidth=2.7;ctx.strokeStyle='#1c392d';ctx.strokeText(mark.number,x+7,y-8);
          ctx.fillStyle='#effcf0';ctx.fillText(mark.number,x+7,y-8);
          ctx.textAlign='start';
        }
      }
    }
    return {draw};
  }
  return {list,viewFor,overlay};
})();
