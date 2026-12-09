import {c,k,rad,watts,dbm,antenna,coordinates,resonance,reactance,noise} from '../physics/models';

export type Control=[string,number,number,number,number];
export const labControls:Record<string,Control[]>={
  projection:[['Magnitude (V/m)',1,6,.1,4],['Angle (°)',0,180,1,60]],
  coordinates:[['x (m)',-15,15,1,3],['y (m)',-15,15,1,4],['z (m)',-15,15,1,12]],
  'div-curl':[['a',-2,2,.1,1],['b',-2,2,.1,1]],
  phasor:[['Amplitude (V)',.5,3,.1,2],['Phase (°)',-180,180,1,45],['Elapsed cycles',0,1,.01,.2]],
  attenuation:[['α (Np/m)',0,5,.1,2],['z (m)',0,1,.01,.5]],
  interference:[['Frequency (GHz)',.7,6,.1,2.4],['Reverse ratio',0,1,.01,.5],['Phase (°)',-180,180,1,0],['Time (ns)',0,1,.01,.2]],
  fourier:[['Odd harmonic terms',1,20,1,5]],
  power:[['Power (dBm)',-100,40,1,23]],
  'complex-power':[['R (Ω)',0,100,1,40],['X (Ω)',-60,60,1,30],['Current RMS (A)',.05,.5,.01,.1]],
  resonance:[['L (nH)',1,8,.1,3],['C (pF)',.5,5,.1,1],['R (Ω)',5,100,1,20],['Frequency (GHz)',.5,6,.1,2.4]],
  gaussian:[['Mean (unitless)',-2,2,.1,0],['σ (unitless)',.5,2,.1,1]],
  'thermal-noise':[['Temperature (K)',50,600,1,290],['Bandwidth (MHz)',1,100,1,10]],
  'antenna-power':[['R (Ω)',1,100,1,35],['X (Ω)',-100,100,1,-15],['Incident (dBm)',0,30,1,23],['Radiation efficiency (%)',0,100,1,70]]
};

export function labMetrics(id:string,v:number[]):Record<string,number> {
  const [a=0,b=0,d=0,e=0]=v;
  switch(id) {
    case 'projection':
      return {'Projection (V/m)':a*Math.cos(rad(b)),'Polarization factor':Math.cos(rad(b))**2};
    case 'coordinates': {
      const q=coordinates(a,b,d);
      return {'ρ (m)':q.rho,'r (m)':q.r,'θ (°)':q.theta,'φ (°)':q.phi};
    }
    case 'div-curl':
      return {'Divergence':2*a,'Curl z':2*b};
    case 'phasor':
      return {'Real (V)':a*Math.cos(rad(b)),'Imaginary (V)':a*Math.sin(rad(b)),'Instantaneous (V)':a*Math.cos(2*Math.PI*d+rad(b))};
    case 'attenuation':
      return {'Field ratio':Math.exp(-a*b),'Power ratio':Math.exp(-2*a*b),'Loss (dB)':20/Math.LN10*a*b};
    case 'interference': {
      const wavelength=c/(a*1e9);
      return {'Wavelength (m)':wavelength,'SWR':(1+b)/(1-b),'Reverse phase (°)':d,'Time (ns)':e};
    }
    case 'fourier':
      return {'Odd harmonic terms':a};
    case 'power': {
      const power=watts(a);
      return {'Power (W)':power,'Power (mW)':power*1000,'RMS voltage (V)':Math.sqrt(50*power)};
    }
    case 'complex-power': {
      const P=d*d*a,Q=d*d*b,S=Math.hypot(P,Q);
      return {'P (W)':P,'Q (var)':Q,'|S| (VA)':S,'PF':P/S};
    }
    case 'resonance': {
      const X=reactance(a,b,e);
      return {'Resonance (GHz)':resonance(a,b),'X (Ω)':X,'|Z| (Ω)':Math.hypot(d,X)};
    }
    case 'gaussian':
      return {'Mean':a,'Variance':b*b};
    case 'thermal-noise': {
      const power=noise(a,b);
      return {'PSD (dBm/Hz)':dbm(k*a),'Noise (W)':power,'Noise (dBm)':dbm(power)};
    }
    case 'antenna-power': {
      const q=antenna(a,b,d,e);
      return {'Reflected (mW)':q.reflected*1000,'Accepted (mW)':q.accepted*1000,'Radiated (mW)':q.radiated*1000,'Dissipated (mW)':q.dissipated*1000,'TRP (dBm)':dbm(q.radiated),'S11 (dB)':10*Math.log10(q.g2)};
    }
    default:
      return {};
  }
}
