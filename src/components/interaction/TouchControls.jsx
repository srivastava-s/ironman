import { useState } from 'react';
/* 
  TouchControls is typically logic. 
  Here we provide a hook or a wrapper. 
  Since the User Request puts it in components/interaction/TouchControls.jsx, 
  and explicitly requested: "onPointerDown={...}", 
  it seems this component might wrap the model or be the event handler.
  
  But events are usually attached to the Mesh. 
  So maybe this component returns the event handlers props to be spread?
  Or it wraps the children? -> <TouchControls><Model /></TouchControls>
*/

export default function TouchControls({ children, onTouchStart, onTouchEnd }) {
    // Simple wrapper that handles pointer events
    return (
        <group
            onPointerDown={onTouchStart}
            onPointerUp={onTouchEnd}
            onPointerOver={onTouchStart} // Reuse for simple hover if desired? No, stick to touch/click.
            onPointerOut={onTouchEnd}
        >
            {children}
        </group>
    );
}
