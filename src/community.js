// New families are composed in landscape and transposed for portrait formats.
export function community({w,h,d,m,k,p,q,l,F,put}) {
  const {sin,cos,PI,min,max,round,hypot} = Math, tau = 2*PI
  const W=max(w,h), H=min(w,h), gap=max(m*1.55,d*1.32)
  const dot=(x,y)=>w<h?put(y,x):put(x,y)
  const angle=p+(q-.5)*2
  function arc(x,y,r,a=0,b=tau,pitch=gap) {
    const n=max(3,round((b-a)*r/pitch))
    for(let i=0;i<n;i++){
      const t=a+(b-a)*i/n
      dot(x+r*cos(t),y+r*sin(t))
    }
  }
  if(F===12){ // Dialogue. Two voices send a series of pulses toward one another.
    for(const sign of [-1,1]){
      const x=W*(.5+sign*(.34+.08*q)), y=H*(.5+sign*.22*sin(angle))
      const facing=(sign===1?PI:0)+.24*cos(angle)*sign
      dot(x,y)
      const count=max(3,round(W*.34/gap*.68))
      for(let i=1;i<=count;i++){
        const t=i/count, radius=W*.345*(t*.67+t*t*.33)
        const span=min(PI*.92,.4+k*1.5+.24*sin(angle+sign*t*5))
        arc(x,y,radius,facing-span,facing+span,gap*(.75+t*.62))
      }
    }
  } else if(F===13){ // Gathering. Small groups form a single rosette.
    const n=5+round(q*5), R=H*.29
    for(let j=0;j<n;j++){
      const t=tau*j/n+angle, r=H*(.106+.12*k+.032*sin(3*t+p))
      const x=W/2+R*cos(t),y=H/2+R*sin(t)
      for(let a=r;a>gap*.6;a-=gap*1.08)arc(x,y,a,t,t+tau)
    }
    arc(W/2,H/2,H*.084,angle,angle+tau)
  } else if(F===14){ // Exchange. Paths trade places at regular intervals.
    const n=3+round(l*4), steps=round(W/gap)
    for(let i=0;i<=steps;i++){
      const t=i/steps
      for(let j=0;j<n;j++)for(const side of [-1,1]){
        const A=t*tau*(.85+.8*q)+angle+.105*j
        dot(t*W,H*(.5+side*(.07+.051*j)*sin(A)*(.42+k)))
      }
    }
  } else if(F===15){ // Neighbors. Dotted bridges join circles of people.
    const n=5+round(q*2), hubs=[]
    for(let i=0;i<n;i++){
      const x=W*(.1+.8*i/(n-1)), y=H*(.5+(.13+.22*k)*cos(i*PI+angle*.35+l))
      const r=min(W/n*.52,H*.188)*(.86+.16*cos(angle+2*i))
      hubs.push({x,y,r})
      dot(x,y)
      for(let a=r;a>gap*.7;a-=gap)arc(x,y,a,angle,angle+tau)
    }
    hubs.forEach(({x,y,r},i)=>{
      for(const next of hubs.slice(i+1,i+3)){
        const dx=next.x-x,dy=next.y-y,D=hypot(dx,dy)
        for(let u=r+gap;u<D-next.r-gap*.6;u+=gap)dot(x+dx*u/D,y+dy*u/D)
      }
    })
  } else if(F===16){ // Chorus. A pair of overlapping voice envelopes.
    const N=round(W/gap)
    for(let i=0;i<=N;i++){
      const t=i/N
      const pulse=sin(PI*t)**2*(.16+.84*cos(t*tau*(1+q)+angle)**4)
      const n=round(H/gap*(.025+(.22+.34*k)*pulse))
      for(let j=-n;j<=n;j++)dot(i*W/N,H*(.5+.08*sin(8*t+p))+j*gap)
    }
  } else { // Kinship. Interlocking loops, staggered along a shared axis.
    const n=3+round(q*2), r=min(H*.37,W/(n*1.42+.6))
    for(let i=0;i<n;i++){
      const x=W/2+(i-(n-1)/2)*r*1.36,y=H*(.5+.15*k*sin(angle+i*2))
      for(let j=0;j<3;j++){
        const radius=r-j*gap
        if(radius>gap)arc(x,y,radius,angle+i,angle+i+tau)
      }
    }
  }
}
