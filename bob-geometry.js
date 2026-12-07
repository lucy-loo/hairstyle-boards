'use strict';

// The mannequin and the tutorial marks share the same world coordinates.
window.BobGeometry = (() => {
  const TAU = Math.PI * 2;
  const hair = [0.25, 0.17, 0.13];
  const skin = [0.84, 0.72, 0.62];
  const olive = [0.29, 0.57, 0.45];
  const markedHair = [.63, .34, .20];
  const light = [0.76, 0.94, 0.52];
  const gold = [1, 0.75, 0.34];
  const combColor = [.58,.85,.40];
  const lineY = 0.91;
  const beats = [0,.31,.65,1];
  const chapters = { ear:4, side:5, check:6 };
  const rearActions = [[.08,.30],[.66,.776],[.776,.876],[.876,.995]];
  const earBack = 2.69;
  const earFront = 1.82;
  const faceEdge = 1.01;
  const add = (a,b) => a.map((x,i) => x+b[i]);
  const sub = (a,b) => a.map((x,i) => x-b[i]);
  const scale = (a,n) => a.map(x => x*n);
  const dot = (a,b) => a.reduce((n,x,i) => n+x*b[i],0);
  const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const unit = a => scale(a,1/(Math.hypot(...a) || 1));
  const lerp = (a,b,t) => a+(b-a)*t;
  const mix = (a,b,t) => a.map((x,i) => lerp(x,b[i],t));
  const clamp = (x,a=0,b=1) => Math.max(a,Math.min(b,x));
  const ease = t => clamp(t)**2*(3-2*clamp(t));
  const phase = (t,start,end) => clamp((t-start)/(end-start));
  const beatIndex = t => t<beats[1] ? 0 : t<beats[2] ? 1 : 2;

  class Mesh {
    constructor(detail=1) { this.data = []; this.detail=detail; }
    surface(cols, rows, at, color, outward) {
      cols=Math.max(8,Math.round(cols*this.detail));
      rows=Math.max(6,Math.round(rows*this.detail));
      const grid = [];
      for(let j=0;j<=rows;j++) {
        for(let i=0;i<=cols;i++) {
          const u=i/cols, v=j/rows;
          const p=at(u,v);
          const dx=sub(at(u+0.001,v),at(u-0.001,v));
          const dy=sub(at(u,v+0.001),at(u,v-0.001));
          let n=unit(cross(dx,dy));
          if(dot(n,outward(p,u,v))<0) n=scale(n,-1);
          grid.push([...p,...n,...(typeof color==='function' ? color(u,v) : color)]);
        }
      }
      const stride=cols+1;
      for(let j=0;j<rows;j++) {
        for(let i=0;i<cols;i++) {
          const a=j*stride+i, b=a+stride;
          this.data.push(...grid[a],...grid[b],...grid[a+1],...grid[a+1],...grid[b],...grid[b+1]);
        }
      }
    }
    ellipsoid(c,r,color,cols=28,rows=20,transform=null) {
      this.surface(cols,rows,(u,v) => {
        const a=u*TAU, angle=v*Math.PI;
        const y=Math.cos(angle);
        const p=[r[0]*Math.sin(angle)*Math.sin(a),r[1]*y,r[2]*Math.sin(angle)*Math.cos(a)];
        return add(c,transform ? transform(p,y,a) : p);
      }, color, p => sub(p,c));
    }
    tube(points,radius,color,sides=6) {
      const rings=points.map((p,i) => {
        const tangent=unit(sub(points[Math.min(i+1,points.length-1)],points[Math.max(i-1,0)]));
        const axis=unit(cross(tangent,Math.abs(tangent[1])>.95 ? [0,0,1] : [0,1,0]));
        const other=unit(cross(tangent,axis));
        return Array.from({length:sides},(_,j) => {
          const a=j/sides*TAU;
          const n=add(scale(axis,Math.cos(a)),scale(other,Math.sin(a)));
          return [...add(p,scale(n,radius)),...n,...color];
        });
      });
      for(let i=0;i<rings.length-1;i++) {
        for(let j=0;j<sides;j++) {
          const k=(j+1)%sides, a=rings[i], b=rings[i+1];
          this.data.push(...a[j],...b[j],...a[k],...a[k],...b[j],...b[k]);
        }
      }
    }
  }

  function samples(count,fn) {
    return Array.from({length:count},(_,i) => fn(i/(count-1)));
  }

  function standMesh(detail) {
    const m = new Mesh(detail);
    // Keep only a short, tapered neck under the head. A display bust and
    // broad pedestal distract from the haircut and make the head look toy-like.
    m.ellipsoid([0,.79,.015],[.245,.38,.232],skin,32,24);
    return m;
  }

  function scalpMesh(detail) {
    const m = new Mesh(detail);
    m.surface(48,32,(u,v)=>scalpPoint(u*TAU,1.655+.875*Math.cos(v*Math.PI),0),skin,p=>sub(p,[0,1.655,.024]));
    m.ellipsoid([0,1.08,.275],[.331,.285,.296],skin,36,24);
    m.ellipsoid([0,1.482,.627],[.091,.194,.117],skin);
    m.ellipsoid([0,1.372,.689],[.108,.053,.052],skin);
    for(const x of [-1,1]) {
      m.ellipsoid([x*.654,1.49,.025],[.092,.142,.107],skin,24,18);
      m.ellipsoid([x*.237,1.620,.554],[.125,.039,.021],[.65,.50,.42],20,12);
      m.tube(samples(11,t => [x*(.136+.20*t),1.609+.022*Math.sin(Math.PI*t),.572-.028*t]),.008,[.32,.25,.21],5);
    }
    m.tube(samples(15,t => [lerp(-.145,.145,t),1.207-.012*Math.sin(Math.PI*t),.555+.052*Math.sin(Math.PI*t)]),.009,[.59,.41,.35],5);
    return m;
  }

  function scalpPoint(a,y,d=.015) {
    const axis=clamp((y-1.655)/.875,-1,1);
    const r=Math.sqrt(1-axis*axis);
    const lower=clamp(-axis);
    return [
      (.647*r*(1-.25*lower)+d)*Math.sin(a),
      y+d*axis,
      .024+(.608*r+d)*Math.cos(a)+.11*Math.max(0,Math.cos(a))*lower+.017*Math.exp(-((axis+.30)**2)/.06),
    ];
  }

  function bandHeight(angle) {
    const fromBack=Math.abs(Math.atan2(Math.sin(angle-Math.PI),Math.cos(angle-Math.PI)));
    return 1.31+.233*clamp(1-fromBack/1.55);
  }

  function isFringe(a) {
    return ease((Math.cos(a)-.56)/.21);
  }

  function lowerEdge(a,wet) {
    const front = Math.max(0,Math.cos(a));
    const hem = lineY - .17*front*wet;
    return lerp(hem,1.824+.045*Math.cos(a*2),isFringe(a));
  }

  function shell(a,y,finished) {
    const top = 2.60;
    const q = clamp((top-y)/1.64,0,1.12);
    const slope = Math.sqrt(Math.max(.002,1-((y-1.68)/.923)**2));
    const full = Math.min(1,slope+.30*q*q);
    const build = 1-.12*ease((q-.87)/.28);
    const rim = full * build * ease((top-y)/.031);
    const fringe = isFringe(a);
    const front = Math.max(0,Math.cos(a));
    let rx=.75, rz=.684+.07*front*fringe;
    if(finished) { rx+=.012*Math.sin(3*a); rz+=.017; }
    return [rx*rim*Math.sin(a),y,.016+rz*rim*Math.cos(a)];
  }

  function crown(m,step,t,wet) {
    const gathered = 0;
    const parted = step===3 ? .13*ease(phase(t,.31,.56)) : 0;
    m.surface(88,Math.max(18,34-Math.round(14*gathered)),(u,v) => {
      const a=(u-.5)*TAU;
      const end=lerp(lowerEdge(a,wet),lerp(bandHeight(a)+parted,lowerEdge(a,wet),isFringe(a)),gathered);
      const y=lerp(2.597,end,ease(clamp(v)));
      return shell(a,y,step>=4);
    },(u,v) => {
      const rib=.09*Math.sin(u*TAU*67)+.055*Math.sin(u*TAU*39);
      const shine=.18*Math.exp(-((v-.58)**2)/.036);
      const quietBase=mix(hair,[.72,.60,.49],.58);
      return scale(quietBase,1+rib*.42+shine*.32);
    },p => [p[0],.50*(p[1]-1.5),p[2]]);
    // Fine curved highlights follow the hair from the crown to the ends.
    // They give the otherwise smooth shell a visible strand direction.
    for(let i=0;i<19;i++) {
      const u=(i+.5)/19;
      const a=(u-.5)*TAU;
      const end=lerp(lowerEdge(a,wet),lerp(bandHeight(a)+parted,lowerEdge(a,wet),isFringe(a)),gathered);
      const strand=samples(18,v=>{
        const vv=.15+.83*v;
        const y=lerp(2.597,end,ease(vv));
        const p=shell(a+.018*Math.sin(v*2+i*.7),y,step>=4);
        return [p[0]*1.007,p[1],p[2]*1.007];
      });
      const tone=i%4===0?[.50,.39,.30]:[.48,.38,.30];
      m.tube(strand,i%4===0?.0018:.0012,tone,4);
    }
  }

  // The back panel is laid out from the model's left to right as seen from behind.
  const width = 1.31;
  function panelSpread(step,t,shape) {
    if(step===2) return shape==='curve'&&t>=.31&&t<.65 ? 0 : ease(phase(t,.31,.63));
    if(step===3) return Math.max(1-ease(phase(t,0,.22)),ease(phase(t,.65,.76)));
    return 0;
  }
  function panelPoint(offset,v,base,flat,rootOffset=0) {
    const a=Math.PI+offset;
    const root=shell(a,bandHeight(a)+rootOffset,false);
    const natural=[root[0]*1.008,base,root[2]-.032*Math.cos(offset)];
    const planar=[-.77*Math.sin(offset),base,-.83];
    const end=mix(natural,planar,flat);
    const lo=lerp(root[1],base,v);
    return [lerp(root[0],end[0],v),lo,lerp(root[2]-.009,end[2],v)-.018*Math.sin(v*Math.PI)];
  }

  function rawLength(offset) {
    return .64+.044*Math.cos(offset*8)+.014*Math.cos(offset*19);
  }

  function scissor(m,x,y,z,sign,t=.36,sideways=false) {
    const pivot=[x,y,z];
    const gap=.013+.033*Math.abs(Math.sin(t*32));
    const at=(u,v)=>sideways?[x,y+v,z+u]:[x+u,y+v,z];
    const ends=[at(sign*.13,gap),at(sign*.143,-gap)];
    m.tube([pivot,ends[0]],.010,[.83,.88,.84],6);
    m.tube([pivot,ends[1]],.010,[.69,.78,.71],6);
    for(const down of [-1,1]) {
      const c=at(-sign*.077,down*(gap*.55+.01));
      m.tube([pivot,c],.009,[.84,.90,.84],6);
      m.tube(samples(17,u=>add(c,sideways?
        [0,.023*Math.sin(u*TAU),.034*Math.cos(u*TAU)]:
        [.034*Math.cos(u*TAU),.023*Math.sin(u*TAU),0])),.007,[.88,.96,.85],5);
    }
  }

  function comb(m,p,vertical) {
    const [x,y,z]=p;
    const axis=vertical ? [0,1,0] : [1,0,0];
    const tooth=vertical ? [.048,0,0] : [0,-.046,0];
    const handle=u=>add([x,y,z],scale(axis,.43*(u-.5)));
    m.tube([handle(0),handle(1)],.013,combColor,6);
    for(let i=1;i<16;i++) {
      const root=handle(i/16);
      m.tube([root,add(root,tooth)],.004,combColor,4);
    }
  }

  function preparation(m,t) {
    const draw=ease(phase(t,.31,.63));
    if(draw<=0) return;
    const color=mix(olive,light,draw*.65);
    m.tube(samples(45,u => {
      const a=Math.PI+lerp(-width,width,u)*draw;
      const p=shell(a,bandHeight(a),false);
      p[2]-=.022;
      return p;
    }),.013,color);
    m.tube(samples(27,u => {
      const p=shell(Math.PI,lerp(2.58,bandHeight(Math.PI),u*draw),false);
      p[2]-=.021;
      return p;
    }),.010,gold);
    m.tube(samples(22,u => {
      const p=shell(0,lerp(2.58,2.18,u*draw),false);
      p[2]+=.021;
      return p;
    }),.010,gold);
  }

  function rearAction(t) {
    if(t<.31) return 0;
    if(t<.65) return -1;
    if(t<rearActions[2][0]) return 1;
    return t<rearActions[3][0] ? 2 : 3;
  }

  function rearProfile(shape) {
    return samples(37,u=>{
      const p=panelPoint(lerp(-width,width,u),1,lineY+.155,shape==='curve'?0:1);
      return [-p[0],-p[2]];
    });
  }

  function backPanel(m,step,t,shape) {
    const spread = panelSpread(step,t,shape);
    const middle = .31;
    const centerSweep=phase(t,...rearActions[0]);
    const leftSweep=phase(t,...rearActions[1]);
    const rightSweep=phase(t,...rearActions[3]);
    const release=step===0 ? ease(phase(t,.65,.97)) : 1;
    if(step===0&&release===0) return;
    function selection(offset) {
      if(step===0) return .65*release;
      if(step===1) return 1-ease((Math.abs(offset)-middle+.024)/.055);
      return 1;
    }
    function cut(offset) {
      if(step<=1) return 0;
      if(step===2) {
        const centerMask=1-ease((Math.abs(offset)-middle+.026)/.052);
        const center=centerMask*ease((offset-lerp(middle,-middle,centerSweep)+.035)/.055)*Number(centerSweep>0);
        const left=offset<-middle+.029 ?
          ease((lerp(middle,width,leftSweep)+offset+.039)/.063)*Number(leftSweep>0) : 0;
        const right=offset>middle-.029 ?
          ease((offset-lerp(width,middle,rightSweep)+.039)/.063)*Number(rightSweep>0) : 0;
        return Math.max(center,left,right);
      }
      return 1;
    }
    const visible=step===3 ? .50 : 1;
    const laid=step===1 ? ease(phase(t,.63,.82))*.16 : spread;
    m.surface(82,13,(u,v) => {
      const a=lerp(-width,width,u);
      const length=lerp(rawLength(a),lineY,cut(a));
      const y=lerp(bandHeight(Math.PI+a)-.02,length,release);
      return panelPoint(a,v,y,laid*(step===1?selection(a):1));
    },(u,v) => {
      const a=lerp(-width,width,u);
      const selected=selection(a);
      const strands=.135*Math.sin(u*TAU*57)+.055*Math.cos(u*TAU*25);
      const visibility=step===1&&t<.31 ? .39 : visible;
      return scale(mix(hair,markedHair,selected*visibility*.72),1+strands+.10*v);
    },() => [0,0,-1]);
    for(let i=0;i<43;i++) {
      const a=lerp(-width,width,(i+.5)/43);
      if(step===1&&Math.abs(a)>middle) continue;
      const length=lerp(rawLength(a),lineY,cut(a));
      const strand=samples(14,v=>{
        const vv=.08+.89*v;
        const y=lerp(bandHeight(Math.PI+a)-.02,length,release);
        const p=panelPoint(a+.008*Math.sin(v*2+i),vv,y,laid*(step===1?selection(a):1));
        return [p[0]-.006,p[1],p[2]-.009];
      });
      m.tube(strand,i%5===0?.0028:.0018,i%5===0?[.48,.32,.25]:[.145,.091,.07],4);
    }
    if(step===1&&t>=.31&&t<.65) {
      const move=ease(phase(t,.31,.64));
      const to=panelPoint(0,lerp(.04,.98,move),rawLength(0),0);
      const path=samples(24,u=>{
        const p=panelPoint(0,lerp(.055,.98,u*move),rawLength(0),0);
        return [p[0]-.018,p[1],p[2]-.034];
      });
      if(move>.03) m.tube(path,.010,light);
      if(move>.19) {
        const [x,y,z]=path.at(-1);
        m.tube([[x-.043,y+.053,z],[x,y,z],[x+.043,y+.053,z]],.010,light);
      }
      comb(m,[to[0],to[1],to[2]-.054],move<.36);
    }
    if(step===1&&t>=.65 || step===2) {
      const extent=step===2 ? ease(phase(t,.31,.63)) : 0;
      const span=lerp(middle,width,extent);
      const guideFlat=step===2&&t>=.31&&t<.65 ? extent : laid;
      const guidePoints=samples(35,u => {
        const p=panelPoint(lerp(-span,span,u),1,lineY,guideFlat);
        p[2]-=.037;
        return p;
      });
      m.tube(guidePoints,.014,gold);
      if(step===1) {
        const hands=ease(phase(t,.65,.82));
        for(const dy of [.06,.102]){
          const z=-.75-.071*hands;
          m.tube([[-.32,lineY+dy,z],[.245,lineY+dy,z]],.030,skin,9);
        }
        return;
      }
      if(t>=.31&&t<.65){
        const slice=samples(35,u=>{
          const p=panelPoint(lerp(-width,width,u),1,lineY+.155,spread);
          return [p[0],p[1],p[2]-.015];
        });
        m.tube(slice,.013,[.64,.91,.94]);
        return;
      }
      const action=rearAction(t);
      if(action===2) {
        const progress=phase(t,...rearActions[2]);
        const path=u=>{
          const p=panelPoint(lerp(-width,width,u),1,lineY,spread);
          return [p[0],p[1]-.14*Math.sin(Math.PI*u),p[2]-.067];
        };
        for(let i=0;i<11;i++) {
          m.tube([path(i/11),path((i+.56)/11)],.007,light);
        }
        const pathProgress=progress<.47 ? lerp(0,.5,ease(progress/.47)) :
          progress<.68 ? .5 : lerp(.5,1,ease((progress-.68)/.32));
        if(progress>=.47&&progress<.68) {
          const p=panelPoint(0,1,lineY,spread);
          const stray=.049*(1-ease(phase(progress,.51,.666)));
          if(stray>.001) m.tube([p,[p[0],p[1]-stray,p[2]]],.007,hair);
          scissor(m,p[0],p[1],p[2]-.061,1,t);
        } else {
          const p=path(pathProgress);
          scissor(m,p[0],p[1],p[2],1,0);
        }
        return;
      }
      const move=action===0 ? lerp(middle,-middle,centerSweep) : action===1 ?
        lerp(-middle,-width,leftSweep) : lerp(width,middle,rightSweep);
      const p=panelPoint(move,1,lineY,spread);
      const bounds=rearActions[action];
      if(bounds&&t>=bounds[0]&&t<bounds[1]) {
        const [from,to]=action===0?[middle,-middle]:action===1?[-middle,-width]:[width,middle];
        const arrow=u=>{
          const a=panelPoint(lerp(from,to,u),1,lineY+.065,spread);
          return [a[0],a[1],a[2]-.057];
        };
        m.tube(samples(14,arrow),.010,light);
        const tip=arrow(1),h=arrow(.84);
        m.tube([[h[0],tip[1]+.035,h[2]],tip,[h[0],tip[1]-.035,h[2]]],.009,light);
        scissor(m,p[0],p[1],p[2]-.061,1,t);
      }
    }
  }

  function secondRow(m,t) {
    const lift=ease(phase(t,.31,.56));
    const fall=ease(phase(t,.65,.76));
    const flat=ease(phase(t,.65,.76));
    function trimmed(a) {
      const center=.30;
      if(Math.abs(a)<center) {
        const edge=lerp(-center,center,phase(t,.76,.84));
        return ease((edge-a+.025)/.05);
      }
      const beat=a<0 ? phase(t,.84,.91) : phase(t,.91,.985);
      return ease((lerp(center,width,beat)-Math.abs(a)+.026)/.05);
    }
    function releasedLength(a) {
      // The panel is cut flat while projected behind the head. When it drops,
      // the center sits closer to the scalp and becomes shorter, while the
      // outer strands fall farther and remain longer.
      const centerShortening=.17*(1-ease(Math.abs(a)/width));
      return rawLength(a)+centerShortening;
    }
    if(fall>0) m.surface(82,15,(u,v)=>{
      const a=lerp(-width,width,u);
      const released=lerp(bandHeight(Math.PI+a)+.13*lift-.03,releasedLength(a)-.012,fall);
      const end=lerp(released,lineY,trimmed(a));
      const p=panelPoint(a,v,end,flat,.13*lift);
      return [p[0],p[1],p[2]-.018-.014*v];
    },(u,v)=>scale(mix(hair,markedHair,.72),1+.13*Math.sin(u*TAU*51)+.066*v),()=>[0,0,-1]);
    for(const shift of [0,.13*lift]) {
      if(t<.31 || shift===0&&lift===0) continue;
      m.tube(samples(29,u=>{
        const a=Math.PI+lerp(-width,width,u);
        const p=shell(a,bandHeight(a)+shift,false);
        return [p[0]*1.025,p[1],p[2]-.034];
      }),.010,shift?light:olive);
    }
    m.tube(samples(33,u=>{
      const p=panelPoint(lerp(-width,width,u),1,lineY,panelSpread(3,t));
      p[2]-=.069;
      return p;
    }),.012,gold);
    if(t>.76&&t<.99){
      const a=t<.84?lerp(-.30,.30,phase(t,.76,.84)):
        t<.91?lerp(-.30,-width,phase(t,.84,.91)):lerp(.30,width,phase(t,.91,.985));
      const p=panelPoint(a,1,lineY,flat);
      scissor(m,p[0],p[1],p[2]-.084,t<.91?-1:1,t);
    }
  }

  function hem(a,wet,offset=0) {
    const p=shell(a,lowerEdge(a,wet)+offset,true);
    return [p[0]*1.03,p[1],p[2]*1.03];
  }

  function backGuide(m,end=earBack) {
    m.tube(samples(22,u=>hem(lerp(Math.PI,end,u),0,-.012)),.015,gold);
  }

  function earPanel(m,t) {
    const rootLine=ease(phase(t,.31,.43));
    if(rootLine===0) return;
    const angled=(u)=>lerp(earBack,earFront,u);
    const root=(u)=>lerp(2.18,1.62,u);
    m.tube(samples(23,u=>{
      const v=u*rootLine;
      const p=shell(lerp(Math.PI,earFront,v),lerp(2.369,1.62,v),true);
      return [p[0]*1.027,p[1],p[2]*1.039];
    }),.012,light);
    backGuide(m);
    const drop=ease(phase(t,.35,.48));
    if(drop===0) return;
    const rearTrim=phase(t,.49,.645);
    const turn=ease(phase(t,.65,.825));
    const sideTrim=phase(t,.83,.975);
    function position(u,v,target) {
      const a=angled(u), high=root(u);
      const rootPoint=shell(a,high,true);
      const natural=hem(a,0);
      const rear=[natural[0]+.045,target,-.78];
      const side=[sideDatum()[0],target,natural[2]];
      const end=mix(rear,side,turn);
      return mix(rootPoint,end,v);
    }
    m.surface(32,14,(u,v)=>{
      const rearDone=ease((rearTrim-u+.027)/.055)*Number(rearTrim>0);
      const sideDone=ease((sideTrim-u+.032)/.060)*Number(sideTrim>0);
      const loose=.23*(1-rearDone)+(.025+.13*clamp(u)**1.65)*turn*(1-sideDone);
      return position(u,v,lerp(root(u)-.13,lineY-loose,drop));
    },(u,v)=>scale(markedHair,1+.12*Math.sin(u*TAU*24)+.12*v),()=>unit([turn+.18,0,-1+.73*turn]));
    m.tube(samples(28,u=>{
      const p=position(u,1,lineY);
      return [p[0]+.021*turn,p[1],p[2]-.035*(1-turn)];
    }),.016,gold);
    const tail=position(0,1,lineY);
    tail[0]+=.021*turn;
    tail[2]-=.035*(1-turn);
    m.tube([hem(earBack,0,-.012),tail],.013,gold);
    if(rearTrim>0&&rearTrim<1 || sideTrim>0&&sideTrim<1) {
      const p=position(turn>.7 ? sideTrim : rearTrim,1,lineY);
      scissor(m,p[0]+.05*turn,p[1],p[2]-.057*(1-turn),turn>.7?1:-1,t,turn>.7);
    }
  }

  function completedEar(m) {
    m.surface(23,13,(u,v)=>{
      const a=lerp(earBack,earFront,u);
      const high=lerp(2.18,1.62,u);
      const p=shell(a,lerp(high,lineY,v),true);
      return [p[0]+.026,p[1],p[2]-.017];
    },(u,v)=>scale(mix(hair,markedHair,.68),.95+.13*v+.082*Math.sin(u*TAU*17)),()=>[.66,0,-.52]);
  }

  function sidePanel(m,t,wet) {
    const connect=ease(phase(t,.31,.63));
    const lower=ease(phase(t,.65,.752));
    const trim=phase(t,.75,.895);
    completedEar(m);
    if(connect<=0) return;
    m.tube(samples(24,u=>{
      const along=u*connect;
      const p=shell(lerp(.92,1.55,along),lerp(1.79,2.11,along),true);
      return [p[0]*1.027,p[1],p[2]*1.027];
    }),.012,light);
    backGuide(m,earFront);
    const end=lerp(earFront,faceEdge,connect);
    if(lower<=0) {
      m.tube(samples(23,u=>hem(lerp(earFront,end,u),1,-.013)),.014,gold);
      return;
    }
    const root=(a)=>a>1.55?lerp(2.11,1.68,clamp((a-1.55)/.64)):lerp(1.79,2.11,(a-.92)/.63);
    const along=u=>lerp(earFront,faceEdge,u);
    const tuck=1-wet;
    const plane=sideDatum()[0];
    function inPlane(a,y,v) {
      const p=shell(a,y,true);
      const laid=ease(v/.56)*lower;
      const curl=tuck*ease((v-.67)/.33);
      return [lerp(p[0]+.026,plane,laid)-.083*curl,p[1],p[2]-.036*curl];
    }
    function panel(u,v) {
      const a=along(u);
      const high=root(a);
      const done=ease((trim-u+.012)/.028)*Number(trim>0);
      const long=lowerEdge(a,wet)-.19*(1-done);
      const y=lerp(high,lerp(high-.23,long,lower),v);
      return inPlane(a,y,v);
    }
    m.surface(36,14,panel,(u,v)=>scale(mix(markedHair,hair,tuck*.38),.86+.18*v+.10*Math.sin(u*TAU*25)),()=>[1,0,0]);
    m.tube(samples(26,u=>{
      const a=along(u),p=hem(a,wet);
      return add(inPlane(a,p[1],1),[.014,0,0]);
    }),.013,gold);
    const join=hem(earFront,wet);
    m.tube([hem(earFront,0,-.012),add(inPlane(earFront,join[1],1),[.014,0,0])],.013,gold);
    if(trim>0&&trim<1){
      const a=along(trim),p=hem(a,1);
      scissor(m,plane+.043,p[1],p[2],1,t,true);
    }
    if(t>=.875) {
      const ref=u=>hem(along(u),tuck>.5?1:0);
      for(let i=0;i<7;i++) {
        const a=ref(i/7),b=ref((i+.53)/7);
        m.tube([[plane+.029,a[1],a[2]],[plane+.029,b[1],b[2]]],.008,[.75,.87,.88]);
      }
      const front=hem(faceEdge,1),dry=hem(faceEdge,0);
      const start=[plane+.060,front[1],dry[2]+.038],end=[plane+.060,dry[1],dry[2]+.038];
      m.tube([start,end],.008,light);
      for(const p of [start,end]) m.tube([add(p,[0,0,-.022]),add(p,[0,0,.023])],.008,light);
    }
  }

  function moisture(t,override,step=chapters.check) {
    const range=step===chapters.side ? [.908,.997] : [.65,.94];
    return override==null ? 1-ease(phase(t,...range)) : Number(override);
  }

  function check(m,t,wet) {
    const compare=ease(phase(t,.31,.64));
    const reached=t<.65 ? lerp(.31,1.93,compare) : 2.12;
    if(compare>0) {
      m.tube(samples(38,u=>hem(Math.PI+lerp(-reached,reached,u),wet,-.011)),.012,gold);
    }
    const excess=1-ease(phase(t,.40,.63));
    if(excess>0) {
      for(const a of [2.38,2.44,3.88]) {
        const p=hem(a,wet,-.005);
        m.tube([p,[p[0],p[1]-.084*excess,p[2]]],.009,hair);
      }
    }
    if(t>.40&&t<.65) {
      const a=lerp(2.29,3.96,ease(phase(t,.40,.64)));
      const pos=hem(a,wet,-.013);
      scissor(m,pos[0],pos[1],pos[2]-.048,1,t);
    }
  }

  function stage(step,t,wetOverride,detail,shape) {
    const m=new Mesh(detail);
    const wet=step>=chapters.side ? moisture(t,wetOverride,step) : Number(step===chapters.ear);
    crown(m,step,t,wet);
    if(step===0) preparation(m,t);
    if(step<=3) backPanel(m,step,t,shape);
    if(step===3) secondRow(m,t);
    if(step===chapters.ear) earPanel(m,t);
    if(step===chapters.side) sidePanel(m,t,wet);
    if(step===chapters.check) check(m,t,wet);
    return m;
  }

  function tilt(step,t,mode) {
    if(mode==='all') return 0;
    return step<3?.105:step===3?.105*(1-ease(t)):0;
  }

  function sideDatum() {
    const p=shell(1.55,1.94,true);
    return [p[0]+.026,p[1],p[2]];
  }

  function liftGuide(step,t) {
    if(step===1 || step===2&&t<.31 || step===3&&t<.65) {
      const start=panelPoint(0,.06,rawLength(0),0);
      const end=panelPoint(0,.85,rawLength(0),0);
      return {line:[add(start,[.032,0,-.064]),add(end,[.032,0,-.066])],label:'顺着自然落向往下'};
    }
    if(step===2||step===3||step===chapters.ear&&t<.65) {
      const ear=step===chapters.ear;
      const z=ear?-.795:-.846;
      const [a,b]=ear?[.19,.73]:[-.75,.75];
      const top=ear?1.86:1.54;
      return {
        plane:[[a,top,z],[b,top,z],[b,.74,z],[a,.74,z]],
        line:[[b-.07,top,z],[b-.07,.79,z]],label:'后区发片拉平的参照',
      };
    }
    if(step===chapters.ear||step===chapters.side) {
      const p=sideDatum(),x=p[0];
      return {
        plane:[[x,p[1],-.28],[x,p[1],.38],[x,.72,.38],[x,.72,-.28]],
        line:[p,[x,.76,p[2]]],label:'侧区 0° 平面',
      };
    }
    return null;
  }

  function guidePoint(kind,step,t,wetOverride,shape) {
    if(kind==='cut' || kind==='left' || kind==='right') {
      const offset={cut:0,left:-width,right:width}[kind];
      if(step<=3) {
        const flat=step===1 ? ease(phase(t,.63,.82))*.16 : panelSpread(step,t,shape);
        const p=panelPoint(offset,1,lineY,flat);
        return {p:[p[0],p[1],p[2]-(step===3?.070:.043)],angle:Math.PI};
      }
      const a=Math.PI+offset;
      const p=shell(a,lineY,false);
      return {p:[p[0]*1.025,p[1],p[2]-.035],angle:a};
    }
    const wet=step===chapters.ear ? 1 : moisture(t,wetOverride,step);
    if(kind==='earBack') {
      const p=shell(earFront,1.62,true);
      return {p:[p[0]*1.045,p[1],p[2]*1.048],angle:earFront};
    }
    if(kind==='sideDatum') return {p:sideDatum(),angle:1.55};
    const a={backGuide:2.62,backSide:earFront,frontHem:faceEdge,leftHem:2.06,rightHem:4.22}[kind];
    const p=hem(a,wet,-.018);
    if(kind==='backSide'&&step<=chapters.side) p[0]+=.076;
    if(kind==='frontHem'&&step===chapters.side) p[0]+=.073;
    return {p,angle:a};
  }

  return {standMesh,scalpMesh,stage,ease,clamp,mix,scalpPoint,shell,tilt,guidePoint,liftGuide,beats,beatIndex,
    moisture,chapters,rearActions,rearAction,rearProfile};
})();
