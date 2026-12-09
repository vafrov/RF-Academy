// @vitest-environment jsdom
import {cleanup,fireEvent,render,screen} from '@testing-library/react';
import {afterEach,describe,expect,it} from 'vitest';
import labs from '../chapters/chapter-0/labs.json';
import Lab from '../labs/Lab';
import {labControls} from '../labs/models';

afterEach(cleanup);

describe('interactive lab controls',()=>{
  it('updates and resets every declared lab control',()=>{
    for(const spec of labs) {
      const {unmount}=render(<Lab spec={spec}/>);
      const inputs=screen.getAllByRole('slider');
      const controls=labControls[spec.id];
      expect(inputs.length,`${spec.id} has one slider per declared input`).toBeGreaterThanOrEqual(controls.length);
      controls.forEach(([,min,max,,initial],index)=>{
        const next=initial===max?min:max;
        fireEvent.change(inputs[index],{target:{value:String(next)}});
        expect((inputs[index] as HTMLInputElement).value,`${spec.id} control ${index} responds`).toBe(String(next));
      });
      fireEvent.click(screen.getByRole('button',{name:'Reset'}));
      controls.forEach(([, , , ,initial],index)=>{
        expect((inputs[index] as HTMLInputElement).value,`${spec.id} control ${index} resets`).toBe(String(initial));
      });
      unmount();
    }
  });

  it('redraws the 3D coordinates when z changes and resets the view',()=>{
    const spec=labs.find(lab=>lab.id==='coordinates');
    expect(spec).toBeDefined();
    render(<Lab spec={spec!}/>);
    fireEvent.change(screen.getByRole('slider',{name:/z \(m\)/}),{target:{value:'13'}});
    expect(screen.getByRole('img',{name:/z 13 metres/})).toBeTruthy();
    expect(screen.getByText('13.928')).toBeTruthy();
    fireEvent.change(screen.getByRole('slider',{name:/Viewing azimuth/}),{target:{value:'65'}});
    fireEvent.click(screen.getByRole('button',{name:'Reset'}));
    expect(screen.getByRole('img',{name:/z 12 metres/})).toBeTruthy();
    expect(screen.getByRole('slider',{name:/Viewing azimuth/})).toHaveProperty('value','35');
    expect(screen.getByText('13')).toBeTruthy();
  });

  it('moves the selected-distance marker and recalculates attenuation metrics',()=>{
    const spec=labs.find(lab=>lab.id==='attenuation');
    expect(spec).toBeDefined();
    const {container}=render(<Lab spec={spec!}/>);
    const marker=()=>container.querySelector('svg line[stroke="#fff"]')?.getAttribute('x1');
    const initialMarker=marker();
    fireEvent.change(screen.getByRole('slider',{name:/z \(m\)/}),{target:{value:'0.75'}});
    expect(marker()).not.toBe(initialMarker);
    expect(screen.getByText('0.22313')).toBeTruthy();
  });
});
