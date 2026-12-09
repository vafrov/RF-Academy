import {describe,expect,it} from 'vitest';
import {labControls,labMetrics} from '../labs/models';

const ids=['projection','coordinates','div-curl','phasor','attenuation','interference','fourier','power','complex-power','resonance','gaussian','thermal-noise','antenna-power'];

describe('interactive lab analytical models',()=>{
  it('defines a parameter configuration and default output for all thirteen labs',()=>{
    expect(Object.keys(labControls).sort()).toEqual([...ids].sort());
    for(const id of ids) {
      const controls=labControls[id];
      expect(controls.length).toBeGreaterThan(0);
      expect(labMetrics(id,controls.map(control=>control[4]))).not.toEqual({});
      for(const [label,min,max,step,value] of controls) {
        expect(value,`${id}: ${label} default`).toBeGreaterThanOrEqual(min);
        expect(value,`${id}: ${label} default`).toBeLessThanOrEqual(max);
        expect(step,`${id}: ${label} step`).toBeGreaterThan(0);
      }
    }
  });

  it('recomputes at least one displayed output when each control changes',()=>{
    for(const id of ids) {
      const controls=labControls[id];
      const defaults=controls.map(control=>control[4]);
      const baseline=labMetrics(id,defaults);
      controls.forEach(([,min,max,,value],index)=>{
        const changed=[...defaults];
        changed[index]=value===max?min:max;
        const updated=labMetrics(id,changed);
        expect(Object.keys(updated),id).toEqual(Object.keys(baseline));
        expect(Object.keys(baseline).some(key=>!Object.is(updated[key],baseline[key])),`${id} control ${index}`).toBe(true);
      });
    }
  });

  it('matches selected engineering benchmarks and known edge cases',()=>{
    expect(labMetrics('projection',[4,60])['Projection (V/m)']).toBeCloseTo(2);
    expect(labMetrics('coordinates',[3,4,12])['r (m)']).toBe(13);
    expect(labMetrics('attenuation',[2,.5])['Power ratio']).toBeCloseTo(Math.exp(-2));
    expect(labMetrics('interference',[2.4,1,0,.2]).SWR).toBe(Infinity);
    expect(labMetrics('complex-power',[0,0,.1]).PF).toBeNaN();
    expect(labMetrics('thermal-noise',[290,10])['Noise (dBm)']).toBeCloseTo(-103.975,2);
    expect(labMetrics('antenna-power',[50,0,30,20])['Radiated (mW)']).toBeCloseTo(200);
  });

});
