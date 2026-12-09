import {useId,useState} from 'react';
import type {ReactNode} from 'react';
import {c,rad} from '../physics/models';
import MathContent from '../components/MathContent';
import {labControls,labMetrics} from './models';

type Spec={id:string;model:string;visualization_and_limits:string};
type Series={label:string;fn:(x:number)=>number};
const colors=['#42d6c5','#f5ac69','#a8a2ff'];

const fmt=(x:number)=>Number.isNaN(x)?'undefined':!Number.isFinite(x)?(x<0?'−∞':'∞'):Math.abs(x)>0&&Math.abs(x)<.001?x.toExponential(3):Number(x.toPrecision(5)).toString();

function Plot({series,lo,hi,xLabel,markerX}:{series:Series[];lo:number;hi:number;xLabel:string;markerX?:number}) {
  const xs=Array.from({length:241},(_,i)=>lo+(hi-lo)*i/240);
  const ys=series.flatMap(item=>xs.map(item.fn)).filter(Number.isFinite);
  const min=Math.min(0,...ys),max=Math.max(.000001,...ys);
  const px=(x:number)=>48+510*(x-lo)/(hi-lo);
  const py=(y:number)=>205-175*(y-min)/(max-min);
  return <>
    <svg viewBox="0 0 590 245" role="img" aria-label={`${series.map(item=>item.label).join(', ')} plotted against ${xLabel}`}>
      {[0,.25,.5,.75,1].map(t=><g key={t}>
        <line x1="48" x2="558" y1={py(min+t*(max-min))} y2={py(min+t*(max-min))} stroke="#34455a"/>
        <text x="42" y={py(min+t*(max-min))+4} textAnchor="end">{fmt(min+t*(max-min))}</text>
        <text x={px(lo+t*(hi-lo))} y="224" textAnchor="middle">{fmt(lo+t*(hi-lo))}</text>
      </g>)}
      {markerX!==undefined&&markerX>=lo&&markerX<=hi&&<line x1={px(markerX)} x2={px(markerX)} y1="30" y2="205" stroke="#fff" strokeDasharray="4 4"/>}
      {series.map((item,index)=><polyline key={item.label} fill="none" stroke={colors[index%colors.length]} strokeWidth="2.5" points={xs.map(x=>`${px(x)},${py(item.fn(x))}`).join(' ')}/>)}
      <text x="303" y="241" textAnchor="middle">{xLabel}</text>
    </svg>
    <div className="legend">{series.map((item,index)=><span key={item.label} style={{color:colors[index%colors.length]}}>● {item.label}</span>)}</div>
  </>;
}

function Arrows({vectors,label='Vector diagram'}:{vectors:[number,number,number,number,string][];label?:string}) {
  const markerPrefix=useId().replaceAll(':','');
  return <svg viewBox="0 0 400 250" role="img" aria-label={label}>
    <defs>{colors.map((color,index)=><marker key={color} id={`${markerPrefix}-arr${index}`} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0 0L6 3L0 6Z" fill={color}/>
    </marker>)}</defs>
    <line x1="20" x2="380" y1="125" y2="125" stroke="#52627a"/>
    <line x1="200" x2="200" y1="10" y2="240" stroke="#52627a"/>
    {vectors.map(([x,y,u,v,color],index)=><line key={index} x1={200+x} y1={125-y} x2={200+u} y2={125-v} stroke={color} strokeWidth="2.5" markerEnd={`url(#${markerPrefix}-arr${Math.max(0,colors.indexOf(color))})`}/>)}
  </svg>;
}

function CoordinatePlot({x,y,z,azimuth,onAzimuthChange}:{x:number;y:number;z:number;azimuth:number;onAzimuthChange:(angle:number)=>void}) {
  const theta=35*Math.PI/180;
  const phi=rad(azimuth);
  const project=(vx:number,vy:number,vz:number):[number,number]=>[
    250+7.5*(vx*Math.cos(phi)-vy*Math.sin(phi)),
    204-7.5*(vz*Math.cos(theta)+(vx*Math.sin(phi)+vy*Math.cos(phi))*Math.sin(theta))
  ];
  const origin=project(0,0,0),xEnd=project(x,0,0),xyEnd=project(x,y,0),end=project(x,y,z);
  const axisLength=14;
  const axes:[number,number,number,string,string][]=[
    [axisLength,0,0,'#f5ac69','x'],
    [0,axisLength,0,'#a8a2ff','y'],
    [0,0,axisLength,'#42d6c5','z']
  ];
  return <div className="coordinate-view">
    <svg viewBox="0 0 500 320" role="img" aria-label={`Isometric three-dimensional position vector x ${fmt(x)} metres, y ${fmt(y)} metres, z ${fmt(z)} metres; dashed component projections; theta and phi are shown in the coordinate metrics`}>
      {axes.map(([ax,ay,az,color,label])=>{
        const [ex,ey]=project(ax,ay,az);
        return <g key={label}><line x1={origin[0]} y1={origin[1]} x2={ex} y2={ey} stroke={color} strokeWidth="2"/><text x={ex+6} y={ey-5} fill={color}>{label}</text></g>;
      })}
      <line x1={origin[0]} y1={origin[1]} x2={xEnd[0]} y2={xEnd[1]} stroke="#f5ac69" strokeDasharray="5 4"/>
      <line x1={xEnd[0]} y1={xEnd[1]} x2={xyEnd[0]} y2={xyEnd[1]} stroke="#a8a2ff" strokeDasharray="5 4"/>
      <line x1={xyEnd[0]} y1={xyEnd[1]} x2={end[0]} y2={end[1]} stroke="#42d6c5" strokeDasharray="5 4"/>
      <line x1={origin[0]} y1={origin[1]} x2={end[0]} y2={end[1]} stroke="#e8edf5" strokeWidth="3"/>
      <circle cx={end[0]} cy={end[1]} r="4" fill="#e8edf5"/>
      <circle cx={xyEnd[0]} cy={xyEnd[1]} r="3" fill="#a8a2ff"/>
      <text x="22" y="24" fill="#c6d2e0">θ from +z · φ in xy plane from +x</text>
      <text x={end[0]+7} y={end[1]-7} fill="#e8edf5">r</text>
    </svg>
    <label className="view-rotation">Viewing azimuth<strong>{azimuth}°</strong>
      <input type="range" min="0" max="360" step="5" value={azimuth} onChange={event=>onAzimuthChange(Number(event.target.value))}/>
    </label>
  </div>;
}

export default function Lab({spec}:{spec:Spec}) {
  const controls=labControls[spec.id]??[];
  const defaults=controls.map(control=>control[4]);
  const [values,setValues]=useState(defaults);
  const [viewAngle,setViewAngle]=useState(35);
  if(controls.length===0)return <p>Lab implementation pending.</p>;
  const [a=0,b=0,d=0,e=0]=values;
  const metrics=labMetrics(spec.id,values);
  let visual:ReactNode=null;

  switch(spec.id) {
    case 'projection':
      visual=<Arrows vectors={[[0,0,a*18*Math.cos(rad(b)),a*18*Math.sin(rad(b)),colors[0]],[0,0,a*18*Math.cos(rad(b)),0,colors[1]]]} label="Vector and its projection onto the x axis"/>;
      break;
    case 'coordinates':
      visual=<CoordinatePlot x={a} y={b} z={d} azimuth={viewAngle} onAzimuthChange={setViewAngle}/>;
      break;
    case 'div-curl':
      visual=<Arrows vectors={Array.from({length:49},(_,index)=>{
        const x=(index%7-3)*26,y=(Math.floor(index/7)-3)*26;
        return [x,y,x+(a*x-b*y)*.12,y+(a*y+b*x)*.12,colors[0]] as [number,number,number,number,string];
      })} label={`Vector field for parameters a ${a}, b ${b}`}/>;
      break;
    case 'phasor':
      visual=<>
        <Arrows vectors={[[0,0,a*35*Math.cos(rad(b)),a*35*Math.sin(rad(b)),colors[0]],[0,0,a*35*Math.cos(rad(b)+2*Math.PI*d),0,colors[1]]]} label="Peak phasor and its instantaneous real projection"/>
        <Plot lo={0} hi={1} xLabel="Elapsed cycles" series={[{label:'v(t) (V)',fn:x=>a*Math.cos(2*Math.PI*x+rad(b))}]} markerX={d}/>
      </>;
      break;
    case 'attenuation':
      visual=<Plot lo={0} hi={1} xLabel="Distance z (m)" markerX={b} series={[
        {label:'Field ratio |E(z)|/|E(0)|',fn:x=>Math.exp(-a*x)},
        {label:'Power ratio P(z)/P(0)',fn:x=>Math.exp(-2*a*x)}
      ]}/>;
      break;
    case 'interference': {
      const wavelength=c/(a*1e9),phase=2*Math.PI*a*e;
      const forward=(x:number)=>Math.cos(phase-2*Math.PI*x/wavelength);
      const reverse=(x:number)=>b*Math.cos(phase+2*Math.PI*x/wavelength+rad(d));
      visual=<Plot lo={0} hi={2*wavelength} xLabel="Distance z (m)" series={[
        {label:'Forward wave',fn:forward},
        {label:'Reverse wave',fn:reverse},
        {label:'Sum',fn:x=>forward(x)+reverse(x)}
      ]}/>;
      break;
    }
    case 'fourier':
      visual=<Plot lo={0} hi={2} xLabel="Time (fundamental cycles)" series={[{
        label:'Square-wave approximation',
        fn:x=>Array.from({length:a},(_,index)=>4/Math.PI*Math.sin((2*index+1)*2*Math.PI*x)/(2*index+1)).reduce((sum,value)=>sum+value,0)
      }]}/>;
      break;
    case 'power':
      visual=<div className="power-meter" role="img" aria-label={`Power level ${fmt(a)} dBm`}>
        <div style={{width:`${(a+100)/140*100}%`}}/>
        <span>-100 dBm</span><span>40 dBm</span>
      </div>;
      break;
    case 'complex-power': {
      const P=d*d*a,Q=d*d*b,S=Math.hypot(P,Q),scale=100/(S||1);
      visual=<Arrows vectors={[[0,0,P*scale,0,colors[0]],[P*scale,0,P*scale,Q*scale,colors[1]],[0,0,P*scale,Q*scale,colors[2]]]} label="Complex power triangle: real power, reactive power, and apparent power"/>;
      break;
    }
    case 'resonance':
      visual=<Plot lo={.5} hi={6} xLabel="Frequency (GHz)" markerX={e} series={[{label:'|Z| (Ω)',fn:x=>Math.hypot(d,2*Math.PI*x*a-1000/(2*Math.PI*x*b))}]}/>;
      break;
    case 'gaussian':
      visual=<Plot lo={a-4*b} hi={a+4*b} xLabel="x (unitless)" series={[{label:'Probability density',fn:x=>Math.exp(-.5*((x-a)/b)**2)/(b*Math.sqrt(2*Math.PI))}]}/>;
      break;
    case 'thermal-noise':
      visual=<Plot lo={-50} hi={50} xLabel="Baseband frequency (MHz)" series={[{label:'Normalized noise-band shape',fn:x=>Math.abs(x)<=b/2?1:0}]}/>;
      break;
    case 'antenna-power': {
      const R=a,X=b,incident=10**((d-30)/10);
      const gammaSquared=((R-50)**2+X**2)/((R+50)**2+X**2);
      const reflected=incident*gammaSquared,accepted=incident-reflected,radiated=accepted*e/100,dissipated=accepted-radiated;
      visual=<>
        <div className="stack" role="img" aria-label="Incident power partitioned into reflected, radiated, and dissipated power">
          {[reflected,radiated,dissipated].map((power,index)=><div key={index} style={{width:`${100*power/incident}%`,background:colors[index]}}/>)}
        </div>
        <div className="legend">{['Reflected','Radiated','Dissipated'].map((label,index)=><span key={label} style={{color:colors[index]}}>● {label}</span>)}</div>
      </>;
      break;
    }
  }

  return <section className="lab">
    <div className="labhead"><h3>{spec.id.replaceAll('-',' ')}</h3>
      <button onClick={()=>{setValues(defaults);setViewAngle(35)}}>Reset</button>
    </div>
    <div className="formula"><MathContent text={`$$\n${spec.model}\n$$`}/></div>
    <div className="labgrid">
      <div>{controls.map(([name,min,max,step],index)=><label key={name}>{name}<strong>{fmt(values[index])}</strong>
        <input type="range" min={min} max={max} step={step} value={values[index]} onChange={event=>setValues(previous=>previous.map((value,i)=>index===i?Number(event.target.value):value))}/>
      </label>)}
      </div>
      <div>{visual}<div className="metrics">{Object.entries(metrics).map(([name,value])=><div key={name}><small>{name}</small><b>{fmt(value)}</b></div>)}</div></div>
    </div>
    <p className="muted">Idealized analytical teaching model · not a full-wave electromagnetic simulation. {spec.visualization_and_limits}</p>
  </section>;
}
