export const c=299792458, k=1.380649e-23;
export const rad=(a:number)=>a*Math.PI/180;
export const watts=(d:number)=>10**((d-30)/10);
export const dbm=(w:number)=>10*Math.log10(w*1000);
export function antenna(R:number,X:number,p:number,e:number){const g2=((R-50)**2+X**2)/((R+50)**2+X**2), incident=watts(p), reflected=incident*g2, accepted=incident-reflected, radiated=accepted*e/100;return {g2,incident,reflected,accepted,radiated,dissipated:accepted-radiated}}
export function coordinates(x:number,y:number,z:number){const rho=Math.hypot(x,y),r=Math.hypot(x,y,z);return {rho,r,theta:r?Math.acos(z/r)*180/Math.PI:NaN,phi:rho?(Math.atan2(y,x)*180/Math.PI+360)%360:NaN}}
export const resonance=(L:number,C:number)=>1/(2*Math.PI*Math.sqrt(L*1e-9*C*1e-12))/1e9;
export const reactance=(L:number,C:number,f:number)=>2*Math.PI*f*L-1000/(2*Math.PI*f*C);
export const gaussian=(x:number,m:number,s:number)=>Math.exp(-.5*((x-m)/s)**2)/(s*Math.sqrt(2*Math.PI));
export const noise=(T:number,B:number)=>k*T*B*1e6;
